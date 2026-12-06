"use strict";(()=>{var rh=Object.create;var Iu=Object.defineProperty;var uh=Object.getOwnPropertyDescriptor;var sh=Object.getOwnPropertyNames;var oh=Object.getPrototypeOf,ch=Object.prototype.hasOwnProperty;var Zt=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(n){throw i=[n],n}};var fi=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}},il=(e,t)=>{for(var i in t)Iu(e,i,{get:t[i],enumerable:!0})},dh=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of sh(t))!ch.call(e,a)&&a!==i&&Iu(e,a,{get:()=>t[a],enumerable:!(n=uh(t,a))||n.enumerable});return e};var Oe=(e,t,i)=>(i=e!=null?rh(oh(e)):{},dh(t||!e||!e.__esModule?Iu(i,"default",{value:e,enumerable:!0}):i,e));var pd=fi(Ve=>{"use strict";function is(e,t){var i=e.length;e.push(t);e:for(;0<i;){var n=i-1>>>1,a=e[n];if(0<cr(a,t))e[n]=t,e[i]=a,i=n;else break e}}function mi(e){return e.length===0?null:e[0]}function fr(e){if(e.length===0)return null;var t=e[0],i=e.pop();if(i!==t){e[0]=i;e:for(var n=0,a=e.length,l=a>>>1;n<l;){var r=2*(n+1)-1,u=e[r],s=r+1,o=e[s];if(0>cr(u,i))s<a&&0>cr(o,u)?(e[n]=o,e[s]=i,n=s):(e[n]=u,e[r]=i,n=r);else if(s<a&&0>cr(o,i))e[n]=o,e[s]=i,n=s;else break e}}return t}function cr(e,t){var i=e.sortIndex-t.sortIndex;return i!==0?i:e.id-t.id}Ve.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ld=performance,Ve.unstable_now=function(){return ld.now()}):(Pu=Date,rd=Pu.now(),Ve.unstable_now=function(){return Pu.now()-rd});var ld,Pu,rd,zi=[],Fi=[],fh=1,$t=null,gt=3,ns=!1,nl=!1,al=!1,as=!1,od=typeof setTimeout=="function"?setTimeout:null,cd=typeof clearTimeout=="function"?clearTimeout:null,ud=typeof setImmediate<"u"?setImmediate:null;function dr(e){for(var t=mi(Fi);t!==null;){if(t.callback===null)fr(Fi);else if(t.startTime<=e)fr(Fi),t.sortIndex=t.expirationTime,is(zi,t);else break;t=mi(Fi)}}function ls(e){if(al=!1,dr(e),!nl)if(mi(zi)!==null)nl=!0,aa||(aa=!0,na());else{var t=mi(Fi);t!==null&&rs(ls,t.startTime-e)}}var aa=!1,ll=-1,dd=5,fd=-1;function md(){return as?!0:!(Ve.unstable_now()-fd<dd)}function es(){if(as=!1,aa){var e=Ve.unstable_now();fd=e;var t=!0;try{e:{nl=!1,al&&(al=!1,cd(ll),ll=-1),ns=!0;var i=gt;try{t:{for(dr(e),$t=mi(zi);$t!==null&&!($t.expirationTime>e&&md());){var n=$t.callback;if(typeof n=="function"){$t.callback=null,gt=$t.priorityLevel;var a=n($t.expirationTime<=e);if(e=Ve.unstable_now(),typeof a=="function"){$t.callback=a,dr(e),t=!0;break t}$t===mi(zi)&&fr(zi),dr(e)}else fr(zi);$t=mi(zi)}if($t!==null)t=!0;else{var l=mi(Fi);l!==null&&rs(ls,l.startTime-e),t=!1}}break e}finally{$t=null,gt=i,ns=!1}t=void 0}}finally{t?na():aa=!1}}}var na;typeof ud=="function"?na=function(){ud(es)}:typeof MessageChannel<"u"?(ts=new MessageChannel,sd=ts.port2,ts.port1.onmessage=es,na=function(){sd.postMessage(null)}):na=function(){od(es,0)};var ts,sd;function rs(e,t){ll=od(function(){e(Ve.unstable_now())},t)}Ve.unstable_IdlePriority=5;Ve.unstable_ImmediatePriority=1;Ve.unstable_LowPriority=4;Ve.unstable_NormalPriority=3;Ve.unstable_Profiling=null;Ve.unstable_UserBlockingPriority=2;Ve.unstable_cancelCallback=function(e){e.callback=null};Ve.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):dd=0<e?Math.floor(1e3/e):5};Ve.unstable_getCurrentPriorityLevel=function(){return gt};Ve.unstable_next=function(e){switch(gt){case 1:case 2:case 3:var t=3;break;default:t=gt}var i=gt;gt=t;try{return e()}finally{gt=i}};Ve.unstable_requestPaint=function(){as=!0};Ve.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var i=gt;gt=e;try{return t()}finally{gt=i}};Ve.unstable_scheduleCallback=function(e,t,i){var n=Ve.unstable_now();switch(typeof i=="object"&&i!==null?(i=i.delay,i=typeof i=="number"&&0<i?n+i:n):i=n,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=i+a,e={id:fh++,callback:t,priorityLevel:e,startTime:i,expirationTime:a,sortIndex:-1},i>n?(e.sortIndex=i,is(Fi,e),mi(zi)===null&&e===mi(Fi)&&(al?(cd(ll),ll=-1):al=!0,rs(ls,i-n))):(e.sortIndex=a,is(zi,e),nl||ns||(nl=!0,aa||(aa=!0,na()))),e};Ve.unstable_shouldYield=md;Ve.unstable_wrapCallback=function(e){var t=gt;return function(){var i=gt;gt=t;try{return e.apply(this,arguments)}finally{gt=i}}}});var kd=fi((Cb,gd)=>{"use strict";gd.exports=pd()});var Td=fi(ie=>{"use strict";var os=Symbol.for("react.transitional.element"),mh=Symbol.for("react.portal"),ph=Symbol.for("react.fragment"),gh=Symbol.for("react.strict_mode"),kh=Symbol.for("react.profiler"),hh=Symbol.for("react.consumer"),yh=Symbol.for("react.context"),bh=Symbol.for("react.forward_ref"),vh=Symbol.for("react.suspense"),xh=Symbol.for("react.memo"),xd=Symbol.for("react.lazy"),Sh=Symbol.for("react.activity"),hd=Symbol.iterator;function Dh(e){return e===null||typeof e!="object"?null:(e=hd&&e[hd]||e["@@iterator"],typeof e=="function"?e:null)}var Sd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Dd=Object.assign,Ed={};function ra(e,t,i){this.props=e,this.context=t,this.refs=Ed,this.updater=i||Sd}ra.prototype.isReactComponent={};ra.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ra.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function zd(){}zd.prototype=ra.prototype;function cs(e,t,i){this.props=e,this.context=t,this.refs=Ed,this.updater=i||Sd}var ds=cs.prototype=new zd;ds.constructor=cs;Dd(ds,ra.prototype);ds.isPureReactComponent=!0;var yd=Array.isArray;function ss(){}var Ye={H:null,A:null,T:null,S:null},Ad=Object.prototype.hasOwnProperty;function fs(e,t,i){var n=i.ref;return{$$typeof:os,type:e,key:t,ref:n!==void 0?n:null,props:i}}function Eh(e,t){return fs(e.type,t,e.props)}function ms(e){return typeof e=="object"&&e!==null&&e.$$typeof===os}function zh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(i){return t[i]})}var bd=/\/+/g;function us(e,t){return typeof e=="object"&&e!==null&&e.key!=null?zh(""+e.key):t.toString(36)}function Ah(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ss,ss):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function la(e,t,i,n,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case os:case mh:r=!0;break;case xd:return r=e._init,la(r(e._payload),t,i,n,a)}}if(r)return a=a(e),r=n===""?"."+us(e,0):n,yd(a)?(i="",r!=null&&(i=r.replace(bd,"$&/")+"/"),la(a,t,i,"",function(o){return o})):a!=null&&(ms(a)&&(a=Eh(a,i+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(bd,"$&/")+"/")+r)),t.push(a)),1;r=0;var u=n===""?".":n+":";if(yd(e))for(var s=0;s<e.length;s++)n=e[s],l=u+us(n,s),r+=la(n,t,i,l,a);else if(s=Dh(e),typeof s=="function")for(e=s.call(e),s=0;!(n=e.next()).done;)n=n.value,l=u+us(n,s++),r+=la(n,t,i,l,a);else if(l==="object"){if(typeof e.then=="function")return la(Ah(e),t,i,n,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function mr(e,t,i){if(e==null)return e;var n=[],a=0;return la(e,n,"","",function(l){return t.call(i,l,a++)}),n}function Th(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i)},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var vd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Nh={map:mr,forEach:function(e,t,i){mr(e,function(){t.apply(this,arguments)},i)},count:function(e){var t=0;return mr(e,function(){t++}),t},toArray:function(e){return mr(e,function(t){return t})||[]},only:function(e){if(!ms(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ie.Activity=Sh;ie.Children=Nh;ie.Component=ra;ie.Fragment=ph;ie.Profiler=kh;ie.PureComponent=cs;ie.StrictMode=gh;ie.Suspense=vh;ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ye;ie.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ye.H.useMemoCache(e)}};ie.cache=function(e){return function(){return e.apply(null,arguments)}};ie.cacheSignal=function(){return null};ie.cloneElement=function(e,t,i){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var n=Dd({},e.props),a=e.key;if(t!=null)for(l in t.key!==void 0&&(a=""+t.key),t)!Ad.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(n[l]=t[l]);var l=arguments.length-2;if(l===1)n.children=i;else if(1<l){for(var r=Array(l),u=0;u<l;u++)r[u]=arguments[u+2];n.children=r}return fs(e.type,a,n)};ie.createContext=function(e){return e={$$typeof:yh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:hh,_context:e},e};ie.createElement=function(e,t,i){var n,a={},l=null;if(t!=null)for(n in t.key!==void 0&&(l=""+t.key),t)Ad.call(t,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(a[n]=t[n]);var r=arguments.length-2;if(r===1)a.children=i;else if(1<r){for(var u=Array(r),s=0;s<r;s++)u[s]=arguments[s+2];a.children=u}if(e&&e.defaultProps)for(n in r=e.defaultProps,r)a[n]===void 0&&(a[n]=r[n]);return fs(e,l,a)};ie.createRef=function(){return{current:null}};ie.forwardRef=function(e){return{$$typeof:bh,render:e}};ie.isValidElement=ms;ie.lazy=function(e){return{$$typeof:xd,_payload:{_status:-1,_result:e},_init:Th}};ie.memo=function(e,t){return{$$typeof:xh,type:e,compare:t===void 0?null:t}};ie.startTransition=function(e){var t=Ye.T,i={};Ye.T=i;try{var n=e(),a=Ye.S;a!==null&&a(i,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(ss,vd)}catch(l){vd(l)}finally{t!==null&&i.types!==null&&(t.types=i.types),Ye.T=t}};ie.unstable_useCacheRefresh=function(){return Ye.H.useCacheRefresh()};ie.use=function(e){return Ye.H.use(e)};ie.useActionState=function(e,t,i){return Ye.H.useActionState(e,t,i)};ie.useCallback=function(e,t){return Ye.H.useCallback(e,t)};ie.useContext=function(e){return Ye.H.useContext(e)};ie.useDebugValue=function(){};ie.useDeferredValue=function(e,t){return Ye.H.useDeferredValue(e,t)};ie.useEffect=function(e,t){return Ye.H.useEffect(e,t)};ie.useEffectEvent=function(e){return Ye.H.useEffectEvent(e)};ie.useId=function(){return Ye.H.useId()};ie.useImperativeHandle=function(e,t,i){return Ye.H.useImperativeHandle(e,t,i)};ie.useInsertionEffect=function(e,t){return Ye.H.useInsertionEffect(e,t)};ie.useLayoutEffect=function(e,t){return Ye.H.useLayoutEffect(e,t)};ie.useMemo=function(e,t){return Ye.H.useMemo(e,t)};ie.useOptimistic=function(e,t){return Ye.H.useOptimistic(e,t)};ie.useReducer=function(e,t,i){return Ye.H.useReducer(e,t,i)};ie.useRef=function(e){return Ye.H.useRef(e)};ie.useState=function(e){return Ye.H.useState(e)};ie.useSyncExternalStore=function(e,t,i){return Ye.H.useSyncExternalStore(e,t,i)};ie.useTransition=function(){return Ye.H.useTransition()};ie.version="19.2.8"});var pi=fi((Bb,Nd)=>{"use strict";Nd.exports=Td()});var wd=fi(ht=>{"use strict";var Mh=pi();function Md(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Wi(){}var kt={d:{f:Wi,r:function(){throw Error(Md(522))},D:Wi,C:Wi,L:Wi,m:Wi,X:Wi,S:Wi,M:Wi},p:0,findDOMNode:null},wh=Symbol.for("react.portal");function Lh(e,t,i){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:wh,key:n==null?null:""+n,children:e,containerInfo:t,implementation:i}}var rl=Mh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function pr(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=kt;ht.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Md(299));return Lh(e,t,null,i)};ht.flushSync=function(e){var t=rl.T,i=kt.p;try{if(rl.T=null,kt.p=2,e)return e()}finally{rl.T=t,kt.p=i,kt.d.f()}};ht.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,kt.d.C(e,t))};ht.prefetchDNS=function(e){typeof e=="string"&&kt.d.D(e)};ht.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var i=t.as,n=pr(i,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;i==="style"?kt.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:n,integrity:a,fetchPriority:l}):i==="script"&&kt.d.X(e,{crossOrigin:n,integrity:a,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};ht.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var i=pr(t.as,t.crossOrigin);kt.d.M(e,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&kt.d.M(e)};ht.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var i=t.as,n=pr(i,t.crossOrigin);kt.d.L(e,i,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};ht.preloadModule=function(e,t){if(typeof e=="string")if(t){var i=pr(t.as,t.crossOrigin);kt.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else kt.d.m(e)};ht.requestFormReset=function(e){kt.d.r(e)};ht.unstable_batchedUpdates=function(e,t){return e(t)};ht.useFormState=function(e,t,i){return rl.H.useFormState(e,t,i)};ht.useFormStatus=function(){return rl.H.useHostTransitionStatus()};ht.version="19.2.8"});var Cd=fi((_b,Od)=>{"use strict";function Ld(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ld)}catch(e){console.error(e)}}Ld(),Od.exports=wd()});var Zg=fi(Hu=>{"use strict";var it=kd(),rm=pi(),Oh=Cd();function A(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function um(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Zl(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function sm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function om(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Rd(e){if(Zl(e)!==e)throw Error(A(188))}function Ch(e){var t=e.alternate;if(!t){if(t=Zl(e),t===null)throw Error(A(188));return t!==e?null:e}for(var i=e,n=t;;){var a=i.return;if(a===null)break;var l=a.alternate;if(l===null){if(n=a.return,n!==null){i=n;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===i)return Rd(a),e;if(l===n)return Rd(a),t;l=l.sibling}throw Error(A(188))}if(i.return!==n.return)i=a,n=l;else{for(var r=!1,u=a.child;u;){if(u===i){r=!0,i=a,n=l;break}if(u===n){r=!0,n=a,i=l;break}u=u.sibling}if(!r){for(u=l.child;u;){if(u===i){r=!0,i=l,n=a;break}if(u===n){r=!0,n=l,i=a;break}u=u.sibling}if(!r)throw Error(A(189))}}if(i.alternate!==n)throw Error(A(190))}if(i.tag!==3)throw Error(A(188));return i.stateNode.current===i?e:t}function cm(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=cm(e),t!==null)return t;e=e.sibling}return null}var He=Object.assign,Rh=Symbol.for("react.element"),gr=Symbol.for("react.transitional.element"),pl=Symbol.for("react.portal"),fa=Symbol.for("react.fragment"),dm=Symbol.for("react.strict_mode"),$s=Symbol.for("react.profiler"),fm=Symbol.for("react.consumer"),Ci=Symbol.for("react.context"),qo=Symbol.for("react.forward_ref"),Qs=Symbol.for("react.suspense"),Js=Symbol.for("react.suspense_list"),Go=Symbol.for("react.memo"),Ii=Symbol.for("react.lazy"),Fs=Symbol.for("react.activity"),Bh=Symbol.for("react.memo_cache_sentinel"),Bd=Symbol.iterator;function ul(e){return e===null||typeof e!="object"?null:(e=Bd&&e[Bd]||e["@@iterator"],typeof e=="function"?e:null)}var Yh=Symbol.for("react.client.reference");function Ws(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Yh?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fa:return"Fragment";case $s:return"Profiler";case dm:return"StrictMode";case Qs:return"Suspense";case Js:return"SuspenseList";case Fs:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case pl:return"Portal";case Ci:return e.displayName||"Context";case fm:return(e._context.displayName||"Context")+".Consumer";case qo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Go:return t=e.displayName||null,t!==null?t:Ws(e.type)||"Memo";case Ii:t=e._payload,e=e._init;try{return Ws(e(t))}catch{}}return null}var gl=Array.isArray,Q=rm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=Oh.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Yn={pending:!1,data:null,method:null,action:null},Is=[],ma=-1;function bi(e){return{current:e}}function st(e){0>ma||(e.current=Is[ma],Is[ma]=null,ma--)}function Ce(e,t){ma++,Is[ma]=e.current,e.current=t}var yi=bi(null),Ol=bi(null),cn=bi(null),Qr=bi(null);function Jr(e,t){switch(Ce(cn,t),Ce(Ol,e),Ce(yi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?qf(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=qf(t),e=Og(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}st(yi),Ce(yi,e)}function La(){st(yi),st(Ol),st(cn)}function Ps(e){e.memoizedState!==null&&Ce(Qr,e);var t=yi.current,i=Og(t,e.type);t!==i&&(Ce(Ol,e),Ce(yi,i))}function Fr(e){Ol.current===e&&(st(yi),st(Ol)),Qr.current===e&&(st(Qr),ql._currentValue=Yn)}var ps,Yd;function On(e){if(ps===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);ps=t&&t[1]||"",Yd=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ps+e+Yd}var gs=!1;function ks(e,t){if(!e||gs)return"";gs=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var k=function(){throw Error()};if(Object.defineProperty(k.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(k,[])}catch(f){var p=f}Reflect.construct(e,[],k)}else{try{k.call()}catch(f){p=f}e.call(k.prototype)}}else{try{throw Error()}catch(f){p=f}(k=e())&&typeof k.catch=="function"&&k.catch(function(){})}}catch(f){if(f&&p&&typeof f.stack=="string")return[f.stack,p.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),r=l[0],u=l[1];if(r&&u){var s=r.split(`
`),o=u.split(`
`);for(a=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;a<o.length&&!o[a].includes("DetermineComponentFrameRoot");)a++;if(n===s.length||a===o.length)for(n=s.length-1,a=o.length-1;1<=n&&0<=a&&s[n]!==o[a];)a--;for(;1<=n&&0<=a;n--,a--)if(s[n]!==o[a]){if(n!==1||a!==1)do if(n--,a--,0>a||s[n]!==o[a]){var d=`
`+s[n].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=n&&0<=a);break}}}finally{gs=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?On(i):""}function _h(e,t){switch(e.tag){case 26:case 27:case 5:return On(e.type);case 16:return On("Lazy");case 13:return e.child!==t&&t!==null?On("Suspense Fallback"):On("Suspense");case 19:return On("SuspenseList");case 0:case 15:return ks(e.type,!1);case 11:return ks(e.type.render,!1);case 1:return ks(e.type,!0);case 31:return On("Activity");default:return""}}function _d(e){try{var t="",i=null;do t+=_h(e,i),i=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var eo=Object.prototype.hasOwnProperty,Xo=it.unstable_scheduleCallback,hs=it.unstable_cancelCallback,Uh=it.unstable_shouldYield,Hh=it.unstable_requestPaint,_t=it.unstable_now,Kh=it.unstable_getCurrentPriorityLevel,mm=it.unstable_ImmediatePriority,pm=it.unstable_UserBlockingPriority,Wr=it.unstable_NormalPriority,jh=it.unstable_LowPriority,gm=it.unstable_IdlePriority,Vh=it.log,qh=it.unstable_setDisableYieldValue,$l=null,Ut=null;function ln(e){if(typeof Vh=="function"&&qh(e),Ut&&typeof Ut.setStrictMode=="function")try{Ut.setStrictMode($l,e)}catch{}}var Ht=Math.clz32?Math.clz32:Zh,Gh=Math.log,Xh=Math.LN2;function Zh(e){return e>>>=0,e===0?32:31-(Gh(e)/Xh|0)|0}var kr=256,hr=262144,yr=4194304;function Cn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Du(e,t,i){var n=e.pendingLanes;if(n===0)return 0;var a=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var u=n&134217727;return u!==0?(n=u&~l,n!==0?a=Cn(n):(r&=u,r!==0?a=Cn(r):i||(i=u&~e,i!==0&&(a=Cn(i))))):(u=n&~l,u!==0?a=Cn(u):r!==0?a=Cn(r):i||(i=n&~e,i!==0&&(a=Cn(i)))),a===0?0:t!==0&&t!==a&&(t&l)===0&&(l=a&-a,i=t&-t,l>=i||l===32&&(i&4194048)!==0)?t:a}function Ql(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $h(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function km(){var e=yr;return yr<<=1,(yr&62914560)===0&&(yr=4194304),e}function ys(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Jl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Qh(e,t,i,n,a,l){var r=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var u=e.entanglements,s=e.expirationTimes,o=e.hiddenUpdates;for(i=r&~i;0<i;){var d=31-Ht(i),k=1<<d;u[d]=0,s[d]=-1;var p=o[d];if(p!==null)for(o[d]=null,d=0;d<p.length;d++){var f=p[d];f!==null&&(f.lane&=-536870913)}i&=~k}n!==0&&hm(e,n,0),l!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function hm(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-Ht(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|i&261930}function ym(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var n=31-Ht(i),a=1<<n;a&t|e[n]&t&&(e[n]|=t),i&=~a}}function bm(e,t){var i=t&-t;return i=(i&42)!==0?1:Zo(i),(i&(e.suspendedLanes|t))!==0?0:i}function Zo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $o(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function vm(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:qg(e.type))}function Ud(e,t){var i=ve.p;try{return ve.p=e,t()}finally{ve.p=i}}var Dn=Math.random().toString(36).slice(2),ct="__reactFiber$"+Dn,At="__reactProps$"+Dn,Va="__reactContainer$"+Dn,to="__reactEvents$"+Dn,Jh="__reactListeners$"+Dn,Fh="__reactHandles$"+Dn,Hd="__reactResources$"+Dn,Fl="__reactMarker$"+Dn;function Qo(e){delete e[ct],delete e[At],delete e[to],delete e[Jh],delete e[Fh]}function pa(e){var t=e[ct];if(t)return t;for(var i=e.parentNode;i;){if(t=i[Va]||i[ct]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=Qf(e);e!==null;){if(i=e[ct])return i;e=Qf(e)}return t}e=i,i=e.parentNode}return null}function qa(e){if(e=e[ct]||e[Va]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function kl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(A(33))}function Ea(e){var t=e[Hd];return t||(t=e[Hd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ut(e){e[Fl]=!0}var xm=new Set,Sm={};function Zn(e,t){Oa(e,t),Oa(e+"Capture",t)}function Oa(e,t){for(Sm[e]=t,e=0;e<t.length;e++)xm.add(t[e])}var Wh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Kd={},jd={};function Ih(e){return eo.call(jd,e)?!0:eo.call(Kd,e)?!1:Wh.test(e)?jd[e]=!0:(Kd[e]=!0,!1)}function Cr(e,t,i){if(Ih(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+i)}}function br(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+i)}}function Ai(e,t,i,n){if(n===null)e.removeAttribute(i);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,""+n)}}function Jt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Dm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ph(e,t,i){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){i=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function io(e){if(!e._valueTracker){var t=Dm(e)?"checked":"value";e._valueTracker=Ph(e,t,""+e[t])}}function Em(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),n="";return e&&(n=Dm(e)?e.checked?"true":"false":e.value),e=n,e!==i?(t.setValue(e),!0):!1}function Ir(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ey=/[\n"\\]/g;function It(e){return e.replace(ey,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function no(e,t,i,n,a,l,r,u){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Jt(t)):e.value!==""+Jt(t)&&(e.value=""+Jt(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?ao(e,r,Jt(t)):i!=null?ao(e,r,Jt(i)):n!=null&&e.removeAttribute("value"),a==null&&l!=null&&(e.defaultChecked=!!l),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.name=""+Jt(u):e.removeAttribute("name")}function zm(e,t,i,n,a,l,r,u){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||i!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){io(e);return}i=i!=null?""+Jt(i):"",t=t!=null?""+Jt(t):i,u||t===e.value||(e.value=t),e.defaultValue=t}n=n??a,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=u?e.checked:!!n,e.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),io(e)}function ao(e,t,i){t==="number"&&Ir(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function za(e,t,i,n){if(e=e.options,t){t={};for(var a=0;a<i.length;a++)t["$"+i[a]]=!0;for(i=0;i<e.length;i++)a=t.hasOwnProperty("$"+e[i].value),e[i].selected!==a&&(e[i].selected=a),a&&n&&(e[i].defaultSelected=!0)}else{for(i=""+Jt(i),t=null,a=0;a<e.length;a++){if(e[a].value===i){e[a].selected=!0,n&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Am(e,t,i){if(t!=null&&(t=""+Jt(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+Jt(i):""}function Tm(e,t,i,n){if(t==null){if(n!=null){if(i!=null)throw Error(A(92));if(gl(n)){if(1<n.length)throw Error(A(93));n=n[0]}i=n}i==null&&(i=""),t=i}i=Jt(t),e.defaultValue=i,n=e.textContent,n===i&&n!==""&&n!==null&&(e.value=n),io(e)}function Ca(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var ty=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vd(e,t,i){var n=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,i):typeof i!="number"||i===0||ty.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function Nm(e,t,i){if(t!=null&&typeof t!="object")throw Error(A(62));if(e=e.style,i!=null){for(var n in i)!i.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var a in t)n=t[a],t.hasOwnProperty(a)&&i[a]!==n&&Vd(e,a,n)}else for(var l in t)t.hasOwnProperty(l)&&Vd(e,l,t[l])}function Jo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var iy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ny=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Rr(e){return ny.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ri(){}var lo=null;function Fo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ga=null,Aa=null;function qd(e){var t=qa(e);if(t&&(e=t.stateNode)){var i=e[At]||null;e:switch(e=t.stateNode,t.type){case"input":if(no(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+It(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var n=i[t];if(n!==e&&n.form===e.form){var a=n[At]||null;if(!a)throw Error(A(90));no(n,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<i.length;t++)n=i[t],n.form===e.form&&Em(n)}break e;case"textarea":Am(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&za(e,!!i.multiple,t,!1)}}}var bs=!1;function Mm(e,t,i){if(bs)return e(t,i);bs=!0;try{var n=e(t);return n}finally{if(bs=!1,(ga!==null||Aa!==null)&&(Bu(),ga&&(t=ga,e=Aa,Aa=ga=null,qd(t),e)))for(t=0;t<e.length;t++)qd(e[t])}}function Cl(e,t){var i=e.stateNode;if(i===null)return null;var n=i[At]||null;if(n===null)return null;i=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(A(231,t,typeof i));return i}var Hi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ro=!1;if(Hi)try{ua={},Object.defineProperty(ua,"passive",{get:function(){ro=!0}}),window.addEventListener("test",ua,ua),window.removeEventListener("test",ua,ua)}catch{ro=!1}var ua,rn=null,Wo=null,Br=null;function wm(){if(Br)return Br;var e,t=Wo,i=t.length,n,a="value"in rn?rn.value:rn.textContent,l=a.length;for(e=0;e<i&&t[e]===a[e];e++);var r=i-e;for(n=1;n<=r&&t[i-n]===a[l-n];n++);return Br=a.slice(e,1<n?1-n:void 0)}function Yr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vr(){return!0}function Gd(){return!1}function Tt(e){function t(i,n,a,l,r){this._reactName=i,this._targetInst=a,this.type=n,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var u in e)e.hasOwnProperty(u)&&(i=e[u],this[u]=i?i(l):l[u]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?vr:Gd,this.isPropagationStopped=Gd,this}return He(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=vr)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=vr)},persist:function(){},isPersistent:vr}),t}var $n={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Eu=Tt($n),Wl=He({},$n,{view:0,detail:0}),ay=Tt(Wl),vs,xs,sl,zu=He({},Wl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Io,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==sl&&(sl&&e.type==="mousemove"?(vs=e.screenX-sl.screenX,xs=e.screenY-sl.screenY):xs=vs=0,sl=e),vs)},movementY:function(e){return"movementY"in e?e.movementY:xs}}),Xd=Tt(zu),ly=He({},zu,{dataTransfer:0}),ry=Tt(ly),uy=He({},Wl,{relatedTarget:0}),Ss=Tt(uy),sy=He({},$n,{animationName:0,elapsedTime:0,pseudoElement:0}),oy=Tt(sy),cy=He({},$n,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dy=Tt(cy),fy=He({},$n,{data:0}),Zd=Tt(fy),my={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},py={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ky(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=gy[e])?!!t[e]:!1}function Io(){return ky}var hy=He({},Wl,{key:function(e){if(e.key){var t=my[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?py[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Io,charCode:function(e){return e.type==="keypress"?Yr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yy=Tt(hy),by=He({},zu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$d=Tt(by),vy=He({},Wl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Io}),xy=Tt(vy),Sy=He({},$n,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dy=Tt(Sy),Ey=He({},zu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zy=Tt(Ey),Ay=He({},$n,{newState:0,oldState:0}),Ty=Tt(Ay),Ny=[9,13,27,32],Po=Hi&&"CompositionEvent"in window,bl=null;Hi&&"documentMode"in document&&(bl=document.documentMode);var My=Hi&&"TextEvent"in window&&!bl,Lm=Hi&&(!Po||bl&&8<bl&&11>=bl),Qd=" ",Jd=!1;function Om(e,t){switch(e){case"keyup":return Ny.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ka=!1;function wy(e,t){switch(e){case"compositionend":return Cm(t);case"keypress":return t.which!==32?null:(Jd=!0,Qd);case"textInput":return e=t.data,e===Qd&&Jd?null:e;default:return null}}function Ly(e,t){if(ka)return e==="compositionend"||!Po&&Om(e,t)?(e=wm(),Br=Wo=rn=null,ka=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Lm&&t.locale!=="ko"?null:t.data;default:return null}}var Oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Oy[e.type]:t==="textarea"}function Rm(e,t,i,n){ga?Aa?Aa.push(n):Aa=[n]:ga=n,t=ku(t,"onChange"),0<t.length&&(i=new Eu("onChange","change",null,i,n),e.push({event:i,listeners:t}))}var vl=null,Rl=null;function Cy(e){Mg(e,0)}function Au(e){var t=kl(e);if(Em(t))return e}function Wd(e,t){if(e==="change")return t}var Bm=!1;Hi&&(Hi?(Sr="oninput"in document,Sr||(Ds=document.createElement("div"),Ds.setAttribute("oninput","return;"),Sr=typeof Ds.oninput=="function"),xr=Sr):xr=!1,Bm=xr&&(!document.documentMode||9<document.documentMode));var xr,Sr,Ds;function Id(){vl&&(vl.detachEvent("onpropertychange",Ym),Rl=vl=null)}function Ym(e){if(e.propertyName==="value"&&Au(Rl)){var t=[];Rm(t,Rl,e,Fo(e)),Mm(Cy,t)}}function Ry(e,t,i){e==="focusin"?(Id(),vl=t,Rl=i,vl.attachEvent("onpropertychange",Ym)):e==="focusout"&&Id()}function By(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Au(Rl)}function Yy(e,t){if(e==="click")return Au(t)}function _y(e,t){if(e==="input"||e==="change")return Au(t)}function Uy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var jt=typeof Object.is=="function"?Object.is:Uy;function Bl(e,t){if(jt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(n=0;n<i.length;n++){var a=i[n];if(!eo.call(t,a)||!jt(e[a],t[a]))return!1}return!0}function Pd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ef(e,t){var i=Pd(e);e=0;for(var n;i;){if(i.nodeType===3){if(n=e+i.textContent.length,e<=t&&n>=t)return{node:i,offset:t-e};e=n}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Pd(i)}}function _m(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?_m(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Um(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ir(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Ir(e.document)}return t}function ec(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Hy=Hi&&"documentMode"in document&&11>=document.documentMode,ha=null,uo=null,xl=null,so=!1;function tf(e,t,i){var n=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;so||ha==null||ha!==Ir(n)||(n=ha,"selectionStart"in n&&ec(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),xl&&Bl(xl,n)||(xl=n,n=ku(uo,"onSelect"),0<n.length&&(t=new Eu("onSelect","select",null,t,i),e.push({event:t,listeners:n}),t.target=ha)))}function Ln(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var ya={animationend:Ln("Animation","AnimationEnd"),animationiteration:Ln("Animation","AnimationIteration"),animationstart:Ln("Animation","AnimationStart"),transitionrun:Ln("Transition","TransitionRun"),transitionstart:Ln("Transition","TransitionStart"),transitioncancel:Ln("Transition","TransitionCancel"),transitionend:Ln("Transition","TransitionEnd")},Es={},Hm={};Hi&&(Hm=document.createElement("div").style,"AnimationEvent"in window||(delete ya.animationend.animation,delete ya.animationiteration.animation,delete ya.animationstart.animation),"TransitionEvent"in window||delete ya.transitionend.transition);function Qn(e){if(Es[e])return Es[e];if(!ya[e])return e;var t=ya[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Hm)return Es[e]=t[i];return e}var Km=Qn("animationend"),jm=Qn("animationiteration"),Vm=Qn("animationstart"),Ky=Qn("transitionrun"),jy=Qn("transitionstart"),Vy=Qn("transitioncancel"),qm=Qn("transitionend"),Gm=new Map,oo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");oo.push("scrollEnd");function oi(e,t){Gm.set(e,t),Zn(t,[e])}var Pr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Qt=[],ba=0,tc=0;function Tu(){for(var e=ba,t=tc=ba=0;t<e;){var i=Qt[t];Qt[t++]=null;var n=Qt[t];Qt[t++]=null;var a=Qt[t];Qt[t++]=null;var l=Qt[t];if(Qt[t++]=null,n!==null&&a!==null){var r=n.pending;r===null?a.next=a:(a.next=r.next,r.next=a),n.pending=a}l!==0&&Xm(i,a,l)}}function Nu(e,t,i,n){Qt[ba++]=e,Qt[ba++]=t,Qt[ba++]=i,Qt[ba++]=n,tc|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function ic(e,t,i,n){return Nu(e,t,i,n),eu(e)}function Jn(e,t){return Nu(e,null,null,t),eu(e)}function Xm(e,t,i){e.lanes|=i;var n=e.alternate;n!==null&&(n.lanes|=i);for(var a=!1,l=e.return;l!==null;)l.childLanes|=i,n=l.alternate,n!==null&&(n.childLanes|=i),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(a=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,a&&t!==null&&(a=31-Ht(i),e=l.hiddenUpdates,n=e[a],n===null?e[a]=[t]:n.push(t),t.lane=i|536870912),l):null}function eu(e){if(50<wl)throw wl=0,Lo=null,Error(A(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var va={};function qy(e,t,i,n){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bt(e,t,i,n){return new qy(e,t,i,n)}function nc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yi(e,t){var i=e.alternate;return i===null?(i=Bt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function Zm(e,t){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function _r(e,t,i,n,a,l){var r=0;if(n=e,typeof e=="function")nc(e)&&(r=1);else if(typeof e=="string")r=Z0(e,i,yi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Fs:return e=Bt(31,i,t,a),e.elementType=Fs,e.lanes=l,e;case fa:return _n(i.children,a,l,t);case dm:r=8,a|=24;break;case $s:return e=Bt(12,i,t,a|2),e.elementType=$s,e.lanes=l,e;case Qs:return e=Bt(13,i,t,a),e.elementType=Qs,e.lanes=l,e;case Js:return e=Bt(19,i,t,a),e.elementType=Js,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ci:r=10;break e;case fm:r=9;break e;case qo:r=11;break e;case Go:r=14;break e;case Ii:r=16,n=null;break e}r=29,i=Error(A(130,e===null?"null":typeof e,"")),n=null}return t=Bt(r,i,t,a),t.elementType=e,t.type=n,t.lanes=l,t}function _n(e,t,i,n){return e=Bt(7,e,n,t),e.lanes=i,e}function zs(e,t,i){return e=Bt(6,e,null,t),e.lanes=i,e}function $m(e){var t=Bt(18,null,null,0);return t.stateNode=e,t}function As(e,t,i){return t=Bt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var nf=new WeakMap;function Pt(e,t){if(typeof e=="object"&&e!==null){var i=nf.get(e);return i!==void 0?i:(t={value:e,source:t,stack:_d(t)},nf.set(e,t),t)}return{value:e,source:t,stack:_d(t)}}var xa=[],Sa=0,tu=null,Yl=0,Ft=[],Wt=0,bn=null,gi=1,ki="";function Li(e,t){xa[Sa++]=Yl,xa[Sa++]=tu,tu=e,Yl=t}function Qm(e,t,i){Ft[Wt++]=gi,Ft[Wt++]=ki,Ft[Wt++]=bn,bn=e;var n=gi;e=ki;var a=32-Ht(n)-1;n&=~(1<<a),i+=1;var l=32-Ht(t)+a;if(30<l){var r=a-a%5;l=(n&(1<<r)-1).toString(32),n>>=r,a-=r,gi=1<<32-Ht(t)+a|i<<a|n,ki=l+e}else gi=1<<l|i<<a|n,ki=e}function ac(e){e.return!==null&&(Li(e,1),Qm(e,1,0))}function lc(e){for(;e===tu;)tu=xa[--Sa],xa[Sa]=null,Yl=xa[--Sa],xa[Sa]=null;for(;e===bn;)bn=Ft[--Wt],Ft[Wt]=null,ki=Ft[--Wt],Ft[Wt]=null,gi=Ft[--Wt],Ft[Wt]=null}function Jm(e,t){Ft[Wt++]=gi,Ft[Wt++]=ki,Ft[Wt++]=bn,gi=t.id,ki=t.overflow,bn=e}var dt=null,Ue=null,me=!1,dn=null,ei=!1,co=Error(A(519));function vn(e){var t=Error(A(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _l(Pt(t,e)),co}function af(e){var t=e.stateNode,i=e.type,n=e.memoizedProps;switch(t[ct]=e,t[At]=n,i){case"dialog":se("cancel",t),se("close",t);break;case"iframe":case"object":case"embed":se("load",t);break;case"video":case"audio":for(i=0;i<jl.length;i++)se(jl[i],t);break;case"source":se("error",t);break;case"img":case"image":case"link":se("error",t),se("load",t);break;case"details":se("toggle",t);break;case"input":se("invalid",t),zm(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":se("invalid",t);break;case"textarea":se("invalid",t),Tm(t,n.value,n.defaultValue,n.children)}i=n.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||n.suppressHydrationWarning===!0||Lg(t.textContent,i)?(n.popover!=null&&(se("beforetoggle",t),se("toggle",t)),n.onScroll!=null&&se("scroll",t),n.onScrollEnd!=null&&se("scrollend",t),n.onClick!=null&&(t.onclick=Ri),t=!0):t=!1,t||vn(e,!0)}function lf(e){for(dt=e.return;dt;)switch(dt.tag){case 5:case 31:case 13:ei=!1;return;case 27:case 3:ei=!0;return;default:dt=dt.return}}function sa(e){if(e!==dt)return!1;if(!me)return lf(e),me=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||Yo(e.type,e.memoizedProps)),i=!i),i&&Ue&&vn(e),lf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ue=$f(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));Ue=$f(e)}else t===27?(t=Ue,En(e.type)?(e=Ko,Ko=null,Ue=e):Ue=t):Ue=dt?ii(e.stateNode.nextSibling):null;return!0}function jn(){Ue=dt=null,me=!1}function Ts(){var e=dn;return e!==null&&(Et===null?Et=e:Et.push.apply(Et,e),dn=null),e}function _l(e){dn===null?dn=[e]:dn.push(e)}var fo=bi(null),Fn=null,Bi=null;function en(e,t,i){Ce(fo,t._currentValue),t._currentValue=i}function _i(e){e._currentValue=fo.current,st(fo)}function mo(e,t,i){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===i)break;e=e.return}}function po(e,t,i,n){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var l=a.dependencies;if(l!==null){var r=a.child;l=l.firstContext;e:for(;l!==null;){var u=l;l=a;for(var s=0;s<t.length;s++)if(u.context===t[s]){l.lanes|=i,u=l.alternate,u!==null&&(u.lanes|=i),mo(l.return,i,e),n||(r=null);break e}l=u.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(A(341));r.lanes|=i,l=r.alternate,l!==null&&(l.lanes|=i),mo(r,i,e),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Ga(e,t,i,n){e=null;for(var a=t,l=!1;a!==null;){if(!l){if((a.flags&524288)!==0)l=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(A(387));if(r=r.memoizedProps,r!==null){var u=a.type;jt(a.pendingProps.value,r.value)||(e!==null?e.push(u):e=[u])}}else if(a===Qr.current){if(r=a.alternate,r===null)throw Error(A(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ql):e=[ql])}a=a.return}e!==null&&po(t,e,i,n),t.flags|=262144}function iu(e){for(e=e.firstContext;e!==null;){if(!jt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Vn(e){Fn=e,Bi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ft(e){return Fm(Fn,e)}function Dr(e,t){return Fn===null&&Vn(e),Fm(e,t)}function Fm(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},Bi===null){if(e===null)throw Error(A(308));Bi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Bi=Bi.next=t;return i}var Gy=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},Xy=it.unstable_scheduleCallback,Zy=it.unstable_NormalPriority,Ie={$$typeof:Ci,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rc(){return{controller:new Gy,data:new Map,refCount:0}}function Il(e){e.refCount--,e.refCount===0&&Xy(Zy,function(){e.controller.abort()})}var Sl=null,go=0,Ra=0,Ta=null;function $y(e,t){if(Sl===null){var i=Sl=[];go=0,Ra=Lc(),Ta={status:"pending",value:void 0,then:function(n){i.push(n)}}}return go++,t.then(rf,rf),t}function rf(){if(--go===0&&Sl!==null){Ta!==null&&(Ta.status="fulfilled");var e=Sl;Sl=null,Ra=0,Ta=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Qy(e,t){var i=[],n={status:"pending",value:null,reason:null,then:function(a){i.push(a)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var a=0;a<i.length;a++)(0,i[a])(t)},function(a){for(n.status="rejected",n.reason=a,a=0;a<i.length;a++)(0,i[a])(void 0)}),n}var uf=Q.S;Q.S=function(e,t){cg=_t(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$y(e,t),uf!==null&&uf(e,t)};var Un=bi(null);function uc(){var e=Un.current;return e!==null?e:Me.pooledCache}function Ur(e,t){t===null?Ce(Un,Un.current):Ce(Un,t.pool)}function Wm(){var e=uc();return e===null?null:{parent:Ie._currentValue,pool:e}}var Xa=Error(A(460)),sc=Error(A(474)),Mu=Error(A(542)),nu={then:function(){}};function sf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Im(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Ri,Ri),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,cf(e),e;default:if(typeof t.status=="string")t.then(Ri,Ri);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(A(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=n}},function(n){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,cf(e),e}throw Hn=t,Xa}}function Rn(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Hn=i,Xa):i}}var Hn=null;function of(){if(Hn===null)throw Error(A(459));var e=Hn;return Hn=null,e}function cf(e){if(e===Xa||e===Mu)throw Error(A(483))}var Na=null,Ul=0;function Er(e){var t=Ul;return Ul+=1,Na===null&&(Na=[]),Im(Na,e,t)}function ol(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zr(e,t){throw t.$$typeof===Rh?Error(A(525)):(e=Object.prototype.toString.call(t),Error(A(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Pm(e){function t(m,c){if(e){var h=m.deletions;h===null?(m.deletions=[c],m.flags|=16):h.push(c)}}function i(m,c){if(!e)return null;for(;c!==null;)t(m,c),c=c.sibling;return null}function n(m){for(var c=new Map;m!==null;)m.key!==null?c.set(m.key,m):c.set(m.index,m),m=m.sibling;return c}function a(m,c){return m=Yi(m,c),m.index=0,m.sibling=null,m}function l(m,c,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<c?(m.flags|=67108866,c):h):(m.flags|=67108866,c)):(m.flags|=1048576,c)}function r(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function u(m,c,h,y){return c===null||c.tag!==6?(c=zs(h,m.mode,y),c.return=m,c):(c=a(c,h),c.return=m,c)}function s(m,c,h,y){var E=h.type;return E===fa?d(m,c,h.props.children,y,h.key):c!==null&&(c.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ii&&Rn(E)===c.type)?(c=a(c,h.props),ol(c,h),c.return=m,c):(c=_r(h.type,h.key,h.props,null,m.mode,y),ol(c,h),c.return=m,c)}function o(m,c,h,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=As(h,m.mode,y),c.return=m,c):(c=a(c,h.children||[]),c.return=m,c)}function d(m,c,h,y,E){return c===null||c.tag!==7?(c=_n(h,m.mode,y,E),c.return=m,c):(c=a(c,h),c.return=m,c)}function k(m,c,h){if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return c=zs(""+c,m.mode,h),c.return=m,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case gr:return h=_r(c.type,c.key,c.props,null,m.mode,h),ol(h,c),h.return=m,h;case pl:return c=As(c,m.mode,h),c.return=m,c;case Ii:return c=Rn(c),k(m,c,h)}if(gl(c)||ul(c))return c=_n(c,m.mode,h,null),c.return=m,c;if(typeof c.then=="function")return k(m,Er(c),h);if(c.$$typeof===Ci)return k(m,Dr(m,c),h);zr(m,c)}return null}function p(m,c,h,y){var E=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return E!==null?null:u(m,c,""+h,y);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case gr:return h.key===E?s(m,c,h,y):null;case pl:return h.key===E?o(m,c,h,y):null;case Ii:return h=Rn(h),p(m,c,h,y)}if(gl(h)||ul(h))return E!==null?null:d(m,c,h,y,null);if(typeof h.then=="function")return p(m,c,Er(h),y);if(h.$$typeof===Ci)return p(m,c,Dr(m,h),y);zr(m,h)}return null}function f(m,c,h,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return m=m.get(h)||null,u(c,m,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case gr:return m=m.get(y.key===null?h:y.key)||null,s(c,m,y,E);case pl:return m=m.get(y.key===null?h:y.key)||null,o(c,m,y,E);case Ii:return y=Rn(y),f(m,c,h,y,E)}if(gl(y)||ul(y))return m=m.get(h)||null,d(c,m,y,E,null);if(typeof y.then=="function")return f(m,c,h,Er(y),E);if(y.$$typeof===Ci)return f(m,c,h,Dr(c,y),E);zr(c,y)}return null}function b(m,c,h,y){for(var E=null,D=null,z=c,O=c=0,x=null;z!==null&&O<h.length;O++){z.index>O?(x=z,z=null):x=z.sibling;var N=p(m,z,h[O],y);if(N===null){z===null&&(z=x);break}e&&z&&N.alternate===null&&t(m,z),c=l(N,c,O),D===null?E=N:D.sibling=N,D=N,z=x}if(O===h.length)return i(m,z),me&&Li(m,O),E;if(z===null){for(;O<h.length;O++)z=k(m,h[O],y),z!==null&&(c=l(z,c,O),D===null?E=z:D.sibling=z,D=z);return me&&Li(m,O),E}for(z=n(z);O<h.length;O++)x=f(z,m,O,h[O],y),x!==null&&(e&&x.alternate!==null&&z.delete(x.key===null?O:x.key),c=l(x,c,O),D===null?E=x:D.sibling=x,D=x);return e&&z.forEach(function(_){return t(m,_)}),me&&Li(m,O),E}function w(m,c,h,y){if(h==null)throw Error(A(151));for(var E=null,D=null,z=c,O=c=0,x=null,N=h.next();z!==null&&!N.done;O++,N=h.next()){z.index>O?(x=z,z=null):x=z.sibling;var _=p(m,z,N.value,y);if(_===null){z===null&&(z=x);break}e&&z&&_.alternate===null&&t(m,z),c=l(_,c,O),D===null?E=_:D.sibling=_,D=_,z=x}if(N.done)return i(m,z),me&&Li(m,O),E;if(z===null){for(;!N.done;O++,N=h.next())N=k(m,N.value,y),N!==null&&(c=l(N,c,O),D===null?E=N:D.sibling=N,D=N);return me&&Li(m,O),E}for(z=n(z);!N.done;O++,N=h.next())N=f(z,m,O,N.value,y),N!==null&&(e&&N.alternate!==null&&z.delete(N.key===null?O:N.key),c=l(N,c,O),D===null?E=N:D.sibling=N,D=N);return e&&z.forEach(function(Y){return t(m,Y)}),me&&Li(m,O),E}function L(m,c,h,y){if(typeof h=="object"&&h!==null&&h.type===fa&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case gr:e:{for(var E=h.key;c!==null;){if(c.key===E){if(E=h.type,E===fa){if(c.tag===7){i(m,c.sibling),y=a(c,h.props.children),y.return=m,m=y;break e}}else if(c.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ii&&Rn(E)===c.type){i(m,c.sibling),y=a(c,h.props),ol(y,h),y.return=m,m=y;break e}i(m,c);break}else t(m,c);c=c.sibling}h.type===fa?(y=_n(h.props.children,m.mode,y,h.key),y.return=m,m=y):(y=_r(h.type,h.key,h.props,null,m.mode,y),ol(y,h),y.return=m,m=y)}return r(m);case pl:e:{for(E=h.key;c!==null;){if(c.key===E)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){i(m,c.sibling),y=a(c,h.children||[]),y.return=m,m=y;break e}else{i(m,c);break}else t(m,c);c=c.sibling}y=As(h,m.mode,y),y.return=m,m=y}return r(m);case Ii:return h=Rn(h),L(m,c,h,y)}if(gl(h))return b(m,c,h,y);if(ul(h)){if(E=ul(h),typeof E!="function")throw Error(A(150));return h=E.call(h),w(m,c,h,y)}if(typeof h.then=="function")return L(m,c,Er(h),y);if(h.$$typeof===Ci)return L(m,c,Dr(m,h),y);zr(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,c!==null&&c.tag===6?(i(m,c.sibling),y=a(c,h),y.return=m,m=y):(i(m,c),y=zs(h,m.mode,y),y.return=m,m=y),r(m)):i(m,c)}return function(m,c,h,y){try{Ul=0;var E=L(m,c,h,y);return Na=null,E}catch(z){if(z===Xa||z===Mu)throw z;var D=Bt(29,z,null,m.mode);return D.lanes=y,D.return=m,D}}}var qn=Pm(!0),ep=Pm(!1),Pi=!1;function oc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ko(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function fn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function mn(e,t,i){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(be&2)!==0){var a=n.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t,t=eu(e),Xm(e,null,i),t}return Nu(e,n,t,i),eu(e)}function Dl(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,ym(e,i)}}function Ns(e,t){var i=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,i===n)){var a=null,l=null;if(i=i.firstBaseUpdate,i!==null){do{var r={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};l===null?a=l=r:l=l.next=r,i=i.next}while(i!==null);l===null?a=l=t:l=l.next=t}else a=l=t;i={baseState:n.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var ho=!1;function El(){if(ho){var e=Ta;if(e!==null)throw e}}function zl(e,t,i,n){ho=!1;var a=e.updateQueue;Pi=!1;var l=a.firstBaseUpdate,r=a.lastBaseUpdate,u=a.shared.pending;if(u!==null){a.shared.pending=null;var s=u,o=s.next;s.next=null,r===null?l=o:r.next=o,r=s;var d=e.alternate;d!==null&&(d=d.updateQueue,u=d.lastBaseUpdate,u!==r&&(u===null?d.firstBaseUpdate=o:u.next=o,d.lastBaseUpdate=s))}if(l!==null){var k=a.baseState;r=0,d=o=s=null,u=l;do{var p=u.lane&-536870913,f=p!==u.lane;if(f?(fe&p)===p:(n&p)===p){p!==0&&p===Ra&&(ho=!0),d!==null&&(d=d.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});e:{var b=e,w=u;p=t;var L=i;switch(w.tag){case 1:if(b=w.payload,typeof b=="function"){k=b.call(L,k,p);break e}k=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=w.payload,p=typeof b=="function"?b.call(L,k,p):b,p==null)break e;k=He({},k,p);break e;case 2:Pi=!0}}p=u.callback,p!==null&&(e.flags|=64,f&&(e.flags|=8192),f=a.callbacks,f===null?a.callbacks=[p]:f.push(p))}else f={lane:p,tag:u.tag,payload:u.payload,callback:u.callback,next:null},d===null?(o=d=f,s=k):d=d.next=f,r|=p;if(u=u.next,u===null){if(u=a.shared.pending,u===null)break;f=u,u=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);d===null&&(s=k),a.baseState=s,a.firstBaseUpdate=o,a.lastBaseUpdate=d,l===null&&(a.shared.lanes=0),Sn|=r,e.lanes=r,e.memoizedState=k}}function tp(e,t){if(typeof e!="function")throw Error(A(191,e));e.call(t)}function ip(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)tp(i[e],t)}var Ba=bi(null),au=bi(0);function df(e,t){e=qi,Ce(au,e),Ce(Ba,t),qi=e|t.baseLanes}function yo(){Ce(au,qi),Ce(Ba,Ba.current)}function cc(){qi=au.current,st(Ba),st(au)}var Vt=bi(null),ti=null;function tn(e){var t=e.alternate;Ce($e,$e.current&1),Ce(Vt,e),ti===null&&(t===null||Ba.current!==null||t.memoizedState!==null)&&(ti=e)}function bo(e){Ce($e,$e.current),Ce(Vt,e),ti===null&&(ti=e)}function np(e){e.tag===22?(Ce($e,$e.current),Ce(Vt,e),ti===null&&(ti=e)):nn(e)}function nn(){Ce($e,$e.current),Ce(Vt,Vt.current)}function Rt(e){st(Vt),ti===e&&(ti=null),st($e)}var $e=bi(0);function lu(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Uo(i)||Ho(i)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ki=0,ne=null,Ae=null,Fe=null,ru=!1,Ma=!1,Gn=!1,uu=0,Hl=0,wa=null,Jy=0;function Xe(){throw Error(A(321))}function dc(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!jt(e[i],t[i]))return!1;return!0}function fc(e,t,i,n,a,l){return Ki=l,ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Q.H=e===null||e.memoizedState===null?Rp:Dc,Gn=!1,l=i(n,a),Gn=!1,Ma&&(l=lp(t,i,n,a)),ap(e),l}function ap(e){Q.H=Kl;var t=Ae!==null&&Ae.next!==null;if(Ki=0,Fe=Ae=ne=null,ru=!1,Hl=0,wa=null,t)throw Error(A(300));e===null||Pe||(e=e.dependencies,e!==null&&iu(e)&&(Pe=!0))}function lp(e,t,i,n){ne=e;var a=0;do{if(Ma&&(wa=null),Hl=0,Ma=!1,25<=a)throw Error(A(301));if(a+=1,Fe=Ae=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}Q.H=Bp,l=t(i,n)}while(Ma);return l}function Fy(){var e=Q.H,t=e.useState()[0];return t=typeof t.then=="function"?Pl(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(ne.flags|=1024),t}function mc(){var e=uu!==0;return uu=0,e}function pc(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function gc(e){if(ru){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ru=!1}Ki=0,Fe=Ae=ne=null,Ma=!1,Hl=uu=0,wa=null}function yt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?ne.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Qe(){if(Ae===null){var e=ne.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Fe===null?ne.memoizedState:Fe.next;if(t!==null)Fe=t,Ae=e;else{if(e===null)throw ne.alternate===null?Error(A(467)):Error(A(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Fe===null?ne.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function wu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pl(e){var t=Hl;return Hl+=1,wa===null&&(wa=[]),e=Im(wa,e,t),t=ne,(Fe===null?t.memoizedState:Fe.next)===null&&(t=t.alternate,Q.H=t===null||t.memoizedState===null?Rp:Dc),e}function Lu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Pl(e);if(e.$$typeof===Ci)return ft(e)}throw Error(A(438,String(e)))}function kc(e){var t=null,i=ne.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var n=ne.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=wu(),ne.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),n=0;n<e;n++)i[n]=Bh;return t.index++,i}function ji(e,t){return typeof t=="function"?t(e):t}function Hr(e){var t=Qe();return hc(t,Ae,e)}function hc(e,t,i){var n=e.queue;if(n===null)throw Error(A(311));n.lastRenderedReducer=i;var a=e.baseQueue,l=n.pending;if(l!==null){if(a!==null){var r=a.next;a.next=l.next,l.next=r}t.baseQueue=a=l,n.pending=null}if(l=e.baseState,a===null)e.memoizedState=l;else{t=a.next;var u=r=null,s=null,o=t,d=!1;do{var k=o.lane&-536870913;if(k!==o.lane?(fe&k)===k:(Ki&k)===k){var p=o.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),k===Ra&&(d=!0);else if((Ki&p)===p){o=o.next,p===Ra&&(d=!0);continue}else k={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},s===null?(u=s=k,r=l):s=s.next=k,ne.lanes|=p,Sn|=p;k=o.action,Gn&&i(l,k),l=o.hasEagerState?o.eagerState:i(l,k)}else p={lane:k,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},s===null?(u=s=p,r=l):s=s.next=p,ne.lanes|=k,Sn|=k;o=o.next}while(o!==null&&o!==t);if(s===null?r=l:s.next=u,!jt(l,e.memoizedState)&&(Pe=!0,d&&(i=Ta,i!==null)))throw i;e.memoizedState=l,e.baseState=r,e.baseQueue=s,n.lastRenderedState=l}return a===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Ms(e){var t=Qe(),i=t.queue;if(i===null)throw Error(A(311));i.lastRenderedReducer=e;var n=i.dispatch,a=i.pending,l=t.memoizedState;if(a!==null){i.pending=null;var r=a=a.next;do l=e(l,r.action),r=r.next;while(r!==a);jt(l,t.memoizedState)||(Pe=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),i.lastRenderedState=l}return[l,n]}function rp(e,t,i){var n=ne,a=Qe(),l=me;if(l){if(i===void 0)throw Error(A(407));i=i()}else i=t();var r=!jt((Ae||a).memoizedState,i);if(r&&(a.memoizedState=i,Pe=!0),a=a.queue,yc(op.bind(null,n,a,e),[e]),a.getSnapshot!==t||r||Fe!==null&&Fe.memoizedState.tag&1){if(n.flags|=2048,Ya(9,{destroy:void 0},sp.bind(null,n,a,i,t),null),Me===null)throw Error(A(349));l||(Ki&127)!==0||up(n,t,i)}return i}function up(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=ne.updateQueue,t===null?(t=wu(),ne.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function sp(e,t,i,n){t.value=i,t.getSnapshot=n,cp(t)&&dp(e)}function op(e,t,i){return i(function(){cp(t)&&dp(e)})}function cp(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!jt(e,i)}catch{return!0}}function dp(e){var t=Jn(e,2);t!==null&&zt(t,e,2)}function vo(e){var t=yt();if(typeof e=="function"){var i=e;if(e=i(),Gn){ln(!0);try{i()}finally{ln(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:e},t}function fp(e,t,i,n){return e.baseState=i,hc(e,Ae,typeof n=="function"?n:ji)}function Wy(e,t,i,n,a){if(Cu(e))throw Error(A(485));if(e=t.action,e!==null){var l={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};Q.T!==null?i(!0):l.isTransition=!1,n(l),i=t.pending,i===null?(l.next=t.pending=l,mp(t,l)):(l.next=i.next,t.pending=i.next=l)}}function mp(e,t){var i=t.action,n=t.payload,a=e.state;if(t.isTransition){var l=Q.T,r={};Q.T=r;try{var u=i(a,n),s=Q.S;s!==null&&s(r,u),ff(e,t,u)}catch(o){xo(e,t,o)}finally{l!==null&&r.types!==null&&(l.types=r.types),Q.T=l}}else try{l=i(a,n),ff(e,t,l)}catch(o){xo(e,t,o)}}function ff(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(n){mf(e,t,n)},function(n){return xo(e,t,n)}):mf(e,t,i)}function mf(e,t,i){t.status="fulfilled",t.value=i,pp(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,mp(e,i)))}function xo(e,t,i){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=i,pp(t),t=t.next;while(t!==n)}e.action=null}function pp(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function gp(e,t){return t}function pf(e,t){if(me){var i=Me.formState;if(i!==null){e:{var n=ne;if(me){if(Ue){t:{for(var a=Ue,l=ei;a.nodeType!==8;){if(!l){a=null;break t}if(a=ii(a.nextSibling),a===null){a=null;break t}}l=a.data,a=l==="F!"||l==="F"?a:null}if(a){Ue=ii(a.nextSibling),n=a.data==="F!";break e}}vn(n)}n=!1}n&&(t=i[0])}}return i=yt(),i.memoizedState=i.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gp,lastRenderedState:t},i.queue=n,i=Lp.bind(null,ne,n),n.dispatch=i,n=vo(!1),l=Sc.bind(null,ne,!1,n.queue),n=yt(),a={state:t,dispatch:null,action:e,pending:null},n.queue=a,i=Wy.bind(null,ne,a,l,i),a.dispatch=i,n.memoizedState=e,[t,i,!1]}function gf(e){var t=Qe();return kp(t,Ae,e)}function kp(e,t,i){if(t=hc(e,t,gp)[0],e=Hr(ji)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Pl(t)}catch(r){throw r===Xa?Mu:r}else n=t;t=Qe();var a=t.queue,l=a.dispatch;return i!==t.memoizedState&&(ne.flags|=2048,Ya(9,{destroy:void 0},Iy.bind(null,a,i),null)),[n,l,e]}function Iy(e,t){e.action=t}function kf(e){var t=Qe(),i=Ae;if(i!==null)return kp(t,i,e);Qe(),t=t.memoizedState,i=Qe();var n=i.queue.dispatch;return i.memoizedState=e,[t,n,!1]}function Ya(e,t,i,n){return e={tag:e,create:i,deps:n,inst:t,next:null},t=ne.updateQueue,t===null&&(t=wu(),ne.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(n=i.next,i.next=e,e.next=n,t.lastEffect=e),e}function hp(){return Qe().memoizedState}function Kr(e,t,i,n){var a=yt();ne.flags|=e,a.memoizedState=Ya(1|t,{destroy:void 0},i,n===void 0?null:n)}function Ou(e,t,i,n){var a=Qe();n=n===void 0?null:n;var l=a.memoizedState.inst;Ae!==null&&n!==null&&dc(n,Ae.memoizedState.deps)?a.memoizedState=Ya(t,l,i,n):(ne.flags|=e,a.memoizedState=Ya(1|t,l,i,n))}function hf(e,t){Kr(8390656,8,e,t)}function yc(e,t){Ou(2048,8,e,t)}function Py(e){ne.flags|=4;var t=ne.updateQueue;if(t===null)t=wu(),ne.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function yp(e){var t=Qe().memoizedState;return Py({ref:t,nextImpl:e}),function(){if((be&2)!==0)throw Error(A(440));return t.impl.apply(void 0,arguments)}}function bp(e,t){return Ou(4,2,e,t)}function vp(e,t){return Ou(4,4,e,t)}function xp(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Sp(e,t,i){i=i!=null?i.concat([e]):null,Ou(4,4,xp.bind(null,t,e),i)}function bc(){}function Dp(e,t){var i=Qe();t=t===void 0?null:t;var n=i.memoizedState;return t!==null&&dc(t,n[1])?n[0]:(i.memoizedState=[e,t],e)}function Ep(e,t){var i=Qe();t=t===void 0?null:t;var n=i.memoizedState;if(t!==null&&dc(t,n[1]))return n[0];if(n=e(),Gn){ln(!0);try{e()}finally{ln(!1)}}return i.memoizedState=[n,t],n}function vc(e,t,i){return i===void 0||(Ki&1073741824)!==0&&(fe&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=fg(),ne.lanes|=e,Sn|=e,i)}function zp(e,t,i,n){return jt(i,t)?i:Ba.current!==null?(e=vc(e,i,n),jt(e,t)||(Pe=!0),e):(Ki&42)===0||(Ki&1073741824)!==0&&(fe&261930)===0?(Pe=!0,e.memoizedState=i):(e=fg(),ne.lanes|=e,Sn|=e,t)}function Ap(e,t,i,n,a){var l=ve.p;ve.p=l!==0&&8>l?l:8;var r=Q.T,u={};Q.T=u,Sc(e,!1,t,i);try{var s=a(),o=Q.S;if(o!==null&&o(u,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=Qy(s,n);Al(e,t,d,Kt(e))}else Al(e,t,n,Kt(e))}catch(k){Al(e,t,{then:function(){},status:"rejected",reason:k},Kt())}finally{ve.p=l,r!==null&&u.types!==null&&(r.types=u.types),Q.T=r}}function e0(){}function So(e,t,i,n){if(e.tag!==5)throw Error(A(476));var a=Tp(e).queue;Ap(e,a,t,Yn,i===null?e0:function(){return Np(e),i(n)})}function Tp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Yn,baseState:Yn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:Yn},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Np(e){var t=Tp(e);t.next===null&&(t=e.alternate.memoizedState),Al(e,t.next.queue,{},Kt())}function xc(){return ft(ql)}function Mp(){return Qe().memoizedState}function wp(){return Qe().memoizedState}function t0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=Kt();e=fn(i);var n=mn(t,e,i);n!==null&&(zt(n,t,i),Dl(n,t,i)),t={cache:rc()},e.payload=t;return}t=t.return}}function i0(e,t,i){var n=Kt();i={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Cu(e)?Op(t,i):(i=ic(e,t,i,n),i!==null&&(zt(i,e,n),Cp(i,t,n)))}function Lp(e,t,i){var n=Kt();Al(e,t,i,n)}function Al(e,t,i,n){var a={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Cu(e))Op(t,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,u=l(r,i);if(a.hasEagerState=!0,a.eagerState=u,jt(u,r))return Nu(e,t,a,0),Me===null&&Tu(),!1}catch{}if(i=ic(e,t,a,n),i!==null)return zt(i,e,n),Cp(i,t,n),!0}return!1}function Sc(e,t,i,n){if(n={lane:2,revertLane:Lc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Cu(e)){if(t)throw Error(A(479))}else t=ic(e,i,n,2),t!==null&&zt(t,e,2)}function Cu(e){var t=e.alternate;return e===ne||t!==null&&t===ne}function Op(e,t){Ma=ru=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function Cp(e,t,i){if((i&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,ym(e,i)}}var Kl={readContext:ft,use:Lu,useCallback:Xe,useContext:Xe,useEffect:Xe,useImperativeHandle:Xe,useLayoutEffect:Xe,useInsertionEffect:Xe,useMemo:Xe,useReducer:Xe,useRef:Xe,useState:Xe,useDebugValue:Xe,useDeferredValue:Xe,useTransition:Xe,useSyncExternalStore:Xe,useId:Xe,useHostTransitionStatus:Xe,useFormState:Xe,useActionState:Xe,useOptimistic:Xe,useMemoCache:Xe,useCacheRefresh:Xe};Kl.useEffectEvent=Xe;var Rp={readContext:ft,use:Lu,useCallback:function(e,t){return yt().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:hf,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,Kr(4194308,4,xp.bind(null,t,e),i)},useLayoutEffect:function(e,t){return Kr(4194308,4,e,t)},useInsertionEffect:function(e,t){Kr(4,2,e,t)},useMemo:function(e,t){var i=yt();t=t===void 0?null:t;var n=e();if(Gn){ln(!0);try{e()}finally{ln(!1)}}return i.memoizedState=[n,t],n},useReducer:function(e,t,i){var n=yt();if(i!==void 0){var a=i(t);if(Gn){ln(!0);try{i(t)}finally{ln(!1)}}}else a=t;return n.memoizedState=n.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},n.queue=e,e=e.dispatch=i0.bind(null,ne,e),[n.memoizedState,e]},useRef:function(e){var t=yt();return e={current:e},t.memoizedState=e},useState:function(e){e=vo(e);var t=e.queue,i=Lp.bind(null,ne,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:bc,useDeferredValue:function(e,t){var i=yt();return vc(i,e,t)},useTransition:function(){var e=vo(!1);return e=Ap.bind(null,ne,e.queue,!0,!1),yt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var n=ne,a=yt();if(me){if(i===void 0)throw Error(A(407));i=i()}else{if(i=t(),Me===null)throw Error(A(349));(fe&127)!==0||up(n,t,i)}a.memoizedState=i;var l={value:i,getSnapshot:t};return a.queue=l,hf(op.bind(null,n,l,e),[e]),n.flags|=2048,Ya(9,{destroy:void 0},sp.bind(null,n,l,i,t),null),i},useId:function(){var e=yt(),t=Me.identifierPrefix;if(me){var i=ki,n=gi;i=(n&~(1<<32-Ht(n)-1)).toString(32)+i,t="_"+t+"R_"+i,i=uu++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=Jy++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:xc,useFormState:pf,useActionState:pf,useOptimistic:function(e){var t=yt();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=Sc.bind(null,ne,!0,i),i.dispatch=t,[e,t]},useMemoCache:kc,useCacheRefresh:function(){return yt().memoizedState=t0.bind(null,ne)},useEffectEvent:function(e){var t=yt(),i={impl:e};return t.memoizedState=i,function(){if((be&2)!==0)throw Error(A(440));return i.impl.apply(void 0,arguments)}}},Dc={readContext:ft,use:Lu,useCallback:Dp,useContext:ft,useEffect:yc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:Ep,useReducer:Hr,useRef:hp,useState:function(){return Hr(ji)},useDebugValue:bc,useDeferredValue:function(e,t){var i=Qe();return zp(i,Ae.memoizedState,e,t)},useTransition:function(){var e=Hr(ji)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Pl(e),t]},useSyncExternalStore:rp,useId:Mp,useHostTransitionStatus:xc,useFormState:gf,useActionState:gf,useOptimistic:function(e,t){var i=Qe();return fp(i,Ae,e,t)},useMemoCache:kc,useCacheRefresh:wp};Dc.useEffectEvent=yp;var Bp={readContext:ft,use:Lu,useCallback:Dp,useContext:ft,useEffect:yc,useImperativeHandle:Sp,useInsertionEffect:bp,useLayoutEffect:vp,useMemo:Ep,useReducer:Ms,useRef:hp,useState:function(){return Ms(ji)},useDebugValue:bc,useDeferredValue:function(e,t){var i=Qe();return Ae===null?vc(i,e,t):zp(i,Ae.memoizedState,e,t)},useTransition:function(){var e=Ms(ji)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Pl(e),t]},useSyncExternalStore:rp,useId:Mp,useHostTransitionStatus:xc,useFormState:kf,useActionState:kf,useOptimistic:function(e,t){var i=Qe();return Ae!==null?fp(i,Ae,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:kc,useCacheRefresh:wp};Bp.useEffectEvent=yp;function ws(e,t,i,n){t=e.memoizedState,i=i(n,t),i=i==null?t:He({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Do={enqueueSetState:function(e,t,i){e=e._reactInternals;var n=Kt(),a=fn(n);a.payload=t,i!=null&&(a.callback=i),t=mn(e,a,n),t!==null&&(zt(t,e,n),Dl(t,e,n))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var n=Kt(),a=fn(n);a.tag=1,a.payload=t,i!=null&&(a.callback=i),t=mn(e,a,n),t!==null&&(zt(t,e,n),Dl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=Kt(),n=fn(i);n.tag=2,t!=null&&(n.callback=t),t=mn(e,n,i),t!==null&&(zt(t,e,i),Dl(t,e,i))}};function yf(e,t,i,n,a,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,r):t.prototype&&t.prototype.isPureReactComponent?!Bl(i,n)||!Bl(a,l):!0}function bf(e,t,i,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,n),t.state!==e&&Do.enqueueReplaceState(t,t.state,null)}function Xn(e,t){var i=t;if("ref"in t){i={};for(var n in t)n!=="ref"&&(i[n]=t[n])}if(e=e.defaultProps){i===t&&(i=He({},i));for(var a in e)i[a]===void 0&&(i[a]=e[a])}return i}function Yp(e){Pr(e)}function _p(e){console.error(e)}function Up(e){Pr(e)}function su(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function vf(e,t,i){try{var n=e.onCaughtError;n(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Eo(e,t,i){return i=fn(i),i.tag=3,i.payload={element:null},i.callback=function(){su(e,t)},i}function Hp(e){return e=fn(e),e.tag=3,e}function Kp(e,t,i,n){var a=i.type.getDerivedStateFromError;if(typeof a=="function"){var l=n.value;e.payload=function(){return a(l)},e.callback=function(){vf(t,i,n)}}var r=i.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){vf(t,i,n),typeof a!="function"&&(pn===null?pn=new Set([this]):pn.add(this));var u=n.stack;this.componentDidCatch(n.value,{componentStack:u!==null?u:""})})}function n0(e,t,i,n,a){if(i.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=i.alternate,t!==null&&Ga(t,i,a,!0),i=Vt.current,i!==null){switch(i.tag){case 31:case 13:return ti===null?mu():i.alternate===null&&Ze===0&&(Ze=3),i.flags&=-257,i.flags|=65536,i.lanes=a,n===nu?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([n]):t.add(n),js(e,n,a)),!1;case 22:return i.flags|=65536,n===nu?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([n]):i.add(n)),js(e,n,a)),!1}throw Error(A(435,i.tag))}return js(e,n,a),mu(),!1}if(me)return t=Vt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,n!==co&&(e=Error(A(422),{cause:n}),_l(Pt(e,i)))):(n!==co&&(t=Error(A(423),{cause:n}),_l(Pt(t,i))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,n=Pt(n,i),a=Eo(e.stateNode,n,a),Ns(e,a),Ze!==4&&(Ze=2)),!1;var l=Error(A(520),{cause:n});if(l=Pt(l,i),Ml===null?Ml=[l]:Ml.push(l),Ze!==4&&(Ze=2),t===null)return!0;n=Pt(n,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=a&-a,i.lanes|=e,e=Eo(i.stateNode,n,e),Ns(i,e),!1;case 1:if(t=i.type,l=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(pn===null||!pn.has(l))))return i.flags|=65536,a&=-a,i.lanes|=a,a=Hp(a),Kp(a,e,i,n),Ns(i,a),!1}i=i.return}while(i!==null);return!1}var Ec=Error(A(461)),Pe=!1;function ot(e,t,i,n){t.child=e===null?ep(t,null,i,n):qn(t,e.child,i,n)}function xf(e,t,i,n,a){i=i.render;var l=t.ref;if("ref"in n){var r={};for(var u in n)u!=="ref"&&(r[u]=n[u])}else r=n;return Vn(t),n=fc(e,t,i,r,l,a),u=mc(),e!==null&&!Pe?(pc(e,t,a),Vi(e,t,a)):(me&&u&&ac(t),t.flags|=1,ot(e,t,n,a),t.child)}function Sf(e,t,i,n,a){if(e===null){var l=i.type;return typeof l=="function"&&!nc(l)&&l.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=l,jp(e,t,l,n,a)):(e=_r(i.type,null,n,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!zc(e,a)){var r=l.memoizedProps;if(i=i.compare,i=i!==null?i:Bl,i(r,n)&&e.ref===t.ref)return Vi(e,t,a)}return t.flags|=1,e=Yi(l,n),e.ref=t.ref,e.return=t,t.child=e}function jp(e,t,i,n,a){if(e!==null){var l=e.memoizedProps;if(Bl(l,n)&&e.ref===t.ref)if(Pe=!1,t.pendingProps=n=l,zc(e,a))(e.flags&131072)!==0&&(Pe=!0);else return t.lanes=e.lanes,Vi(e,t,a)}return zo(e,t,i,n,a)}function Vp(e,t,i,n){var a=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|i:i,e!==null){for(n=t.child=e.child,a=0;n!==null;)a=a|n.lanes|n.childLanes,n=n.sibling;n=a&~l}else n=0,t.child=null;return Df(e,t,l,i,n)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ur(t,l!==null?l.cachePool:null),l!==null?df(t,l):yo(),np(t);else return n=t.lanes=536870912,Df(e,t,l!==null?l.baseLanes|i:i,i,n)}else l!==null?(Ur(t,l.cachePool),df(t,l),nn(t),t.memoizedState=null):(e!==null&&Ur(t,null),yo(),nn(t));return ot(e,t,a,i),t.child}function hl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Df(e,t,i,n,a){var l=uc();return l=l===null?null:{parent:Ie._currentValue,pool:l},t.memoizedState={baseLanes:i,cachePool:l},e!==null&&Ur(t,null),yo(),np(t),e!==null&&Ga(e,t,n,!0),t.childLanes=a,null}function jr(e,t){return t=ou({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ef(e,t,i){return qn(t,e.child,null,i),e=jr(t,t.pendingProps),e.flags|=2,Rt(t),t.memoizedState=null,e}function a0(e,t,i){var n=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(me){if(n.mode==="hidden")return e=jr(t,n),t.lanes=536870912,hl(null,e);if(bo(t),(e=Ue)?(e=Rg(e,ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:bn!==null?{id:gi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},i=$m(e),i.return=t,t.child=i,dt=t,Ue=null)):e=null,e===null)throw vn(t);return t.lanes=536870912,null}return jr(t,n)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(bo(t),a)if(t.flags&256)t.flags&=-257,t=Ef(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(A(558));else if(Pe||Ga(e,t,i,!1),a=(i&e.childLanes)!==0,Pe||a){if(n=Me,n!==null&&(r=bm(n,i),r!==0&&r!==l.retryLane))throw l.retryLane=r,Jn(e,r),zt(n,e,r),Ec;mu(),t=Ef(e,t,i)}else e=l.treeContext,Ue=ii(r.nextSibling),dt=t,me=!0,dn=null,ei=!1,e!==null&&Jm(t,e),t=jr(t,n),t.flags|=4096;return t}return e=Yi(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Vr(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(A(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function zo(e,t,i,n,a){return Vn(t),i=fc(e,t,i,n,void 0,a),n=mc(),e!==null&&!Pe?(pc(e,t,a),Vi(e,t,a)):(me&&n&&ac(t),t.flags|=1,ot(e,t,i,a),t.child)}function zf(e,t,i,n,a,l){return Vn(t),t.updateQueue=null,i=lp(t,n,i,a),ap(e),n=mc(),e!==null&&!Pe?(pc(e,t,l),Vi(e,t,l)):(me&&n&&ac(t),t.flags|=1,ot(e,t,i,l),t.child)}function Af(e,t,i,n,a){if(Vn(t),t.stateNode===null){var l=va,r=i.contextType;typeof r=="object"&&r!==null&&(l=ft(r)),l=new i(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Do,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},oc(t),r=i.contextType,l.context=typeof r=="object"&&r!==null?ft(r):va,l.state=t.memoizedState,r=i.getDerivedStateFromProps,typeof r=="function"&&(ws(t,i,r,n),l.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&Do.enqueueReplaceState(l,l.state,null),zl(t,n,l,a),El(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var u=t.memoizedProps,s=Xn(i,u);l.props=s;var o=l.context,d=i.contextType;r=va,typeof d=="object"&&d!==null&&(r=ft(d));var k=i.getDerivedStateFromProps;d=typeof k=="function"||typeof l.getSnapshotBeforeUpdate=="function",u=t.pendingProps!==u,d||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u||o!==r)&&bf(t,l,n,r),Pi=!1;var p=t.memoizedState;l.state=p,zl(t,n,l,a),El(),o=t.memoizedState,u||p!==o||Pi?(typeof k=="function"&&(ws(t,i,k,n),o=t.memoizedState),(s=Pi||yf(t,i,s,n,p,o,r))?(d||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=o),l.props=n,l.state=o,l.context=r,n=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,ko(e,t),r=t.memoizedProps,d=Xn(i,r),l.props=d,k=t.pendingProps,p=l.context,o=i.contextType,s=va,typeof o=="object"&&o!==null&&(s=ft(o)),u=i.getDerivedStateFromProps,(o=typeof u=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==k||p!==s)&&bf(t,l,n,s),Pi=!1,p=t.memoizedState,l.state=p,zl(t,n,l,a),El();var f=t.memoizedState;r!==k||p!==f||Pi||e!==null&&e.dependencies!==null&&iu(e.dependencies)?(typeof u=="function"&&(ws(t,i,u,n),f=t.memoizedState),(d=Pi||yf(t,i,d,n,p,f,s)||e!==null&&e.dependencies!==null&&iu(e.dependencies))?(o||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,f,s),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,f,s)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=f),l.props=n,l.state=f,l.context=s,n=d):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,Vr(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,i=n&&typeof i.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=qn(t,e.child,null,a),t.child=qn(t,null,i,a)):ot(e,t,i,a),t.memoizedState=l.state,e=t.child):e=Vi(e,t,a),e}function Tf(e,t,i,n){return jn(),t.flags|=256,ot(e,t,i,n),t.child}var Ls={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Os(e){return{baseLanes:e,cachePool:Wm()}}function Cs(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=Yt),e}function qp(e,t,i){var n=t.pendingProps,a=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:($e.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(me){if(a?tn(t):nn(t),(e=Ue)?(e=Rg(e,ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:bn!==null?{id:gi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},i=$m(e),i.return=t,t.child=i,dt=t,Ue=null)):e=null,e===null)throw vn(t);return Ho(e)?t.lanes=32:t.lanes=536870912,null}var u=n.children;return n=n.fallback,a?(nn(t),a=t.mode,u=ou({mode:"hidden",children:u},a),n=_n(n,a,i,null),u.return=t,n.return=t,u.sibling=n,t.child=u,n=t.child,n.memoizedState=Os(i),n.childLanes=Cs(e,r,i),t.memoizedState=Ls,hl(null,n)):(tn(t),Ao(t,u))}var s=e.memoizedState;if(s!==null&&(u=s.dehydrated,u!==null)){if(l)t.flags&256?(tn(t),t.flags&=-257,t=Rs(e,t,i)):t.memoizedState!==null?(nn(t),t.child=e.child,t.flags|=128,t=null):(nn(t),u=n.fallback,a=t.mode,n=ou({mode:"visible",children:n.children},a),u=_n(u,a,i,null),u.flags|=2,n.return=t,u.return=t,n.sibling=u,t.child=n,qn(t,e.child,null,i),n=t.child,n.memoizedState=Os(i),n.childLanes=Cs(e,r,i),t.memoizedState=Ls,t=hl(null,n));else if(tn(t),Ho(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var o=r.dgst;r=o,n=Error(A(419)),n.stack="",n.digest=r,_l({value:n,source:null,stack:null}),t=Rs(e,t,i)}else if(Pe||Ga(e,t,i,!1),r=(i&e.childLanes)!==0,Pe||r){if(r=Me,r!==null&&(n=bm(r,i),n!==0&&n!==s.retryLane))throw s.retryLane=n,Jn(e,n),zt(r,e,n),Ec;Uo(u)||mu(),t=Rs(e,t,i)}else Uo(u)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,Ue=ii(u.nextSibling),dt=t,me=!0,dn=null,ei=!1,e!==null&&Jm(t,e),t=Ao(t,n.children),t.flags|=4096);return t}return a?(nn(t),u=n.fallback,a=t.mode,s=e.child,o=s.sibling,n=Yi(s,{mode:"hidden",children:n.children}),n.subtreeFlags=s.subtreeFlags&65011712,o!==null?u=Yi(o,u):(u=_n(u,a,i,null),u.flags|=2),u.return=t,n.return=t,n.sibling=u,t.child=n,hl(null,n),n=t.child,u=e.child.memoizedState,u===null?u=Os(i):(a=u.cachePool,a!==null?(s=Ie._currentValue,a=a.parent!==s?{parent:s,pool:s}:a):a=Wm(),u={baseLanes:u.baseLanes|i,cachePool:a}),n.memoizedState=u,n.childLanes=Cs(e,r,i),t.memoizedState=Ls,hl(e.child,n)):(tn(t),i=e.child,e=i.sibling,i=Yi(i,{mode:"visible",children:n.children}),i.return=t,i.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=i,t.memoizedState=null,i)}function Ao(e,t){return t=ou({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ou(e,t){return e=Bt(22,e,null,t),e.lanes=0,e}function Rs(e,t,i){return qn(t,e.child,null,i),e=Ao(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Nf(e,t,i){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),mo(e.return,t,i)}function Bs(e,t,i,n,a,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:i,tailMode:a,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=i,r.tailMode=a,r.treeForkCount=l)}function Gp(e,t,i){var n=t.pendingProps,a=n.revealOrder,l=n.tail;n=n.children;var r=$e.current,u=(r&2)!==0;if(u?(r=r&1|2,t.flags|=128):r&=1,Ce($e,r),ot(e,t,n,i),n=me?Yl:0,!u&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Nf(e,i,t);else if(e.tag===19)Nf(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(i=t.child,a=null;i!==null;)e=i.alternate,e!==null&&lu(e)===null&&(a=i),i=i.sibling;i=a,i===null?(a=t.child,t.child=null):(a=i.sibling,i.sibling=null),Bs(t,!1,a,i,l,n);break;case"backwards":case"unstable_legacy-backwards":for(i=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&lu(e)===null){t.child=a;break}e=a.sibling,a.sibling=i,i=a,a=e}Bs(t,!0,i,null,l,n);break;case"together":Bs(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Vi(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),Sn|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(Ga(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(A(153));if(t.child!==null){for(e=t.child,i=Yi(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Yi(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function zc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&iu(e)))}function l0(e,t,i){switch(t.tag){case 3:Jr(t,t.stateNode.containerInfo),en(t,Ie,e.memoizedState.cache),jn();break;case 27:case 5:Ps(t);break;case 4:Jr(t,t.stateNode.containerInfo);break;case 10:en(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,bo(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(tn(t),t.flags|=128,null):(i&t.child.childLanes)!==0?qp(e,t,i):(tn(t),e=Vi(e,t,i),e!==null?e.sibling:null);tn(t);break;case 19:var a=(e.flags&128)!==0;if(n=(i&t.childLanes)!==0,n||(Ga(e,t,i,!1),n=(i&t.childLanes)!==0),a){if(n)return Gp(e,t,i);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ce($e,$e.current),n)break;return null;case 22:return t.lanes=0,Vp(e,t,i,t.pendingProps);case 24:en(t,Ie,e.memoizedState.cache)}return Vi(e,t,i)}function Xp(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)Pe=!0;else{if(!zc(e,i)&&(t.flags&128)===0)return Pe=!1,l0(e,t,i);Pe=(e.flags&131072)!==0}else Pe=!1,me&&(t.flags&1048576)!==0&&Qm(t,Yl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Rn(t.elementType),t.type=e,typeof e=="function")nc(e)?(n=Xn(e,n),t.tag=1,t=Af(null,t,e,n,i)):(t.tag=0,t=zo(null,t,e,n,i));else{if(e!=null){var a=e.$$typeof;if(a===qo){t.tag=11,t=xf(null,t,e,n,i);break e}else if(a===Go){t.tag=14,t=Sf(null,t,e,n,i);break e}}throw t=Ws(e)||e,Error(A(306,t,""))}}return t;case 0:return zo(e,t,t.type,t.pendingProps,i);case 1:return n=t.type,a=Xn(n,t.pendingProps),Af(e,t,n,a,i);case 3:e:{if(Jr(t,t.stateNode.containerInfo),e===null)throw Error(A(387));n=t.pendingProps;var l=t.memoizedState;a=l.element,ko(e,t),zl(t,n,null,i);var r=t.memoizedState;if(n=r.cache,en(t,Ie,n),n!==l.cache&&po(t,[Ie],i,!0),El(),n=r.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=Tf(e,t,n,i);break e}else if(n!==a){a=Pt(Error(A(424)),t),_l(a),t=Tf(e,t,n,i);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ue=ii(e.firstChild),dt=t,me=!0,dn=null,ei=!0,i=ep(t,null,n,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(jn(),n===a){t=Vi(e,t,i);break e}ot(e,t,n,i)}t=t.child}return t;case 26:return Vr(e,t),e===null?(i=Ff(t.type,null,t.pendingProps,null))?t.memoizedState=i:me||(i=t.type,e=t.pendingProps,n=hu(cn.current).createElement(i),n[ct]=t,n[At]=e,mt(n,i,e),ut(n),t.stateNode=n):t.memoizedState=Ff(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ps(t),e===null&&me&&(n=t.stateNode=Bg(t.type,t.pendingProps,cn.current),dt=t,ei=!0,a=Ue,En(t.type)?(Ko=a,Ue=ii(n.firstChild)):Ue=a),ot(e,t,t.pendingProps.children,i),Vr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&me&&((a=n=Ue)&&(n=C0(n,t.type,t.pendingProps,ei),n!==null?(t.stateNode=n,dt=t,Ue=ii(n.firstChild),ei=!1,a=!0):a=!1),a||vn(t)),Ps(t),a=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,n=l.children,Yo(a,l)?n=null:r!==null&&Yo(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=fc(e,t,Fy,null,null,i),ql._currentValue=a),Vr(e,t),ot(e,t,n,i),t.child;case 6:return e===null&&me&&((e=i=Ue)&&(i=R0(i,t.pendingProps,ei),i!==null?(t.stateNode=i,dt=t,Ue=null,e=!0):e=!1),e||vn(t)),null;case 13:return qp(e,t,i);case 4:return Jr(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=qn(t,null,n,i):ot(e,t,n,i),t.child;case 11:return xf(e,t,t.type,t.pendingProps,i);case 7:return ot(e,t,t.pendingProps,i),t.child;case 8:return ot(e,t,t.pendingProps.children,i),t.child;case 12:return ot(e,t,t.pendingProps.children,i),t.child;case 10:return n=t.pendingProps,en(t,t.type,n.value),ot(e,t,n.children,i),t.child;case 9:return a=t.type._context,n=t.pendingProps.children,Vn(t),a=ft(a),n=n(a),t.flags|=1,ot(e,t,n,i),t.child;case 14:return Sf(e,t,t.type,t.pendingProps,i);case 15:return jp(e,t,t.type,t.pendingProps,i);case 19:return Gp(e,t,i);case 31:return a0(e,t,i);case 22:return Vp(e,t,i,t.pendingProps);case 24:return Vn(t),n=ft(Ie),e===null?(a=uc(),a===null&&(a=Me,l=rc(),a.pooledCache=l,l.refCount++,l!==null&&(a.pooledCacheLanes|=i),a=l),t.memoizedState={parent:n,cache:a},oc(t),en(t,Ie,a)):((e.lanes&i)!==0&&(ko(e,t),zl(t,null,null,i),El()),a=e.memoizedState,l=t.memoizedState,a.parent!==n?(a={parent:n,cache:n},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),en(t,Ie,n)):(n=l.cache,en(t,Ie,n),n!==a.cache&&po(t,[Ie],i,!0))),ot(e,t,t.pendingProps.children,i),t.child;case 29:throw t.pendingProps}throw Error(A(156,t.tag))}function Ti(e){e.flags|=4}function Ys(e,t,i,n,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(gg())e.flags|=8192;else throw Hn=nu,sc}else e.flags&=-16777217}function Mf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Ug(t))if(gg())e.flags|=8192;else throw Hn=nu,sc}function Ar(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?km():536870912,e.lanes|=t,_a|=t)}function cl(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var n=null;i!==null;)i.alternate!==null&&(n=i),i=i.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,n=0;if(t)for(var a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags&65011712,n|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)i|=a.lanes|a.childLanes,n|=a.subtreeFlags,n|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=n,e.childLanes=i,t}function r0(e,t,i){var n=t.pendingProps;switch(lc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return _e(t),null;case 3:return i=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),_i(Ie),La(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(sa(t)?Ti(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ts())),_e(t),null;case 26:var a=t.type,l=t.memoizedState;return e===null?(Ti(t),l!==null?(_e(t),Mf(t,l)):(_e(t),Ys(t,a,null,n,i))):l?l!==e.memoizedState?(Ti(t),_e(t),Mf(t,l)):(_e(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Ti(t),_e(t),Ys(t,a,e,n,i)),null;case 27:if(Fr(t),i=cn.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ti(t);else{if(!n){if(t.stateNode===null)throw Error(A(166));return _e(t),null}e=yi.current,sa(t)?af(t,e):(e=Bg(a,n,i),t.stateNode=e,Ti(t))}return _e(t),null;case 5:if(Fr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Ti(t);else{if(!n){if(t.stateNode===null)throw Error(A(166));return _e(t),null}if(l=yi.current,sa(t))af(t,l);else{var r=hu(cn.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?r.createElement(a,{is:n.is}):r.createElement(a)}}l[ct]=t,l[At]=n;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(mt(l,a,n),a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Ti(t)}}return _e(t),Ys(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Ti(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(A(166));if(e=cn.current,sa(t)){if(e=t.stateNode,i=t.memoizedProps,n=null,a=dt,a!==null)switch(a.tag){case 27:case 5:n=a.memoizedProps}e[ct]=t,e=!!(e.nodeValue===i||n!==null&&n.suppressHydrationWarning===!0||Lg(e.nodeValue,i)),e||vn(t,!0)}else e=hu(e).createTextNode(n),e[ct]=t,t.stateNode=e}return _e(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(n=sa(t),i!==null){if(e===null){if(!n)throw Error(A(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(557));e[ct]=t}else jn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),e=!1}else i=Ts(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(Rt(t),t):(Rt(t),null);if((t.flags&128)!==0)throw Error(A(558))}return _e(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=sa(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(A(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(A(317));a[ct]=t}else jn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),a=!1}else a=Ts(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Rt(t),t):(Rt(t),null)}return Rt(t),(t.flags&128)!==0?(t.lanes=i,t):(i=n!==null,e=e!==null&&e.memoizedState!==null,i&&(n=t.child,a=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(a=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==a&&(n.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),Ar(t,t.updateQueue),_e(t),null);case 4:return La(),e===null&&Oc(t.stateNode.containerInfo),_e(t),null;case 10:return _i(t.type),_e(t),null;case 19:if(st($e),n=t.memoizedState,n===null)return _e(t),null;if(a=(t.flags&128)!==0,l=n.rendering,l===null)if(a)cl(n,!1);else{if(Ze!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=lu(e),l!==null){for(t.flags|=128,cl(n,!1),e=l.updateQueue,t.updateQueue=e,Ar(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)Zm(i,e),i=i.sibling;return Ce($e,$e.current&1|2),me&&Li(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&_t()>du&&(t.flags|=128,a=!0,cl(n,!1),t.lanes=4194304)}else{if(!a)if(e=lu(l),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ar(t,e),cl(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!me)return _e(t),null}else 2*_t()-n.renderingStartTime>du&&i!==536870912&&(t.flags|=128,a=!0,cl(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=_t(),e.sibling=null,i=$e.current,Ce($e,a?i&1|2:i&1),me&&Li(t,n.treeForkCount),e):(_e(t),null);case 22:case 23:return Rt(t),cc(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(i&536870912)!==0&&(t.flags&128)===0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),i=t.updateQueue,i!==null&&Ar(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==i&&(t.flags|=2048),e!==null&&st(Un),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),_i(Ie),_e(t),null;case 25:return null;case 30:return null}throw Error(A(156,t.tag))}function u0(e,t){switch(lc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _i(Ie),La(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fr(t),null;case 31:if(t.memoizedState!==null){if(Rt(t),t.alternate===null)throw Error(A(340));jn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Rt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(A(340));jn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return st($e),null;case 4:return La(),null;case 10:return _i(t.type),null;case 22:case 23:return Rt(t),cc(),e!==null&&st(Un),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return _i(Ie),null;case 25:return null;default:return null}}function Zp(e,t){switch(lc(t),t.tag){case 3:_i(Ie),La();break;case 26:case 27:case 5:Fr(t);break;case 4:La();break;case 31:t.memoizedState!==null&&Rt(t);break;case 13:Rt(t);break;case 19:st($e);break;case 10:_i(t.type);break;case 22:case 23:Rt(t),cc(),e!==null&&st(Un);break;case 24:_i(Ie)}}function er(e,t){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var a=n.next;i=a;do{if((i.tag&e)===e){n=void 0;var l=i.create,r=i.inst;n=l(),r.destroy=n}i=i.next}while(i!==a)}}catch(u){Ee(t,t.return,u)}}function xn(e,t,i){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var l=a.next;n=l;do{if((n.tag&e)===e){var r=n.inst,u=r.destroy;if(u!==void 0){r.destroy=void 0,a=t;var s=i,o=u;try{o()}catch(d){Ee(a,s,d)}}}n=n.next}while(n!==l)}}catch(d){Ee(t,t.return,d)}}function $p(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{ip(t,i)}catch(n){Ee(e,e.return,n)}}}function Qp(e,t,i){i.props=Xn(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(n){Ee(e,t,n)}}function Tl(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof i=="function"?e.refCleanup=i(n):i.current=n}}catch(a){Ee(e,t,a)}}function hi(e,t){var i=e.ref,n=e.refCleanup;if(i!==null)if(typeof n=="function")try{n()}catch(a){Ee(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(a){Ee(e,t,a)}else i.current=null}function Jp(e){var t=e.type,i=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break e;case"img":i.src?n.src=i.src:i.srcSet&&(n.srcset=i.srcSet)}}catch(a){Ee(e,e.return,a)}}function _s(e,t,i){try{var n=e.stateNode;T0(n,e.type,i,t),n[At]=t}catch(a){Ee(e,e.return,a)}}function Fp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&En(e.type)||e.tag===4}function Us(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&En(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function To(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(e),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Ri));else if(n!==4&&(n===27&&En(e.type)&&(i=e.stateNode,t=null),e=e.child,e!==null))for(To(e,t,i),e=e.sibling;e!==null;)To(e,t,i),e=e.sibling}function cu(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(n!==4&&(n===27&&En(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(cu(e,t,i),e=e.sibling;e!==null;)cu(e,t,i),e=e.sibling}function Wp(e){var t=e.stateNode,i=e.memoizedProps;try{for(var n=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);mt(t,n,i),t[ct]=e,t[At]=i}catch(l){Ee(e,e.return,l)}}var Oi=!1,We=!1,Hs=!1,wf=typeof WeakSet=="function"?WeakSet:Set,rt=null;function s0(e,t){if(e=e.containerInfo,Ro=xu,e=Um(e),ec(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var a=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{i.nodeType,l.nodeType}catch{i=null;break e}var r=0,u=-1,s=-1,o=0,d=0,k=e,p=null;t:for(;;){for(var f;k!==i||a!==0&&k.nodeType!==3||(u=r+a),k!==l||n!==0&&k.nodeType!==3||(s=r+n),k.nodeType===3&&(r+=k.nodeValue.length),(f=k.firstChild)!==null;)p=k,k=f;for(;;){if(k===e)break t;if(p===i&&++o===a&&(u=r),p===l&&++d===n&&(s=r),(f=k.nextSibling)!==null)break;k=p,p=k.parentNode}k=f}i=u===-1||s===-1?null:{start:u,end:s}}else i=null}i=i||{start:0,end:0}}else i=null;for(Bo={focusedElem:e,selectionRange:i},xu=!1,rt=t;rt!==null;)if(t=rt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,rt=e;else for(;rt!==null;){switch(t=rt,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)a=e[i],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,i=t,a=l.memoizedProps,l=l.memoizedState,n=i.stateNode;try{var b=Xn(i.type,a);e=n.getSnapshotBeforeUpdate(b,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(w){Ee(i,i.return,w)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,i=e.nodeType,i===9)_o(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":_o(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(A(163))}if(e=t.sibling,e!==null){e.return=t.return,rt=e;break}rt=t.return}}function Ip(e,t,i){var n=i.flags;switch(i.tag){case 0:case 11:case 15:Mi(e,i),n&4&&er(5,i);break;case 1:if(Mi(e,i),n&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(r){Ee(i,i.return,r)}else{var a=Xn(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ee(i,i.return,r)}}n&64&&$p(i),n&512&&Tl(i,i.return);break;case 3:if(Mi(e,i),n&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{ip(e,t)}catch(r){Ee(i,i.return,r)}}break;case 27:t===null&&n&4&&Wp(i);case 26:case 5:Mi(e,i),t===null&&n&4&&Jp(i),n&512&&Tl(i,i.return);break;case 12:Mi(e,i);break;case 31:Mi(e,i),n&4&&tg(e,i);break;case 13:Mi(e,i),n&4&&ig(e,i),n&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=h0.bind(null,i),B0(e,i))));break;case 22:if(n=i.memoizedState!==null||Oi,!n){t=t!==null&&t.memoizedState!==null||We,a=Oi;var l=We;Oi=n,(We=t)&&!l?wi(e,i,(i.subtreeFlags&8772)!==0):Mi(e,i),Oi=a,We=l}break;case 30:break;default:Mi(e,i)}}function Pp(e){var t=e.alternate;t!==null&&(e.alternate=null,Pp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Qo(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,Dt=!1;function Ni(e,t,i){for(i=i.child;i!==null;)eg(e,t,i),i=i.sibling}function eg(e,t,i){if(Ut&&typeof Ut.onCommitFiberUnmount=="function")try{Ut.onCommitFiberUnmount($l,i)}catch{}switch(i.tag){case 26:We||hi(i,t),Ni(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:We||hi(i,t);var n=qe,a=Dt;En(i.type)&&(qe=i.stateNode,Dt=!1),Ni(e,t,i),Ll(i.stateNode),qe=n,Dt=a;break;case 5:We||hi(i,t);case 6:if(n=qe,a=Dt,qe=null,Ni(e,t,i),qe=n,Dt=a,qe!==null)if(Dt)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(i.stateNode)}catch(l){Ee(i,t,l)}else try{qe.removeChild(i.stateNode)}catch(l){Ee(i,t,l)}break;case 18:qe!==null&&(Dt?(e=qe,Xf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),ja(e)):Xf(qe,i.stateNode));break;case 4:n=qe,a=Dt,qe=i.stateNode.containerInfo,Dt=!0,Ni(e,t,i),qe=n,Dt=a;break;case 0:case 11:case 14:case 15:xn(2,i,t),We||xn(4,i,t),Ni(e,t,i);break;case 1:We||(hi(i,t),n=i.stateNode,typeof n.componentWillUnmount=="function"&&Qp(i,t,n)),Ni(e,t,i);break;case 21:Ni(e,t,i);break;case 22:We=(n=We)||i.memoizedState!==null,Ni(e,t,i),We=n;break;default:Ni(e,t,i)}}function tg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ja(e)}catch(i){Ee(t,t.return,i)}}}function ig(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ja(e)}catch(i){Ee(t,t.return,i)}}function o0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new wf),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new wf),t;default:throw Error(A(435,e.tag))}}function Tr(e,t){var i=o0(e);t.forEach(function(n){if(!i.has(n)){i.add(n);var a=y0.bind(null,e,n);n.then(a,a)}})}function xt(e,t){var i=t.deletions;if(i!==null)for(var n=0;n<i.length;n++){var a=i[n],l=e,r=t,u=r;e:for(;u!==null;){switch(u.tag){case 27:if(En(u.type)){qe=u.stateNode,Dt=!1;break e}break;case 5:qe=u.stateNode,Dt=!1;break e;case 3:case 4:qe=u.stateNode.containerInfo,Dt=!0;break e}u=u.return}if(qe===null)throw Error(A(160));eg(l,r,a),qe=null,Dt=!1,l=a.alternate,l!==null&&(l.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ng(t,e),t=t.sibling}var si=null;function ng(e,t){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:xt(t,e),St(e),n&4&&(xn(3,e,e.return),er(3,e),xn(5,e,e.return));break;case 1:xt(t,e),St(e),n&512&&(We||i===null||hi(i,i.return)),n&64&&Oi&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:var a=si;if(xt(t,e),St(e),n&512&&(We||i===null||hi(i,i.return)),n&4){var l=i!==null?i.memoizedState:null;if(n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null){e:{n=e.type,i=e.memoizedProps,a=a.ownerDocument||a;t:switch(n){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Fl]||l[ct]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(n),a.head.insertBefore(l,a.querySelector("head > title"))),mt(l,n,i),l[ct]=e,ut(l),n=l;break e;case"link":var r=If("link","href",a).get(n+(i.href||""));if(r){for(var u=0;u<r.length;u++)if(l=r[u],l.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&l.getAttribute("rel")===(i.rel==null?null:i.rel)&&l.getAttribute("title")===(i.title==null?null:i.title)&&l.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){r.splice(u,1);break t}}l=a.createElement(n),mt(l,n,i),a.head.appendChild(l);break;case"meta":if(r=If("meta","content",a).get(n+(i.content||""))){for(u=0;u<r.length;u++)if(l=r[u],l.getAttribute("content")===(i.content==null?null:""+i.content)&&l.getAttribute("name")===(i.name==null?null:i.name)&&l.getAttribute("property")===(i.property==null?null:i.property)&&l.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&l.getAttribute("charset")===(i.charSet==null?null:i.charSet)){r.splice(u,1);break t}}l=a.createElement(n),mt(l,n,i),a.head.appendChild(l);break;default:throw Error(A(468,n))}l[ct]=e,ut(l),n=l}e.stateNode=n}else Pf(a,e.type,e.stateNode);else e.stateNode=Wf(a,n,e.memoizedProps);else l!==n?(l===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):l.count--,n===null?Pf(a,e.type,e.stateNode):Wf(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&_s(e,e.memoizedProps,i.memoizedProps)}break;case 27:xt(t,e),St(e),n&512&&(We||i===null||hi(i,i.return)),i!==null&&n&4&&_s(e,e.memoizedProps,i.memoizedProps);break;case 5:if(xt(t,e),St(e),n&512&&(We||i===null||hi(i,i.return)),e.flags&32){a=e.stateNode;try{Ca(a,"")}catch(b){Ee(e,e.return,b)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,_s(e,a,i!==null?i.memoizedProps:a)),n&1024&&(Hs=!0);break;case 6:if(xt(t,e),St(e),n&4){if(e.stateNode===null)throw Error(A(162));n=e.memoizedProps,i=e.stateNode;try{i.nodeValue=n}catch(b){Ee(e,e.return,b)}}break;case 3:if(Xr=null,a=si,si=yu(t.containerInfo),xt(t,e),si=a,St(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{ja(t.containerInfo)}catch(b){Ee(e,e.return,b)}Hs&&(Hs=!1,ag(e));break;case 4:n=si,si=yu(e.stateNode.containerInfo),xt(t,e),St(e),si=n;break;case 12:xt(t,e),St(e);break;case 31:xt(t,e),St(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Tr(e,n)));break;case 13:xt(t,e),St(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Ru=_t()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Tr(e,n)));break;case 22:a=e.memoizedState!==null;var s=i!==null&&i.memoizedState!==null,o=Oi,d=We;if(Oi=o||a,We=d||s,xt(t,e),We=d,Oi=o,St(e),n&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(i===null||s||Oi||We||Bn(e)),i=null,t=e;;){if(t.tag===5||t.tag===26){if(i===null){s=i=t;try{if(l=s.stateNode,a)r=l.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{u=s.stateNode;var k=s.memoizedProps.style,p=k!=null&&k.hasOwnProperty("display")?k.display:null;u.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(b){Ee(s,s.return,b)}}}else if(t.tag===6){if(i===null){s=t;try{s.stateNode.nodeValue=a?"":s.memoizedProps}catch(b){Ee(s,s.return,b)}}}else if(t.tag===18){if(i===null){s=t;try{var f=s.stateNode;a?Zf(f,!0):Zf(s.stateNode,!1)}catch(b){Ee(s,s.return,b)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;i===t&&(i=null),t=t.return}i===t&&(i=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,Tr(e,i))));break;case 19:xt(t,e),St(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Tr(e,n)));break;case 30:break;case 21:break;default:xt(t,e),St(e)}}function St(e){var t=e.flags;if(t&2){try{for(var i,n=e.return;n!==null;){if(Fp(n)){i=n;break}n=n.return}if(i==null)throw Error(A(160));switch(i.tag){case 27:var a=i.stateNode,l=Us(e);cu(e,l,a);break;case 5:var r=i.stateNode;i.flags&32&&(Ca(r,""),i.flags&=-33);var u=Us(e);cu(e,u,r);break;case 3:case 4:var s=i.stateNode.containerInfo,o=Us(e);To(e,o,s);break;default:throw Error(A(161))}}catch(d){Ee(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ag(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ag(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Mi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ip(e,t.alternate,t),t=t.sibling}function Bn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:xn(4,t,t.return),Bn(t);break;case 1:hi(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&Qp(t,t.return,i),Bn(t);break;case 27:Ll(t.stateNode);case 26:case 5:hi(t,t.return),Bn(t);break;case 22:t.memoizedState===null&&Bn(t);break;case 30:Bn(t);break;default:Bn(t)}e=e.sibling}}function wi(e,t,i){for(i=i&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,a=e,l=t,r=l.flags;switch(l.tag){case 0:case 11:case 15:wi(a,l,i),er(4,l);break;case 1:if(wi(a,l,i),n=l,a=n.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(o){Ee(n,n.return,o)}if(n=l,a=n.updateQueue,a!==null){var u=n.stateNode;try{var s=a.shared.hiddenCallbacks;if(s!==null)for(a.shared.hiddenCallbacks=null,a=0;a<s.length;a++)tp(s[a],u)}catch(o){Ee(n,n.return,o)}}i&&r&64&&$p(l),Tl(l,l.return);break;case 27:Wp(l);case 26:case 5:wi(a,l,i),i&&n===null&&r&4&&Jp(l),Tl(l,l.return);break;case 12:wi(a,l,i);break;case 31:wi(a,l,i),i&&r&4&&tg(a,l);break;case 13:wi(a,l,i),i&&r&4&&ig(a,l);break;case 22:l.memoizedState===null&&wi(a,l,i),Tl(l,l.return);break;case 30:break;default:wi(a,l,i)}t=t.sibling}}function Ac(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&Il(i))}function Tc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Il(e))}function ui(e,t,i,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lg(e,t,i,n),t=t.sibling}function lg(e,t,i,n){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ui(e,t,i,n),a&2048&&er(9,t);break;case 1:ui(e,t,i,n);break;case 3:ui(e,t,i,n),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Il(e)));break;case 12:if(a&2048){ui(e,t,i,n),e=t.stateNode;try{var l=t.memoizedProps,r=l.id,u=l.onPostCommit;typeof u=="function"&&u(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){Ee(t,t.return,s)}}else ui(e,t,i,n);break;case 31:ui(e,t,i,n);break;case 13:ui(e,t,i,n);break;case 23:break;case 22:l=t.stateNode,r=t.alternate,t.memoizedState!==null?l._visibility&2?ui(e,t,i,n):Nl(e,t):l._visibility&2?ui(e,t,i,n):(l._visibility|=2,ca(e,t,i,n,(t.subtreeFlags&10256)!==0||!1)),a&2048&&Ac(r,t);break;case 24:ui(e,t,i,n),a&2048&&Tc(t.alternate,t);break;default:ui(e,t,i,n)}}function ca(e,t,i,n,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,u=i,s=n,o=r.flags;switch(r.tag){case 0:case 11:case 15:ca(l,r,u,s,a),er(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?ca(l,r,u,s,a):Nl(l,r):(d._visibility|=2,ca(l,r,u,s,a)),a&&o&2048&&Ac(r.alternate,r);break;case 24:ca(l,r,u,s,a),a&&o&2048&&Tc(r.alternate,r);break;default:ca(l,r,u,s,a)}t=t.sibling}}function Nl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,n=t,a=n.flags;switch(n.tag){case 22:Nl(i,n),a&2048&&Ac(n.alternate,n);break;case 24:Nl(i,n),a&2048&&Tc(n.alternate,n);break;default:Nl(i,n)}t=t.sibling}}var yl=8192;function oa(e,t,i){if(e.subtreeFlags&yl)for(e=e.child;e!==null;)rg(e,t,i),e=e.sibling}function rg(e,t,i){switch(e.tag){case 26:oa(e,t,i),e.flags&yl&&e.memoizedState!==null&&$0(i,si,e.memoizedState,e.memoizedProps);break;case 5:oa(e,t,i);break;case 3:case 4:var n=si;si=yu(e.stateNode.containerInfo),oa(e,t,i),si=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=yl,yl=16777216,oa(e,t,i),yl=n):oa(e,t,i));break;default:oa(e,t,i)}}function ug(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function dl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];rt=n,og(n,e)}ug(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)sg(e),e=e.sibling}function sg(e){switch(e.tag){case 0:case 11:case 15:dl(e),e.flags&2048&&xn(9,e,e.return);break;case 3:dl(e);break;case 12:dl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,qr(e)):dl(e);break;default:dl(e)}}function qr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];rt=n,og(n,e)}ug(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:xn(8,t,t.return),qr(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,qr(t));break;default:qr(t)}e=e.sibling}}function og(e,t){for(;rt!==null;){var i=rt;switch(i.tag){case 0:case 11:case 15:xn(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var n=i.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Il(i.memoizedState.cache)}if(n=i.child,n!==null)n.return=i,rt=n;else e:for(i=e;rt!==null;){n=rt;var a=n.sibling,l=n.return;if(Pp(n),n===i){rt=null;break e}if(a!==null){a.return=l,rt=a;break e}rt=l}}}var c0={getCacheForType:function(e){var t=ft(Ie),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return ft(Ie).controller.signal}},d0=typeof WeakMap=="function"?WeakMap:Map,be=0,Me=null,oe=null,fe=0,De=0,Ct=null,un=!1,Za=!1,Nc=!1,qi=0,Ze=0,Sn=0,Kn=0,Mc=0,Yt=0,_a=0,Ml=null,Et=null,No=!1,Ru=0,cg=0,du=1/0,fu=null,pn=null,tt=0,gn=null,Ua=null,Ui=0,Mo=0,wo=null,dg=null,wl=0,Lo=null;function Kt(){return(be&2)!==0&&fe!==0?fe&-fe:Q.T!==null?Lc():vm()}function fg(){if(Yt===0)if((fe&536870912)===0||me){var e=hr;hr<<=1,(hr&3932160)===0&&(hr=262144),Yt=e}else Yt=536870912;return e=Vt.current,e!==null&&(e.flags|=32),Yt}function zt(e,t,i){(e===Me&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(Ha(e,0),sn(e,fe,Yt,!1)),Jl(e,i),((be&2)===0||e!==Me)&&(e===Me&&((be&2)===0&&(Kn|=i),Ze===4&&sn(e,fe,Yt,!1)),vi(e))}function mg(e,t,i){if((be&6)!==0)throw Error(A(327));var n=!i&&(t&127)===0&&(t&e.expiredLanes)===0||Ql(e,t),a=n?p0(e,t):Ks(e,t,!0),l=n;do{if(a===0){Za&&!n&&sn(e,t,0,!1);break}else{if(i=e.current.alternate,l&&!f0(i)){a=Ks(e,t,!1),l=!1;continue}if(a===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var u=e;a=Ml;var s=u.current.memoizedState.isDehydrated;if(s&&(Ha(u,r).flags|=256),r=Ks(u,r,!1),r!==2){if(Nc&&!s){u.errorRecoveryDisabledLanes|=l,Kn|=l,a=4;break e}l=Et,Et=a,l!==null&&(Et===null?Et=l:Et.push.apply(Et,l))}a=r}if(l=!1,a!==2)continue}}if(a===1){Ha(e,0),sn(e,t,0,!0);break}e:{switch(n=e,l=a,l){case 0:case 1:throw Error(A(345));case 4:if((t&4194048)!==t)break;case 6:sn(n,t,Yt,!un);break e;case 2:Et=null;break;case 3:case 5:break;default:throw Error(A(329))}if((t&62914560)===t&&(a=Ru+300-_t(),10<a)){if(sn(n,t,Yt,!un),Du(n,0,!0)!==0)break e;Ui=t,n.timeoutHandle=Cg(Lf.bind(null,n,i,Et,fu,No,t,Yt,Kn,_a,un,l,"Throttled",-0,0),a);break e}Lf(n,i,Et,fu,No,t,Yt,Kn,_a,un,l,null,-0,0)}}break}while(!0);vi(e)}function Lf(e,t,i,n,a,l,r,u,s,o,d,k,p,f){if(e.timeoutHandle=-1,k=t.subtreeFlags,k&8192||(k&16785408)===16785408){k={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ri},rg(t,l,k);var b=(l&62914560)===l?Ru-_t():(l&4194048)===l?cg-_t():0;if(b=Q0(k,b),b!==null){Ui=l,e.cancelPendingCommit=b(Cf.bind(null,e,t,l,i,n,a,r,u,s,d,k,null,p,f)),sn(e,l,r,!o);return}}Cf(e,t,l,i,n,a,r,u,s)}function f0(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var n=0;n<i.length;n++){var a=i[n],l=a.getSnapshot;a=a.value;try{if(!jt(l(),a))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function sn(e,t,i,n){t&=~Mc,t&=~Kn,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var a=t;0<a;){var l=31-Ht(a),r=1<<l;n[l]=-1,a&=~r}i!==0&&hm(e,i,t)}function Bu(){return(be&6)===0?(tr(0,!1),!1):!0}function wc(){if(oe!==null){if(De===0)var e=oe.return;else e=oe,Bi=Fn=null,gc(e),Na=null,Ul=0,e=oe;for(;e!==null;)Zp(e.alternate,e),e=e.return;oe=null}}function Ha(e,t){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,w0(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Ui=0,wc(),Me=e,oe=i=Yi(e.current,null),fe=t,De=0,Ct=null,un=!1,Za=Ql(e,t),Nc=!1,_a=Yt=Mc=Kn=Sn=Ze=0,Et=Ml=null,No=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Ht(n),l=1<<a;t|=e[a],n&=~l}return qi=t,Tu(),i}function pg(e,t){ne=null,Q.H=Kl,t===Xa||t===Mu?(t=of(),De=3):t===sc?(t=of(),De=4):De=t===Ec?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ct=t,oe===null&&(Ze=1,su(e,Pt(t,e.current)))}function gg(){var e=Vt.current;return e===null?!0:(fe&4194048)===fe?ti===null:(fe&62914560)===fe||(fe&536870912)!==0?e===ti:!1}function kg(){var e=Q.H;return Q.H=Kl,e===null?Kl:e}function hg(){var e=Q.A;return Q.A=c0,e}function mu(){Ze=4,un||(fe&4194048)!==fe&&Vt.current!==null||(Za=!0),(Sn&134217727)===0&&(Kn&134217727)===0||Me===null||sn(Me,fe,Yt,!1)}function Ks(e,t,i){var n=be;be|=2;var a=kg(),l=hg();(Me!==e||fe!==t)&&(fu=null,Ha(e,t)),t=!1;var r=Ze;e:do try{if(De!==0&&oe!==null){var u=oe,s=Ct;switch(De){case 8:wc(),r=6;break e;case 3:case 2:case 9:case 6:Vt.current===null&&(t=!0);var o=De;if(De=0,Ct=null,Da(e,u,s,o),i&&Za){r=0;break e}break;default:o=De,De=0,Ct=null,Da(e,u,s,o)}}m0(),r=Ze;break}catch(d){pg(e,d)}while(!0);return t&&e.shellSuspendCounter++,Bi=Fn=null,be=n,Q.H=a,Q.A=l,oe===null&&(Me=null,fe=0,Tu()),r}function m0(){for(;oe!==null;)yg(oe)}function p0(e,t){var i=be;be|=2;var n=kg(),a=hg();Me!==e||fe!==t?(fu=null,du=_t()+500,Ha(e,t)):Za=Ql(e,t);e:do try{if(De!==0&&oe!==null){t=oe;var l=Ct;t:switch(De){case 1:De=0,Ct=null,Da(e,t,l,1);break;case 2:case 9:if(sf(l)){De=0,Ct=null,Of(t);break}t=function(){De!==2&&De!==9||Me!==e||(De=7),vi(e)},l.then(t,t);break e;case 3:De=7;break e;case 4:De=5;break e;case 7:sf(l)?(De=0,Ct=null,Of(t)):(De=0,Ct=null,Da(e,t,l,7));break;case 5:var r=null;switch(oe.tag){case 26:r=oe.memoizedState;case 5:case 27:var u=oe;if(r?Ug(r):u.stateNode.complete){De=0,Ct=null;var s=u.sibling;if(s!==null)oe=s;else{var o=u.return;o!==null?(oe=o,Yu(o)):oe=null}break t}}De=0,Ct=null,Da(e,t,l,5);break;case 6:De=0,Ct=null,Da(e,t,l,6);break;case 8:wc(),Ze=6;break e;default:throw Error(A(462))}}g0();break}catch(d){pg(e,d)}while(!0);return Bi=Fn=null,Q.H=n,Q.A=a,be=i,oe!==null?0:(Me=null,fe=0,Tu(),Ze)}function g0(){for(;oe!==null&&!Uh();)yg(oe)}function yg(e){var t=Xp(e.alternate,e,qi);e.memoizedProps=e.pendingProps,t===null?Yu(e):oe=t}function Of(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=zf(i,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=zf(i,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:gc(t);default:Zp(i,t),t=oe=Zm(t,qi),t=Xp(i,t,qi)}e.memoizedProps=e.pendingProps,t===null?Yu(e):oe=t}function Da(e,t,i,n){Bi=Fn=null,gc(t),Na=null,Ul=0;var a=t.return;try{if(n0(e,a,t,i,fe)){Ze=1,su(e,Pt(i,e.current)),oe=null;return}}catch(l){if(a!==null)throw oe=a,l;Ze=1,su(e,Pt(i,e.current)),oe=null;return}t.flags&32768?(me||n===1?e=!0:Za||(fe&536870912)!==0?e=!1:(un=e=!0,(n===2||n===9||n===3||n===6)&&(n=Vt.current,n!==null&&n.tag===13&&(n.flags|=16384))),bg(t,e)):Yu(t)}function Yu(e){var t=e;do{if((t.flags&32768)!==0){bg(t,un);return}e=t.return;var i=r0(t.alternate,t,qi);if(i!==null){oe=i;return}if(t=t.sibling,t!==null){oe=t;return}oe=t=e}while(t!==null);Ze===0&&(Ze=5)}function bg(e,t){do{var i=u0(e.alternate,e);if(i!==null){i.flags&=32767,oe=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){oe=e;return}oe=e=i}while(e!==null);Ze=6,oe=null}function Cf(e,t,i,n,a,l,r,u,s){e.cancelPendingCommit=null;do _u();while(tt!==0);if((be&6)!==0)throw Error(A(327));if(t!==null){if(t===e.current)throw Error(A(177));if(l=t.lanes|t.childLanes,l|=tc,Qh(e,i,l,r,u,s),e===Me&&(oe=Me=null,fe=0),Ua=t,gn=e,Ui=i,Mo=l,wo=a,dg=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,b0(Wr,function(){return Eg(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=Q.T,Q.T=null,a=ve.p,ve.p=2,r=be,be|=4;try{s0(e,t,i)}finally{be=r,ve.p=a,Q.T=n}}tt=1,vg(),xg(),Sg()}}function vg(){if(tt===1){tt=0;var e=gn,t=Ua,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Q.T,Q.T=null;var n=ve.p;ve.p=2;var a=be;be|=4;try{ng(t,e);var l=Bo,r=Um(e.containerInfo),u=l.focusedElem,s=l.selectionRange;if(r!==u&&u&&u.ownerDocument&&_m(u.ownerDocument.documentElement,u)){if(s!==null&&ec(u)){var o=s.start,d=s.end;if(d===void 0&&(d=o),"selectionStart"in u)u.selectionStart=o,u.selectionEnd=Math.min(d,u.value.length);else{var k=u.ownerDocument||document,p=k&&k.defaultView||window;if(p.getSelection){var f=p.getSelection(),b=u.textContent.length,w=Math.min(s.start,b),L=s.end===void 0?w:Math.min(s.end,b);!f.extend&&w>L&&(r=L,L=w,w=r);var m=ef(u,w),c=ef(u,L);if(m&&c&&(f.rangeCount!==1||f.anchorNode!==m.node||f.anchorOffset!==m.offset||f.focusNode!==c.node||f.focusOffset!==c.offset)){var h=k.createRange();h.setStart(m.node,m.offset),f.removeAllRanges(),w>L?(f.addRange(h),f.extend(c.node,c.offset)):(h.setEnd(c.node,c.offset),f.addRange(h))}}}}for(k=[],f=u;f=f.parentNode;)f.nodeType===1&&k.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<k.length;u++){var y=k[u];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}xu=!!Ro,Bo=Ro=null}finally{be=a,ve.p=n,Q.T=i}}e.current=t,tt=2}}function xg(){if(tt===2){tt=0;var e=gn,t=Ua,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=Q.T,Q.T=null;var n=ve.p;ve.p=2;var a=be;be|=4;try{Ip(e,t.alternate,t)}finally{be=a,ve.p=n,Q.T=i}}tt=3}}function Sg(){if(tt===4||tt===3){tt=0,Hh();var e=gn,t=Ua,i=Ui,n=dg;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?tt=5:(tt=0,Ua=gn=null,Dg(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(pn=null),$o(i),t=t.stateNode,Ut&&typeof Ut.onCommitFiberRoot=="function")try{Ut.onCommitFiberRoot($l,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=Q.T,a=ve.p,ve.p=2,Q.T=null;try{for(var l=e.onRecoverableError,r=0;r<n.length;r++){var u=n[r];l(u.value,{componentStack:u.stack})}}finally{Q.T=t,ve.p=a}}(Ui&3)!==0&&_u(),vi(e),a=e.pendingLanes,(i&261930)!==0&&(a&42)!==0?e===Lo?wl++:(wl=0,Lo=e):wl=0,tr(0,!1)}}function Dg(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Il(t)))}function _u(){return vg(),xg(),Sg(),Eg()}function Eg(){if(tt!==5)return!1;var e=gn,t=Mo;Mo=0;var i=$o(Ui),n=Q.T,a=ve.p;try{ve.p=32>i?32:i,Q.T=null,i=wo,wo=null;var l=gn,r=Ui;if(tt=0,Ua=gn=null,Ui=0,(be&6)!==0)throw Error(A(331));var u=be;if(be|=4,sg(l.current),lg(l,l.current,r,i),be=u,tr(0,!1),Ut&&typeof Ut.onPostCommitFiberRoot=="function")try{Ut.onPostCommitFiberRoot($l,l)}catch{}return!0}finally{ve.p=a,Q.T=n,Dg(e,t)}}function Rf(e,t,i){t=Pt(i,t),t=Eo(e.stateNode,t,2),e=mn(e,t,2),e!==null&&(Jl(e,2),vi(e))}function Ee(e,t,i){if(e.tag===3)Rf(e,e,i);else for(;t!==null;){if(t.tag===3){Rf(t,e,i);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(pn===null||!pn.has(n))){e=Pt(i,e),i=Hp(2),n=mn(t,i,2),n!==null&&(Kp(i,n,t,e),Jl(n,2),vi(n));break}}t=t.return}}function js(e,t,i){var n=e.pingCache;if(n===null){n=e.pingCache=new d0;var a=new Set;n.set(t,a)}else a=n.get(t),a===void 0&&(a=new Set,n.set(t,a));a.has(i)||(Nc=!0,a.add(i),e=k0.bind(null,e,t,i),t.then(e,e))}function k0(e,t,i){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Me===e&&(fe&i)===i&&(Ze===4||Ze===3&&(fe&62914560)===fe&&300>_t()-Ru?(be&2)===0&&Ha(e,0):Mc|=i,_a===fe&&(_a=0)),vi(e)}function zg(e,t){t===0&&(t=km()),e=Jn(e,t),e!==null&&(Jl(e,t),vi(e))}function h0(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),zg(e,i)}function y0(e,t){var i=0;switch(e.tag){case 31:case 13:var n=e.stateNode,a=e.memoizedState;a!==null&&(i=a.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(A(314))}n!==null&&n.delete(t),zg(e,i)}function b0(e,t){return Xo(e,t)}var pu=null,da=null,Oo=!1,gu=!1,Vs=!1,on=0;function vi(e){e!==da&&e.next===null&&(da===null?pu=da=e:da=da.next=e),gu=!0,Oo||(Oo=!0,x0())}function tr(e,t){if(!Vs&&gu){Vs=!0;do for(var i=!1,n=pu;n!==null;){if(!t)if(e!==0){var a=n.pendingLanes;if(a===0)var l=0;else{var r=n.suspendedLanes,u=n.pingedLanes;l=(1<<31-Ht(42|e)+1)-1,l&=a&~(r&~u),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(i=!0,Bf(n,l))}else l=fe,l=Du(n,n===Me?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||Ql(n,l)||(i=!0,Bf(n,l));n=n.next}while(i);Vs=!1}}function v0(){Ag()}function Ag(){gu=Oo=!1;var e=0;on!==0&&M0()&&(e=on);for(var t=_t(),i=null,n=pu;n!==null;){var a=n.next,l=Tg(n,t);l===0?(n.next=null,i===null?pu=a:i.next=a,a===null&&(da=i)):(i=n,(e!==0||(l&3)!==0)&&(gu=!0)),n=a}tt!==0&&tt!==5||tr(e,!1),on!==0&&(on=0)}function Tg(e,t){for(var i=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Ht(l),u=1<<r,s=a[r];s===-1?((u&i)===0||(u&n)!==0)&&(a[r]=$h(u,t)):s<=t&&(e.expiredLanes|=u),l&=~u}if(t=Me,i=fe,i=Du(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,i===0||e===t&&(De===2||De===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&hs(n),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||Ql(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(n!==null&&hs(n),$o(i)){case 2:case 8:i=pm;break;case 32:i=Wr;break;case 268435456:i=gm;break;default:i=Wr}return n=Ng.bind(null,e),i=Xo(i,n),e.callbackPriority=t,e.callbackNode=i,t}return n!==null&&n!==null&&hs(n),e.callbackPriority=2,e.callbackNode=null,2}function Ng(e,t){if(tt!==0&&tt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(_u()&&e.callbackNode!==i)return null;var n=fe;return n=Du(e,e===Me?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(mg(e,n,t),Tg(e,_t()),e.callbackNode!=null&&e.callbackNode===i?Ng.bind(null,e):null)}function Bf(e,t){if(_u())return null;mg(e,t,!0)}function x0(){L0(function(){(be&6)!==0?Xo(mm,v0):Ag()})}function Lc(){if(on===0){var e=Ra;e===0&&(e=kr,kr<<=1,(kr&261888)===0&&(kr=256)),on=e}return on}function Yf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Rr(""+e)}function _f(e,t){var i=t.ownerDocument.createElement("input");return i.name=t.name,i.value=t.value,e.id&&i.setAttribute("form",e.id),t.parentNode.insertBefore(i,t),e=new FormData(e),i.parentNode.removeChild(i),e}function S0(e,t,i,n,a){if(t==="submit"&&i&&i.stateNode===a){var l=Yf((a[At]||null).action),r=n.submitter;r&&(t=(t=r[At]||null)?Yf(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var u=new Eu("action","action",null,n,a);e.push({event:u,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(on!==0){var s=r?_f(a,r):new FormData(a);So(i,{pending:!0,data:s,method:a.method,action:l},null,s)}}else typeof l=="function"&&(u.preventDefault(),s=r?_f(a,r):new FormData(a),So(i,{pending:!0,data:s,method:a.method,action:l},l,s))},currentTarget:a}]})}}for(Nr=0;Nr<oo.length;Nr++)Mr=oo[Nr],Uf=Mr.toLowerCase(),Hf=Mr[0].toUpperCase()+Mr.slice(1),oi(Uf,"on"+Hf);var Mr,Uf,Hf,Nr;oi(Km,"onAnimationEnd");oi(jm,"onAnimationIteration");oi(Vm,"onAnimationStart");oi("dblclick","onDoubleClick");oi("focusin","onFocus");oi("focusout","onBlur");oi(Ky,"onTransitionRun");oi(jy,"onTransitionStart");oi(Vy,"onTransitionCancel");oi(qm,"onTransitionEnd");Oa("onMouseEnter",["mouseout","mouseover"]);Oa("onMouseLeave",["mouseout","mouseover"]);Oa("onPointerEnter",["pointerout","pointerover"]);Oa("onPointerLeave",["pointerout","pointerover"]);Zn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Zn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Zn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Zn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Zn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Zn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),D0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jl));function Mg(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var n=e[i],a=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var r=n.length-1;0<=r;r--){var u=n[r],s=u.instance,o=u.currentTarget;if(u=u.listener,s!==l&&a.isPropagationStopped())break e;l=u,a.currentTarget=o;try{l(a)}catch(d){Pr(d)}a.currentTarget=null,l=s}else for(r=0;r<n.length;r++){if(u=n[r],s=u.instance,o=u.currentTarget,u=u.listener,s!==l&&a.isPropagationStopped())break e;l=u,a.currentTarget=o;try{l(a)}catch(d){Pr(d)}a.currentTarget=null,l=s}}}}function se(e,t){var i=t[to];i===void 0&&(i=t[to]=new Set);var n=e+"__bubble";i.has(n)||(wg(t,e,2,!1),i.add(n))}function qs(e,t,i){var n=0;t&&(n|=4),wg(i,e,n,t)}var wr="_reactListening"+Math.random().toString(36).slice(2);function Oc(e){if(!e[wr]){e[wr]=!0,xm.forEach(function(i){i!=="selectionchange"&&(D0.has(i)||qs(i,!1,e),qs(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[wr]||(t[wr]=!0,qs("selectionchange",!1,t))}}function wg(e,t,i,n){switch(qg(t)){case 2:var a=W0;break;case 8:a=I0;break;default:a=Yc}i=a.bind(null,t,i,e),a=void 0,!ro||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),n?a!==void 0?e.addEventListener(t,i,{capture:!0,passive:a}):e.addEventListener(t,i,!0):a!==void 0?e.addEventListener(t,i,{passive:a}):e.addEventListener(t,i,!1)}function Gs(e,t,i,n,a){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var u=n.stateNode.containerInfo;if(u===a)break;if(r===4)for(r=n.return;r!==null;){var s=r.tag;if((s===3||s===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;u!==null;){if(r=pa(u),r===null)return;if(s=r.tag,s===5||s===6||s===26||s===27){n=l=r;continue e}u=u.parentNode}}n=n.return}Mm(function(){var o=l,d=Fo(i),k=[];e:{var p=Gm.get(e);if(p!==void 0){var f=Eu,b=e;switch(e){case"keypress":if(Yr(i)===0)break e;case"keydown":case"keyup":f=yy;break;case"focusin":b="focus",f=Ss;break;case"focusout":b="blur",f=Ss;break;case"beforeblur":case"afterblur":f=Ss;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Xd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=ry;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=xy;break;case Km:case jm:case Vm:f=oy;break;case qm:f=Dy;break;case"scroll":case"scrollend":f=ay;break;case"wheel":f=zy;break;case"copy":case"cut":case"paste":f=dy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=$d;break;case"toggle":case"beforetoggle":f=Ty}var w=(t&4)!==0,L=!w&&(e==="scroll"||e==="scrollend"),m=w?p!==null?p+"Capture":null:p;w=[];for(var c=o,h;c!==null;){var y=c;if(h=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||h===null||m===null||(y=Cl(c,m),y!=null&&w.push(Vl(c,y,h))),L)break;c=c.return}0<w.length&&(p=new f(p,b,null,i,d),k.push({event:p,listeners:w}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",p&&i!==lo&&(b=i.relatedTarget||i.fromElement)&&(pa(b)||b[Va]))break e;if((f||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,f?(b=i.relatedTarget||i.toElement,f=o,b=b?pa(b):null,b!==null&&(L=Zl(b),w=b.tag,b!==L||w!==5&&w!==27&&w!==6)&&(b=null)):(f=null,b=o),f!==b)){if(w=Xd,y="onMouseLeave",m="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=$d,y="onPointerLeave",m="onPointerEnter",c="pointer"),L=f==null?p:kl(f),h=b==null?p:kl(b),p=new w(y,c+"leave",f,i,d),p.target=L,p.relatedTarget=h,y=null,pa(d)===o&&(w=new w(m,c+"enter",b,i,d),w.target=h,w.relatedTarget=L,y=w),L=y,f&&b)t:{for(w=E0,m=f,c=b,h=0,y=m;y;y=w(y))h++;y=0;for(var E=c;E;E=w(E))y++;for(;0<h-y;)m=w(m),h--;for(;0<y-h;)c=w(c),y--;for(;h--;){if(m===c||c!==null&&m===c.alternate){w=m;break t}m=w(m),c=w(c)}w=null}else w=null;f!==null&&Kf(k,p,f,w,!1),b!==null&&L!==null&&Kf(k,L,b,w,!0)}}e:{if(p=o?kl(o):window,f=p.nodeName&&p.nodeName.toLowerCase(),f==="select"||f==="input"&&p.type==="file")var D=Wd;else if(Fd(p))if(Bm)D=_y;else{D=By;var z=Ry}else f=p.nodeName,!f||f.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?o&&Jo(o.elementType)&&(D=Wd):D=Yy;if(D&&(D=D(e,o))){Rm(k,D,i,d);break e}z&&z(e,p,o),e==="focusout"&&o&&p.type==="number"&&o.memoizedProps.value!=null&&ao(p,"number",p.value)}switch(z=o?kl(o):window,e){case"focusin":(Fd(z)||z.contentEditable==="true")&&(ha=z,uo=o,xl=null);break;case"focusout":xl=uo=ha=null;break;case"mousedown":so=!0;break;case"contextmenu":case"mouseup":case"dragend":so=!1,tf(k,i,d);break;case"selectionchange":if(Hy)break;case"keydown":case"keyup":tf(k,i,d)}var O;if(Po)e:{switch(e){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else ka?Om(e,i)&&(x="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(x="onCompositionStart");x&&(Lm&&i.locale!=="ko"&&(ka||x!=="onCompositionStart"?x==="onCompositionEnd"&&ka&&(O=wm()):(rn=d,Wo="value"in rn?rn.value:rn.textContent,ka=!0)),z=ku(o,x),0<z.length&&(x=new Zd(x,e,null,i,d),k.push({event:x,listeners:z}),O?x.data=O:(O=Cm(i),O!==null&&(x.data=O)))),(O=My?wy(e,i):Ly(e,i))&&(x=ku(o,"onBeforeInput"),0<x.length&&(z=new Zd("onBeforeInput","beforeinput",null,i,d),k.push({event:z,listeners:x}),z.data=O)),S0(k,e,o,i,d)}Mg(k,t)})}function Vl(e,t,i){return{instance:e,listener:t,currentTarget:i}}function ku(e,t){for(var i=t+"Capture",n=[];e!==null;){var a=e,l=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||l===null||(a=Cl(e,i),a!=null&&n.unshift(Vl(e,a,l)),a=Cl(e,t),a!=null&&n.push(Vl(e,a,l))),e.tag===3)return n;e=e.return}return[]}function E0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Kf(e,t,i,n,a){for(var l=t._reactName,r=[];i!==null&&i!==n;){var u=i,s=u.alternate,o=u.stateNode;if(u=u.tag,s!==null&&s===n)break;u!==5&&u!==26&&u!==27||o===null||(s=o,a?(o=Cl(i,l),o!=null&&r.unshift(Vl(i,o,s))):a||(o=Cl(i,l),o!=null&&r.push(Vl(i,o,s)))),i=i.return}r.length!==0&&e.push({event:t,listeners:r})}var z0=/\r\n?/g,A0=/\u0000|\uFFFD/g;function jf(e){return(typeof e=="string"?e:""+e).replace(z0,`
`).replace(A0,"")}function Lg(e,t){return t=jf(t),jf(e)===t}function ze(e,t,i,n,a,l){switch(i){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Ca(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Ca(e,""+n);break;case"className":br(e,"class",n);break;case"tabIndex":br(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":br(e,i,n);break;case"style":Nm(e,n,l);break;case"data":if(t!=="object"){br(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Rr(""+n),e.setAttribute(i,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(i==="formAction"?(t!=="input"&&ze(e,t,"name",a.name,a,null),ze(e,t,"formEncType",a.formEncType,a,null),ze(e,t,"formMethod",a.formMethod,a,null),ze(e,t,"formTarget",a.formTarget,a,null)):(ze(e,t,"encType",a.encType,a,null),ze(e,t,"method",a.method,a,null),ze(e,t,"target",a.target,a,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=Rr(""+n),e.setAttribute(i,n);break;case"onClick":n!=null&&(e.onclick=Ri);break;case"onScroll":n!=null&&se("scroll",e);break;case"onScrollEnd":n!=null&&se("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(A(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(A(60));e.innerHTML=i}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}i=Rr(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""+n):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":n===!0?e.setAttribute(i,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,n):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(i,n):e.removeAttribute(i);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(i):e.setAttribute(i,n);break;case"popover":se("beforetoggle",e),se("toggle",e),Cr(e,"popover",n);break;case"xlinkActuate":Ai(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ai(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ai(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ai(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ai(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ai(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ai(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ai(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ai(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Cr(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=iy.get(i)||i,Cr(e,i,n))}}function Co(e,t,i,n,a,l){switch(i){case"style":Nm(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(A(61));if(i=n.__html,i!=null){if(a.children!=null)throw Error(A(60));e.innerHTML=i}}break;case"children":typeof n=="string"?Ca(e,n):(typeof n=="number"||typeof n=="bigint")&&Ca(e,""+n);break;case"onScroll":n!=null&&se("scroll",e);break;case"onScrollEnd":n!=null&&se("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Ri);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Sm.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(a=i.endsWith("Capture"),t=i.slice(2,a?i.length-7:void 0),l=e[At]||null,l=l!=null?l[i]:null,typeof l=="function"&&e.removeEventListener(t,l,a),typeof n=="function")){typeof l!="function"&&l!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(t,n,a);break e}i in e?e[i]=n:n===!0?e.setAttribute(i,""):Cr(e,i,n)}}}function mt(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":se("error",e),se("load",e);var n=!1,a=!1,l;for(l in i)if(i.hasOwnProperty(l)){var r=i[l];if(r!=null)switch(l){case"src":n=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:ze(e,t,l,r,i,null)}}a&&ze(e,t,"srcSet",i.srcSet,i,null),n&&ze(e,t,"src",i.src,i,null);return;case"input":se("invalid",e);var u=l=r=a=null,s=null,o=null;for(n in i)if(i.hasOwnProperty(n)){var d=i[n];if(d!=null)switch(n){case"name":a=d;break;case"type":r=d;break;case"checked":s=d;break;case"defaultChecked":o=d;break;case"value":l=d;break;case"defaultValue":u=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(A(137,t));break;default:ze(e,t,n,d,i,null)}}zm(e,l,u,s,o,r,a,!1);return;case"select":se("invalid",e),n=r=l=null;for(a in i)if(i.hasOwnProperty(a)&&(u=i[a],u!=null))switch(a){case"value":l=u;break;case"defaultValue":r=u;break;case"multiple":n=u;default:ze(e,t,a,u,i,null)}t=l,i=r,e.multiple=!!n,t!=null?za(e,!!n,t,!1):i!=null&&za(e,!!n,i,!0);return;case"textarea":se("invalid",e),l=a=n=null;for(r in i)if(i.hasOwnProperty(r)&&(u=i[r],u!=null))switch(r){case"value":n=u;break;case"defaultValue":a=u;break;case"children":l=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(A(91));break;default:ze(e,t,r,u,i,null)}Tm(e,n,a,l);return;case"option":for(s in i)i.hasOwnProperty(s)&&(n=i[s],n!=null)&&(s==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":ze(e,t,s,n,i,null));return;case"dialog":se("beforetoggle",e),se("toggle",e),se("cancel",e),se("close",e);break;case"iframe":case"object":se("load",e);break;case"video":case"audio":for(n=0;n<jl.length;n++)se(jl[n],e);break;case"image":se("error",e),se("load",e);break;case"details":se("toggle",e);break;case"embed":case"source":case"link":se("error",e),se("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(o in i)if(i.hasOwnProperty(o)&&(n=i[o],n!=null))switch(o){case"children":case"dangerouslySetInnerHTML":throw Error(A(137,t));default:ze(e,t,o,n,i,null)}return;default:if(Jo(t)){for(d in i)i.hasOwnProperty(d)&&(n=i[d],n!==void 0&&Co(e,t,d,n,i,void 0));return}}for(u in i)i.hasOwnProperty(u)&&(n=i[u],n!=null&&ze(e,t,u,n,i,null))}function T0(e,t,i,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,l=null,r=null,u=null,s=null,o=null,d=null;for(f in i){var k=i[f];if(i.hasOwnProperty(f)&&k!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":s=k;default:n.hasOwnProperty(f)||ze(e,t,f,null,n,k)}}for(var p in n){var f=n[p];if(k=i[p],n.hasOwnProperty(p)&&(f!=null||k!=null))switch(p){case"type":l=f;break;case"name":a=f;break;case"checked":o=f;break;case"defaultChecked":d=f;break;case"value":r=f;break;case"defaultValue":u=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(A(137,t));break;default:f!==k&&ze(e,t,p,f,n,k)}}no(e,r,u,s,o,d,l,a);return;case"select":f=r=u=p=null;for(l in i)if(s=i[l],i.hasOwnProperty(l)&&s!=null)switch(l){case"value":break;case"multiple":f=s;default:n.hasOwnProperty(l)||ze(e,t,l,null,n,s)}for(a in n)if(l=n[a],s=i[a],n.hasOwnProperty(a)&&(l!=null||s!=null))switch(a){case"value":p=l;break;case"defaultValue":u=l;break;case"multiple":r=l;default:l!==s&&ze(e,t,a,l,n,s)}t=u,i=r,n=f,p!=null?za(e,!!i,p,!1):!!n!=!!i&&(t!=null?za(e,!!i,t,!0):za(e,!!i,i?[]:"",!1));return;case"textarea":f=p=null;for(u in i)if(a=i[u],i.hasOwnProperty(u)&&a!=null&&!n.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:ze(e,t,u,null,n,a)}for(r in n)if(a=n[r],l=i[r],n.hasOwnProperty(r)&&(a!=null||l!=null))switch(r){case"value":p=a;break;case"defaultValue":f=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(A(91));break;default:a!==l&&ze(e,t,r,a,n,l)}Am(e,p,f);return;case"option":for(var b in i)p=i[b],i.hasOwnProperty(b)&&p!=null&&!n.hasOwnProperty(b)&&(b==="selected"?e.selected=!1:ze(e,t,b,null,n,p));for(s in n)p=n[s],f=i[s],n.hasOwnProperty(s)&&p!==f&&(p!=null||f!=null)&&(s==="selected"?e.selected=p&&typeof p!="function"&&typeof p!="symbol":ze(e,t,s,p,n,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in i)p=i[w],i.hasOwnProperty(w)&&p!=null&&!n.hasOwnProperty(w)&&ze(e,t,w,null,n,p);for(o in n)if(p=n[o],f=i[o],n.hasOwnProperty(o)&&p!==f&&(p!=null||f!=null))switch(o){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(A(137,t));break;default:ze(e,t,o,p,n,f)}return;default:if(Jo(t)){for(var L in i)p=i[L],i.hasOwnProperty(L)&&p!==void 0&&!n.hasOwnProperty(L)&&Co(e,t,L,void 0,n,p);for(d in n)p=n[d],f=i[d],!n.hasOwnProperty(d)||p===f||p===void 0&&f===void 0||Co(e,t,d,p,n,f);return}}for(var m in i)p=i[m],i.hasOwnProperty(m)&&p!=null&&!n.hasOwnProperty(m)&&ze(e,t,m,null,n,p);for(k in n)p=n[k],f=i[k],!n.hasOwnProperty(k)||p===f||p==null&&f==null||ze(e,t,k,p,n,f)}function Vf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function N0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),n=0;n<i.length;n++){var a=i[n],l=a.transferSize,r=a.initiatorType,u=a.duration;if(l&&u&&Vf(r)){for(r=0,u=a.responseEnd,n+=1;n<i.length;n++){var s=i[n],o=s.startTime;if(o>u)break;var d=s.transferSize,k=s.initiatorType;d&&Vf(k)&&(s=s.responseEnd,r+=d*(s<u?1:(u-o)/(s-o)))}if(--n,t+=8*(l+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ro=null,Bo=null;function hu(e){return e.nodeType===9?e:e.ownerDocument}function qf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Og(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Yo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Xs=null;function M0(){var e=window.event;return e&&e.type==="popstate"?e===Xs?!1:(Xs=e,!0):(Xs=null,!1)}var Cg=typeof setTimeout=="function"?setTimeout:void 0,w0=typeof clearTimeout=="function"?clearTimeout:void 0,Gf=typeof Promise=="function"?Promise:void 0,L0=typeof queueMicrotask=="function"?queueMicrotask:typeof Gf<"u"?function(e){return Gf.resolve(null).then(e).catch(O0)}:Cg;function O0(e){setTimeout(function(){throw e})}function En(e){return e==="head"}function Xf(e,t){var i=t,n=0;do{var a=i.nextSibling;if(e.removeChild(i),a&&a.nodeType===8)if(i=a.data,i==="/$"||i==="/&"){if(n===0){e.removeChild(a),ja(t);return}n--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")n++;else if(i==="html")Ll(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Ll(i);for(var l=i.firstChild;l;){var r=l.nextSibling,u=l.nodeName;l[Fl]||u==="SCRIPT"||u==="STYLE"||u==="LINK"&&l.rel.toLowerCase()==="stylesheet"||i.removeChild(l),l=r}}else i==="body"&&Ll(e.ownerDocument.body);i=a}while(i);ja(t)}function Zf(e,t){var i=e;e=0;do{var n=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),n&&n.nodeType===8)if(i=n.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=n}while(i)}function _o(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":_o(i),Qo(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function C0(e,t,i,n){for(;e.nodeType===1;){var a=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Fl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=ii(e.nextSibling),e===null)break}return null}function R0(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=ii(e.nextSibling),e===null))return null;return e}function Rg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ii(e.nextSibling),e===null))return null;return e}function Uo(e){return e.data==="$?"||e.data==="$~"}function Ho(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function B0(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var n=function(){t(),i.removeEventListener("DOMContentLoaded",n)};i.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ii(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Ko=null;function $f(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return ii(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function Qf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function Bg(e,t,i){switch(t=hu(i),e){case"html":if(e=t.documentElement,!e)throw Error(A(452));return e;case"head":if(e=t.head,!e)throw Error(A(453));return e;case"body":if(e=t.body,!e)throw Error(A(454));return e;default:throw Error(A(451))}}function Ll(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Qo(e)}var ni=new Map,Jf=new Set;function yu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Gi=ve.d;ve.d={f:Y0,r:_0,D:U0,C:H0,L:K0,m:j0,X:q0,S:V0,M:G0};function Y0(){var e=Gi.f(),t=Bu();return e||t}function _0(e){var t=qa(e);t!==null&&t.tag===5&&t.type==="form"?Np(t):Gi.r(e)}var $a=typeof document>"u"?null:document;function Yg(e,t,i){var n=$a;if(n&&typeof t=="string"&&t){var a=It(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof i=="string"&&(a+='[crossorigin="'+i+'"]'),Jf.has(a)||(Jf.add(a),e={rel:e,crossOrigin:i,href:t},n.querySelector(a)===null&&(t=n.createElement("link"),mt(t,"link",e),ut(t),n.head.appendChild(t)))}}function U0(e){Gi.D(e),Yg("dns-prefetch",e,null)}function H0(e,t){Gi.C(e,t),Yg("preconnect",e,t)}function K0(e,t,i){Gi.L(e,t,i);var n=$a;if(n&&e&&t){var a='link[rel="preload"][as="'+It(t)+'"]';t==="image"&&i&&i.imageSrcSet?(a+='[imagesrcset="'+It(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(a+='[imagesizes="'+It(i.imageSizes)+'"]')):a+='[href="'+It(e)+'"]';var l=a;switch(t){case"style":l=Ka(e);break;case"script":l=Qa(e)}ni.has(l)||(e=He({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),ni.set(l,e),n.querySelector(a)!==null||t==="style"&&n.querySelector(ir(l))||t==="script"&&n.querySelector(nr(l))||(t=n.createElement("link"),mt(t,"link",e),ut(t),n.head.appendChild(t)))}}function j0(e,t){Gi.m(e,t);var i=$a;if(i&&e){var n=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+It(n)+'"][href="'+It(e)+'"]',l=a;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Qa(e)}if(!ni.has(l)&&(e=He({rel:"modulepreload",href:e},t),ni.set(l,e),i.querySelector(a)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(nr(l)))return}n=i.createElement("link"),mt(n,"link",e),ut(n),i.head.appendChild(n)}}}function V0(e,t,i){Gi.S(e,t,i);var n=$a;if(n&&e){var a=Ea(n).hoistableStyles,l=Ka(e);t=t||"default";var r=a.get(l);if(!r){var u={loading:0,preload:null};if(r=n.querySelector(ir(l)))u.loading=5;else{e=He({rel:"stylesheet",href:e,"data-precedence":t},i),(i=ni.get(l))&&Cc(e,i);var s=r=n.createElement("link");ut(s),mt(s,"link",e),s._p=new Promise(function(o,d){s.onload=o,s.onerror=d}),s.addEventListener("load",function(){u.loading|=1}),s.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Gr(r,t,n)}r={type:"stylesheet",instance:r,count:1,state:u},a.set(l,r)}}}function q0(e,t){Gi.X(e,t);var i=$a;if(i&&e){var n=Ea(i).hoistableScripts,a=Qa(e),l=n.get(a);l||(l=i.querySelector(nr(a)),l||(e=He({src:e,async:!0},t),(t=ni.get(a))&&Rc(e,t),l=i.createElement("script"),ut(l),mt(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function G0(e,t){Gi.M(e,t);var i=$a;if(i&&e){var n=Ea(i).hoistableScripts,a=Qa(e),l=n.get(a);l||(l=i.querySelector(nr(a)),l||(e=He({src:e,async:!0,type:"module"},t),(t=ni.get(a))&&Rc(e,t),l=i.createElement("script"),ut(l),mt(l,"link",e),i.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(a,l))}}function Ff(e,t,i,n){var a=(a=cn.current)?yu(a):null;if(!a)throw Error(A(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(t=Ka(i.href),i=Ea(a).hoistableStyles,n=i.get(t),n||(n={type:"style",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Ka(i.href);var l=Ea(a).hoistableStyles,r=l.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=a.querySelector(ir(e)))&&!l._p&&(r.instance=l,r.state.loading=5),ni.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},ni.set(e,i),l||X0(a,e,i,r.state))),t&&n===null)throw Error(A(528,""));return r}if(t&&n!==null)throw Error(A(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Qa(i),i=Ea(a).hoistableScripts,n=i.get(t),n||(n={type:"script",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(A(444,e))}}function Ka(e){return'href="'+It(e)+'"'}function ir(e){return'link[rel="stylesheet"]['+e+"]"}function _g(e){return He({},e,{"data-precedence":e.precedence,precedence:null})}function X0(e,t,i,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),mt(t,"link",i),ut(t),e.head.appendChild(t))}function Qa(e){return'[src="'+It(e)+'"]'}function nr(e){return"script[async]"+e}function Wf(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+It(i.href)+'"]');if(n)return t.instance=n,ut(n),n;var a=He({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),ut(n),mt(n,"style",a),Gr(n,i.precedence,e),t.instance=n;case"stylesheet":a=Ka(i.href);var l=e.querySelector(ir(a));if(l)return t.state.loading|=4,t.instance=l,ut(l),l;n=_g(i),(a=ni.get(a))&&Cc(n,a),l=(e.ownerDocument||e).createElement("link"),ut(l);var r=l;return r._p=new Promise(function(u,s){r.onload=u,r.onerror=s}),mt(l,"link",n),t.state.loading|=4,Gr(l,i.precedence,e),t.instance=l;case"script":return l=Qa(i.src),(a=e.querySelector(nr(l)))?(t.instance=a,ut(a),a):(n=i,(a=ni.get(l))&&(n=He({},i),Rc(n,a)),e=e.ownerDocument||e,a=e.createElement("script"),ut(a),mt(a,"link",n),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(A(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Gr(n,i.precedence,e));return t.instance}function Gr(e,t,i){for(var n=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=n.length?n[n.length-1]:null,l=a,r=0;r<n.length;r++){var u=n[r];if(u.dataset.precedence===t)l=u;else if(l!==a)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Cc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Rc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Xr=null;function If(e,t,i){if(Xr===null){var n=new Map,a=Xr=new Map;a.set(i,n)}else a=Xr,n=a.get(i),n||(n=new Map,a.set(i,n));if(n.has(e))return n;for(n.set(e,null),i=i.getElementsByTagName(e),a=0;a<i.length;a++){var l=i[a];if(!(l[Fl]||l[ct]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var u=n.get(r);u?u.push(l):n.set(r,[l])}}return n}function Pf(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function Z0(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Ug(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function $0(e,t,i,n){if(i.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var a=Ka(n.href),l=t.querySelector(ir(a));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=bu.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=l,ut(l);return}l=t.ownerDocument||t,n=_g(n),(a=ni.get(a))&&Cc(n,a),l=l.createElement("link"),ut(l);var r=l;r._p=new Promise(function(u,s){r.onload=u,r.onerror=s}),mt(l,"link",n),i.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=bu.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Zs=0;function Q0(e,t){return e.stylesheets&&e.count===0&&Zr(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var n=setTimeout(function(){if(e.stylesheets&&Zr(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Zs===0&&(Zs=62500*N0());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zr(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Zs?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(a)}}:null}function bu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Zr(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var vu=null;function Zr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,vu=new Map,t.forEach(J0,e),vu=null,bu.call(e))}function J0(e,t){if(!(t.state.loading&4)){var i=vu.get(e);if(i)var n=i.get(null);else{i=new Map,vu.set(e,i);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<a.length;l++){var r=a[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(i.set(r.dataset.precedence,r),n=r)}n&&i.set(null,n)}a=t.instance,r=a.getAttribute("data-precedence"),l=i.get(r)||n,l===n&&i.set(null,a),i.set(r,a),this.count++,n=bu.bind(this),a.addEventListener("load",n),a.addEventListener("error",n),l?l.parentNode.insertBefore(a,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ql={$$typeof:Ci,Provider:null,Consumer:null,_currentValue:Yn,_currentValue2:Yn,_threadCount:0};function F0(e,t,i,n,a,l,r,u,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ys(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ys(0),this.hiddenUpdates=ys(null),this.identifierPrefix=n,this.onUncaughtError=a,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Hg(e,t,i,n,a,l,r,u,s,o,d,k){return e=new F0(e,t,i,r,s,o,d,k,u),t=1,l===!0&&(t|=24),l=Bt(3,null,null,t),e.current=l,l.stateNode=e,t=rc(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:i,cache:t},oc(l),e}function Kg(e){return e?(e=va,e):va}function jg(e,t,i,n,a,l){a=Kg(a),n.context===null?n.context=a:n.pendingContext=a,n=fn(t),n.payload={element:i},l=l===void 0?null:l,l!==null&&(n.callback=l),i=mn(e,n,t),i!==null&&(zt(i,e,t),Dl(i,e,t))}function em(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Bc(e,t){em(e,t),(e=e.alternate)&&em(e,t)}function Vg(e){if(e.tag===13||e.tag===31){var t=Jn(e,67108864);t!==null&&zt(t,e,67108864),Bc(e,67108864)}}function tm(e){if(e.tag===13||e.tag===31){var t=Kt();t=Zo(t);var i=Jn(e,t);i!==null&&zt(i,e,t),Bc(e,t)}}var xu=!0;function W0(e,t,i,n){var a=Q.T;Q.T=null;var l=ve.p;try{ve.p=2,Yc(e,t,i,n)}finally{ve.p=l,Q.T=a}}function I0(e,t,i,n){var a=Q.T;Q.T=null;var l=ve.p;try{ve.p=8,Yc(e,t,i,n)}finally{ve.p=l,Q.T=a}}function Yc(e,t,i,n){if(xu){var a=jo(n);if(a===null)Gs(e,t,n,Su,i),im(e,n);else if(eb(a,e,t,i,n))n.stopPropagation();else if(im(e,n),t&4&&-1<P0.indexOf(e)){for(;a!==null;){var l=qa(a);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=Cn(l.pendingLanes);if(r!==0){var u=l;for(u.pendingLanes|=2,u.entangledLanes|=2;r;){var s=1<<31-Ht(r);u.entanglements[1]|=s,r&=~s}vi(l),(be&6)===0&&(du=_t()+500,tr(0,!1))}}break;case 31:case 13:u=Jn(l,2),u!==null&&zt(u,l,2),Bu(),Bc(l,2)}if(l=jo(n),l===null&&Gs(e,t,n,Su,i),l===a)break;a=l}a!==null&&n.stopPropagation()}else Gs(e,t,n,null,i)}}function jo(e){return e=Fo(e),_c(e)}var Su=null;function _c(e){if(Su=null,e=pa(e),e!==null){var t=Zl(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=sm(t),e!==null)return e;e=null}else if(i===31){if(e=om(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Su=e,null}function qg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Kh()){case mm:return 2;case pm:return 8;case Wr:case jh:return 32;case gm:return 268435456;default:return 32}default:return 32}}var Vo=!1,kn=null,hn=null,yn=null,Gl=new Map,Xl=new Map,an=[],P0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function im(e,t){switch(e){case"focusin":case"focusout":kn=null;break;case"dragenter":case"dragleave":hn=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":Gl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xl.delete(t.pointerId)}}function fl(e,t,i,n,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:i,eventSystemFlags:n,nativeEvent:l,targetContainers:[a]},t!==null&&(t=qa(t),t!==null&&Vg(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function eb(e,t,i,n,a){switch(t){case"focusin":return kn=fl(kn,e,t,i,n,a),!0;case"dragenter":return hn=fl(hn,e,t,i,n,a),!0;case"mouseover":return yn=fl(yn,e,t,i,n,a),!0;case"pointerover":var l=a.pointerId;return Gl.set(l,fl(Gl.get(l)||null,e,t,i,n,a)),!0;case"gotpointercapture":return l=a.pointerId,Xl.set(l,fl(Xl.get(l)||null,e,t,i,n,a)),!0}return!1}function Gg(e){var t=pa(e.target);if(t!==null){var i=Zl(t);if(i!==null){if(t=i.tag,t===13){if(t=sm(i),t!==null){e.blockedOn=t,Ud(e.priority,function(){tm(i)});return}}else if(t===31){if(t=om(i),t!==null){e.blockedOn=t,Ud(e.priority,function(){tm(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $r(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=jo(e.nativeEvent);if(i===null){i=e.nativeEvent;var n=new i.constructor(i.type,i);lo=n,i.target.dispatchEvent(n),lo=null}else return t=qa(i),t!==null&&Vg(t),e.blockedOn=i,!1;t.shift()}return!0}function nm(e,t,i){$r(e)&&i.delete(t)}function tb(){Vo=!1,kn!==null&&$r(kn)&&(kn=null),hn!==null&&$r(hn)&&(hn=null),yn!==null&&$r(yn)&&(yn=null),Gl.forEach(nm),Xl.forEach(nm)}function Lr(e,t){e.blockedOn===t&&(e.blockedOn=null,Vo||(Vo=!0,it.unstable_scheduleCallback(it.unstable_NormalPriority,tb)))}var Or=null;function am(e){Or!==e&&(Or=e,it.unstable_scheduleCallback(it.unstable_NormalPriority,function(){Or===e&&(Or=null);for(var t=0;t<e.length;t+=3){var i=e[t],n=e[t+1],a=e[t+2];if(typeof n!="function"){if(_c(n||i)===null)continue;break}var l=qa(i);l!==null&&(e.splice(t,3),t-=3,So(l,{pending:!0,data:a,method:i.method,action:n},n,a))}}))}function ja(e){function t(s){return Lr(s,e)}kn!==null&&Lr(kn,e),hn!==null&&Lr(hn,e),yn!==null&&Lr(yn,e),Gl.forEach(t),Xl.forEach(t);for(var i=0;i<an.length;i++){var n=an[i];n.blockedOn===e&&(n.blockedOn=null)}for(;0<an.length&&(i=an[0],i.blockedOn===null);)Gg(i),i.blockedOn===null&&an.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(n=0;n<i.length;n+=3){var a=i[n],l=i[n+1],r=a[At]||null;if(typeof l=="function")r||am(i);else if(r){var u=null;if(l&&l.hasAttribute("formAction")){if(a=l,r=l[At]||null)u=r.formAction;else if(_c(a)!==null)continue}else u=r.action;typeof u=="function"?i[n+1]=u:(i.splice(n,3),n-=3),am(i)}}}function Xg(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),n||setTimeout(i,20)}function i(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Uc(e){this._internalRoot=e}Uu.prototype.render=Uc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(A(409));var i=t.current,n=Kt();jg(i,n,e,t,null,null)};Uu.prototype.unmount=Uc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;jg(e.current,2,null,e,null,null),Bu(),t[Va]=null}};function Uu(e){this._internalRoot=e}Uu.prototype.unstable_scheduleHydration=function(e){if(e){var t=vm();e={blockedOn:null,target:e,priority:t};for(var i=0;i<an.length&&t!==0&&t<an[i].priority;i++);an.splice(i,0,e),i===0&&Gg(e)}};var lm=rm.version;if(lm!=="19.2.8")throw Error(A(527,lm,"19.2.8"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(A(188)):(e=Object.keys(e).join(","),Error(A(268,e)));return e=Ch(t),e=e!==null?cm(e):null,e=e===null?null:e.stateNode,e};var ib={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ml=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ml.isDisabled&&ml.supportsFiber))try{$l=ml.inject(ib),Ut=ml}catch{}var ml;Hu.createRoot=function(e,t){if(!um(e))throw Error(A(299));var i=!1,n="",a=Yp,l=_p,r=Up;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Hg(e,1,!1,null,null,i,n,null,a,l,r,Xg),e[Va]=t.current,Oc(e),new Uc(t)};Hu.hydrateRoot=function(e,t,i){if(!um(e))throw Error(A(299));var n=!1,a="",l=Yp,r=_p,u=Up,s=null;return i!=null&&(i.unstable_strictMode===!0&&(n=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onUncaughtError!==void 0&&(l=i.onUncaughtError),i.onCaughtError!==void 0&&(r=i.onCaughtError),i.onRecoverableError!==void 0&&(u=i.onRecoverableError),i.formState!==void 0&&(s=i.formState)),t=Hg(e,1,!0,t,i??null,n,a,s,l,r,u,Xg),t.context=Kg(null),i=t.current,n=Kt(),n=Zo(n),a=fn(n),a.callback=null,mn(i,a,n),i=n,t.current.lanes=i,Jl(t,i),vi(t),e[Va]=t.current,Oc(e),new Uu(t)};Hu.version="19.2.8"});var Jg=fi((Hb,Qg)=>{"use strict";function $g(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($g)}catch(e){console.error(e)}}$g(),Qg.exports=Zg()});var Pg=fi(Ku=>{"use strict";var nb=Symbol.for("react.transitional.element"),ab=Symbol.for("react.fragment");function Ig(e,t,i){var n=null;if(i!==void 0&&(n=""+i),t.key!==void 0&&(n=""+t.key),"key"in t){i={};for(var a in t)a!=="key"&&(i[a]=t[a])}else i=t;return t=i.ref,{$$typeof:nb,type:e,key:n,ref:t!==void 0?t:null,props:i}}Ku.Fragment=ab;Ku.jsx=Ig;Ku.jsxs=Ig});var nt=fi((Vb,ek)=>{"use strict";ek.exports=Pg()});var An,Re,Nt,we,qt,Gc,Vu,Xc,Ia,ak,lk,rk,uk,qu,Gu,Qb,sk,ok,ck,dk,fk,mk,pk,gk,Xu,kk,hk,yk,bk,vk,xk,Sk,Jb,Fb,rr=Zt(()=>{"use strict";An=Oe(pi()),Re=e=>t=>An.default.createElement("svg",{width:t?.size??16,height:t?.size??16,viewBox:"0 0 24 24",className:t?.className,style:t?.style,onClick:t?.onClick,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,xmlns:"http://www.w3.org/2000/svg"},e),Nt=e=>An.default.createElement("path",{d:e,key:e}),we=(e,t,i,n)=>An.default.createElement("line",{x1:e,y1:t,x2:i,y2:n,key:`${e}${t}${i}${n}`}),qt=e=>An.default.createElement("polyline",{points:e,key:e}),Gc=e=>An.default.createElement("polygon",{points:e,key:e}),Vu=(e,t,i,n,a=0)=>An.default.createElement("rect",{x:e,y:t,width:i,height:n,rx:a,key:`r${e}${t}${i}${n}`}),Xc=(e,t,i)=>An.default.createElement("circle",{cx:e,cy:t,r:i,key:`c${e}${t}${i}`}),Ia=Re([Gc("6 3 20 12 6 21 6 3")]),ak=Re([Vu(6,4,4,16),Vu(14,4,4,16)]),lk=Re([Gc("19 20 9 12 19 4 19 20"),we(5,19,5,5)]),rk=Re([Gc("5 4 15 12 5 20 5 4"),we(19,5,19,19)]),uk=Re([Vu(3,3,18,18,2)]),qu=Re([qt("1 4 1 10 7 10"),Nt("M3.51 15a9 9 0 1 0 2.13-9.36L1 10")]),Gu=Re([Nt("M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"),we(12,9,12,13),we(12,17,12.01,17)]),Qb=Re([qt("4 17 10 11 4 5"),we(12,19,20,19)]),sk=Re([we(12,5,12,19),we(5,12,19,12)]),ok=Re([Nt("M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z")]),ck=Re([Nt("M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"),Nt("M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71")]),dk=Re([Xc(11,11,8),we(21,21,16.65,16.65),we(11,8,11,14),we(8,11,14,11)]),fk=Re([Xc(11,11,8),we(21,21,16.65,16.65),we(8,11,14,11)]),mk=Re([qt("3 6 5 6 21 6"),Nt("M19 6l-1 14H6L5 6"),we(10,11,10,17),we(14,11,14,17)]),pk=Re([qt("15 3 21 3 21 9"),qt("9 21 3 21 3 15"),we(21,3,14,10),we(3,21,10,14)]),gk=Re([we(18,6,6,18),we(6,6,18,18)]),Xu=Re([qt("6 9 12 15 18 9")]),kk=Re([qt("9 18 15 12 9 6")]),hk=Re([qt("18 16 22 12 18 8"),qt("6 8 2 12 6 16"),we(14,4,10,20)]),yk=Re([qt("15 10 20 15 15 20"),Nt("M4 4v7a4 4 0 0 0 4 4h12")]),bk=Re([Nt("M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"),qt("14 2 14 8 20 8"),qt("10 13 8 15 10 17"),qt("14 13 16 15 14 17")]),vk=Re([Nt("M22 10L12 5 2 10l10 5 10-5z"),Nt("M6 12v5c3 3 9 3 12 0v-5")]),xk=Re([Vu(3,11,18,11,2),Nt("M7 11V7a5 5 0 0 1 10 0v4")]),Sk=Re([Nt("M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"),Nt("M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z")]),Jb=Re([Nt("M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z")]),Fb=Re([Xc(12,12,5),we(12,1,12,3),we(12,21,12,23),we(4.22,4.22,5.64,5.64),we(18.36,18.36,19.78,19.78),we(1,12,3,12),we(21,12,23,12),we(4.22,19.78,5.64,18.36),we(18.36,5.64,19.78,4.22)])});var Dk,Mt,Zi,$c=Zt(()=>{"use strict";Dk=["#f59e0b","#fb7185","#a78bfa","#34d399","#f472b6","#60a5fa","#fb923c","#a3e635","#e879f9"],Mt=e=>Dk[Math.min(Math.max(e,0),Dk.length-1)],Zi=(e,t)=>{let i=parseInt(e.slice(1),16);return`rgba(${i>>16&255}, ${i>>8&255}, ${i&255}, ${t})`}});function zk(e){let t=[];for(let i of e){let n=t.length;if(!(n>0&&t[n-1].x===i.x&&t[n-1].y===i.y)){if(n>1){let a=t[n-2],l=t[n-1];if(a.x===l.x&&l.x===i.x||a.y===l.y&&l.y===i.y){t[n-1]=i;continue}}t.push(i)}}return t}function Ak(e,t){let i={};if(t.length===0)return i;let n=1/0,a=1/0,l=-1/0,r=-1/0,u=(D,z)=>{n=Math.min(n,D),a=Math.min(a,z),l=Math.max(l,D),r=Math.max(r,z)};e.forEach(D=>{u(D.x,D.y),u(D.x+D.w,D.y+D.h)}),t.forEach(D=>{u(D.sx,D.sy),u(D.tx,D.ty)});let s=110;n-=s,a-=s,l+=s,r+=s;let o=12;for(;(l-n)/o*((r-a)/o)>16e3;)o+=4;let d=Math.ceil((l-n)/o)+1,k=Math.ceil((r-a)/o)+1,p=d*k,f=(D,z)=>z*d+D,b=D=>Math.min(d-1,Math.max(0,Math.round((D-n)/o))),w=D=>Math.min(k-1,Math.max(0,Math.round((D-a)/o))),L=new Uint8Array(p);for(let D of e){let z=b(D.x-Tn),O=b(D.x+D.w+Tn),x=w(D.y-Tn),N=w(D.y+D.h+Tn);for(let _=x;_<=N;_++)for(let Y=z;Y<=O;Y++){let K=n+Y*o,J=a+_*o;K>D.x-Tn&&K<D.x+D.w+Tn&&J>D.y-Tn&&J<D.y+D.h+Tn&&(L[f(Y,_)]=1)}}let m=new Uint8Array(p),c=new Uint8Array(p),h=new Float32Array(p*4),y=new Int32Array(p*4),E=new Uint8Array(p*4);for(let D of t){let z=D.sx+Qc[D.sdir]*$u,O=D.sy+Jc[D.sdir]*$u,x=D.tx-Qc[D.tdir]*$u,N=D.ty-Jc[D.tdir]*$u,_=f(b(z),w(O)),Y=f(b(x),w(N)),K=L[_],J=L[Y];L[_]=0,L[Y]=0,h.fill(1/0),E.fill(0),y.fill(-1);let re=new Fc,pe=Y%d,Le=(Y-pe)/d,et=Z=>{let Be=Z%d,ye=(Z-Be)/d;return Math.abs(Be-pe)+Math.abs(ye-Le)},Je=_*4+D.sdir;h[Je]=0,re.push(et(_),Je);let Te=-1,wt=0;for(;re.size>0&&wt<kb;){let Z=re.pop();if(E[Z])continue;E[Z]=1,wt++;let Be=Z/4|0,ye=Z%4;if(Be===Y){if(ye===D.tdir){Te=Z;break}let te=Be*4+D.tdir,bt=h[Z]+Ek;bt<h[te]&&(h[te]=bt,y[te]=Z,re.push(bt,te))}let lt=Be%d,Mn=(Be-lt)/d;for(let te=0;te<4;te++){if(te===(ye+2&3))continue;let bt=lt+Qc[te],wn=Mn+Jc[te];if(bt<0||wn<0||bt>=d||wn>=k)continue;let Gt=f(bt,wn);if(L[Gt])continue;let pt=te===0||te===2,Qi=1+(te!==ye?Ek:0);Qi+=pt?m[Gt]*7+c[Gt]*2:c[Gt]*7+m[Gt]*2;let ri=Gt*4+te,di=h[Z]+Qi;di<h[ri]&&(h[ri]=di,y[ri]=Z,re.push(di+et(Gt),ri))}}if(L[_]=K,L[Y]=J,Te<0){i[D.id]=null;continue}let U=[];for(let Z=Te;Z!==-1;Z=y[Z])U.push(Z/4|0);U.reverse();for(let Z=1;Z<U.length;Z++){let Be=U[Z-1],ye=U[Z];Be!==ye&&(Math.abs(Be-ye)===1?(m[Be]=Math.min(3,m[Be]+1),m[ye]=Math.min(3,m[ye]+1)):(c[Be]=Math.min(3,c[Be]+1),c[ye]=Math.min(3,c[ye]+1)))}let T=U.map(Z=>{let Be=Z%d,ye=(Z-Be)/d;return{x:n+Be*o,y:a+ye*o}});T=zk(T);let R=D.sdir===0||D.sdir===2,B=D.tdir===0||D.tdir===2,F=T.every(Z=>Z.y===T[0].y),ge=T.every(Z=>Z.x===T[0].x);if(R&&B&&F&&Math.abs(O-N)>.5){let Z=Math.round((z+x)/2);T=[{x:z,y:O},{x:Z,y:O},{x:Z,y:N},{x,y:N}]}else if(!R&&!B&&ge&&Math.abs(z-x)>.5){let Z=Math.round((O+N)/2);T=[{x:z,y:O},{x:z,y:Z},{x,y:Z},{x,y:N}]}else if(T.length===1)T=[{x:z,y:O},{x,y:N}];else{let Z={...T[0]};if(T[0].y===T[1].y===R){T[0]={x:z,y:O};for(let te=1;te<T.length;te++)if(R&&T[te].y===Z.y)T[te]={x:T[te].x,y:O};else if(!R&&T[te].x===Z.x)T[te]={x:z,y:T[te].y};else break}else T[0]=R?{x:T[0].x,y:O}:{x:z,y:T[0].y},T.unshift({x:z,y:O});let ye=T.length-1,lt={...T[ye]};if(T[ye-1].y===T[ye].y===B){T[ye]={x,y:N};for(let te=ye-1;te>=0;te--)if(B&&T[te].y===lt.y)T[te]={x:T[te].x,y:N};else if(!B&&T[te].x===lt.x)T[te]={x,y:T[te].y};else break}else T[ye]=B?{x:T[ye].x,y:N}:{x,y:T[ye].y},T.push({x,y:N})}i[D.id]=zk([{x:D.sx,y:D.sy},...T,{x:D.tx,y:D.ty}])}return i}function Wc(e,t=10){if(e.length<2)return"";let i=`M ${e[0].x} ${e[0].y}`;for(let a=1;a<e.length-1;a++){let l=e[a-1],r=e[a],u=e[a+1],s=Math.hypot(r.x-l.x,r.y-l.y),o=Math.hypot(u.x-r.x,u.y-r.y),d=Math.min(t,s/2,o/2),k=r.x-(r.x-l.x)/s*d,p=r.y-(r.y-l.y)/s*d,f=r.x+(u.x-r.x)/o*d,b=r.y+(u.y-r.y)/o*d;i+=` L ${k} ${p} Q ${r.x} ${r.y} ${f} ${b}`}let n=e[e.length-1];return i+=` L ${n.x} ${n.y}`,i}function Tk(e){let t=0,i=0;for(let n=0;n<e.length-1;n++){let a=Math.hypot(e[n+1].x-e[n].x,e[n+1].y-e[n].y);a>t&&(t=a,i=n)}return{x:(e[i].x+e[i+1].x)/2,y:(e[i].y+e[i+1].y)/2}}var Qc,Jc,$u,Tn,Ek,kb,Fc,Nk=Zt(()=>{"use strict";Qc=[1,0,-1,0],Jc=[0,1,0,-1],$u=18,Tn=10,Ek=6,kb=9e4,Fc=class{constructor(){this.keys=[];this.vals=[]}get size(){return this.keys.length}push(t,i){let n=this.keys,a=this.vals,l=n.length;for(n.push(t),a.push(i);l>0;){let r=l-1>>1;if(n[r]<=t)break;n[l]=n[r],a[l]=a[r],l=r}n[l]=t,a[l]=i}pop(){let t=this.keys,i=this.vals,n=i[0],a=t.pop(),l=i.pop(),r=t.length;if(r>0){let u=0;for(;;){let s=2*u+1;if(s>=r||(s+1<r&&t[s+1]<t[s]&&s++,t[s]>=a))break;t[u]=t[s],i[u]=i[s],u=s}t[u]=a,i[u]=l}return n}}});var Ok={};il(Ok,{default:()=>Lk});function wk(e,t,i){return e==="none"||!t?"i\u015Faret":e==="addrdata"&&i!==void 0?`${t} (${i})`:t}function Pa(e){return e?.type==="struct_node"?at:ci}function Nn(e){if(e?.type==="struct_node"){let t=(e?.fields??[]).length;return Pn+t*ea+10}return ur}function hb(e,t){if(!t||t==="__self")return Pn/2;let n=(e?.fields??[]).findIndex(a=>a?.name===t);return n<0?Nn(e)/2:Pn+n*ea+ea/2}function Lk({nodes:e,edges:t,onNodeMove:i,onHover:n,hoveredInfo:a,resetSignal:l}){let r=(0,ee.useRef)(null),[u,s]=(0,ee.useState)({x:0,y:0,w:1200,h:700}),o=(0,ee.useRef)(u);o.current=u;let[d,k]=(0,ee.useState)(!1),[p,f]=(0,ee.useState)({x:0,y:0}),[b,w]=(0,ee.useState)(null),[L,m]=(0,ee.useState)({x:0,y:0}),[c,h]=(0,ee.useState)("addr"),[y,E]=(0,ee.useState)(!1);(0,ee.useEffect)(()=>{try{localStorage.getItem("pv-info-open")==="1"&&E(!0)}catch{}},[]);let D=g=>E(v=>{let M=g(v);try{localStorage.setItem("pv-info-open",M?"1":"0")}catch{}return M}),[z,O]=(0,ee.useState)(null),[x,N]=(0,ee.useState)(null),[_,Y]=(0,ee.useState)({}),[K,J]=(0,ee.useState)({}),[re,pe]=(0,ee.useState)({}),[Le,et]=(0,ee.useState)(null),Je=(0,ee.useRef)(!1),Te=(0,ee.useRef)(new Set);(0,ee.useEffect)(()=>{Y({}),Te.current=new Set,J({}),pe({}),O(null),N(null)},[l]);let wt=(0,ee.useMemo)(()=>{let g=V=>V?.position??{x:0,y:0},v={},M={};e.forEach(V=>{M[V.id]=V}),e.forEach(V=>{_[V.id]&&(v[V.id]=_[V.id])});let C=V=>!_[V.id]&&V.memRegion==="heap"&&Te.current.size>0&&!Te.current.has(V.id),j=!0,I=0;for(;j&&I++<e.length+2;){j=!1;for(let V of e){if(v[V.id]||!C(V))continue;let Ge=[...t.filter(Se=>Se.targetId===V.id&&Se.sourceId!==V.id).map(Se=>Se.sourceId),...t.filter(Se=>Se.sourceId===V.id&&Se.targetId!==V.id).map(Se=>Se.targetId)].find(Se=>v[Se]&&M[Se]);if(!Ge)continue;let q=g(M[Ge]),xe=v[Ge],de=g(V);v[V.id]={x:de.x+(xe.x-q.x),y:de.y+(xe.y-q.y)},j=!0}}let P=14,W=30,Ne=V=>!_[V.id]&&Te.current.size>0&&!Te.current.has(V.id);e.forEach(V=>{!v[V.id]&&Ne(V)&&(v[V.id]=g(V))});let ke=e.filter(V=>v[V.id]&&Ne(V));if(ke.length){let V=new Set(ke.map(q=>q.id)),ue=[];e.forEach(q=>{if(!V.has(q.id)){let xe=v[q.id]??g(q);ue.push({x:xe.x,y:xe.y,w:Pa(q),h:Nn(q)})}});let Ge=(q,xe,de,Se)=>ue.some(je=>q<je.x+je.w+P&&q+de+P>je.x&&xe<je.y+je.h+W&&xe+Se+W>je.y);for(let q of ke){let xe=Pa(q),de=Nn(q),{x:Se,y:je}=v[q.id];if(Ge(Se,je,xe,de)){let Xt=!1;for(let Ji=1;Ji<=8&&!Xt;Ji++){let vt=(xe+P)*Ji,ia=(de+W)*Ji;for(let[nd,ad]of[[0,ia],[vt,0],[-vt,0],[vt,ia],[-vt,ia],[0,-ia],[vt,-ia],[-vt,-ia]])if(!Ge(Se+nd,je+ad,xe,de)){Se+=nd,je+=ad,Xt=!0;break}}v[q.id]={x:Se,y:je}}ue.push({x:Se,y:je,w:xe,h:de})}}return v},[e,t,_]),U=(0,ee.useCallback)(g=>wt[g?.id??""]??g?.position??{x:0,y:0},[wt]),T=(0,ee.useCallback)(()=>{if(!e.length)return null;let g=1/0,v=1/0,M=-1/0,C=-1/0;for(let j of e){let I=U(j),P=Pa(j),W=Nn(j);g=Math.min(g,I.x),v=Math.min(v,I.y),M=Math.max(M,I.x+P),C=Math.max(C,I.y+W)}return{minX:g,minY:v,maxX:M,maxY:C}},[e,U]),R=(0,ee.useCallback)(()=>{let g=T();if(!g)return;let v=r?.current?.getBoundingClientRect(),M=v&&v.width>0&&v.height>0?v.width/v.height:1200/700,C=70,j=g.maxX-g.minX+C*2,I=g.maxY-g.minY+C*2,P=Math.max(j,I*M),W=P/M;P=Math.min(Math.max(P,300),5e3),W=Math.min(Math.max(W,200),5e3);let Ne=(g.minX+g.maxX)/2,ke=(g.minY+g.maxY)/2;s({x:Ne-P/2,y:ke-W/2,w:P,h:W})},[T]),B=(0,ee.useRef)(R);B.current=R,(0,ee.useEffect)(()=>{let g=T();if(!g)return;(()=>{let M=o.current;return g.minX<M.x||g.minY<M.y||g.maxX>M.x+M.w||g.maxY>M.y+M.h})()&&B.current()},[e,T]);let F=(0,ee.useCallback)((g,v)=>{let M=r?.current;if(!M)return{x:0,y:0};let C=M.getBoundingClientRect(),j=u.w/(C?.width??1),I=u.h/(C?.height??1);return{x:u.x+(g-(C?.left??0))*j,y:u.y+(v-(C?.top??0))*I}},[u]),ge=(0,ee.useCallback)(g=>{b||(O(null),N(null),k(!0),f({x:g.clientX,y:g.clientY}))},[b]),Z=(0,ee.useCallback)(g=>{if(Le){let v=F(g.clientX,g.clientY);J(M=>{let C=[...M[Le.edgeId]??[]];return C[Le.idx]=v,{...M,[Le.edgeId]:C}});return}if(d&&!b){let v=r?.current;if(!v)return;let M=v.getBoundingClientRect(),C=u.w/(M?.width??1),j=u.h/(M?.height??1),I=(g.clientX-p.x)*C,P=(g.clientY-p.y)*j;s(W=>({...W,x:W.x-I,y:W.y-P})),f({x:g.clientX,y:g.clientY})}if(b){let v=F(g.clientX,g.clientY),M=v.x-L.x,C=v.y-L.y;Je.current=!0,e.forEach(j=>Te.current.add(j.id)),Y(j=>({...j,[b]:{x:M,y:C}})),i(b,M,C)}},[d,p,b,L,u,F,i,Le,e]),Be=(0,ee.useCallback)(()=>{if(b&&!Je.current){let g=b;O(v=>v===g?null:g),N(null)}k(!1),w(null),et(null)},[b]);(0,ee.useEffect)(()=>{let g=r.current;if(!g)return;let v=M=>{M.preventDefault(),M.stopPropagation();let C=Math.max(-60,Math.min(60,M.deltaMode===1?M.deltaY*20:M.deltaY)),j=Math.exp(C*7e-4),I=g.getBoundingClientRect(),P=(M.clientX-I.left)/(I.width||1),W=(M.clientY-I.top)/(I.height||1);s(Ne=>{let ke=Math.max(200,Math.min(5e3,Ne.w*j)),V=Math.max(200*(Ne.h/Ne.w),Math.min(5e3*(Ne.h/Ne.w),Ne.h*(ke/Ne.w))),ue=Ne.x+P*Ne.w,Ge=Ne.y+W*Ne.h;return{x:ue-P*ke,y:Ge-W*V,w:ke,h:V}})};return g.addEventListener("wheel",v,{passive:!1}),()=>g.removeEventListener("wheel",v)},[u]),(0,ee.useEffect)(()=>{let g=v=>{let M=v?.detail;if(!M)return;if(M.direction==="fit"){B.current();return}if(M.direction==="reset"){s({x:0,y:0,w:1200,h:700});return}let C=M.direction==="in"?.85:1.15;s(j=>({x:j.x,y:j.y,w:Math.max(200,Math.min(5e3,j.w*C)),h:Math.max(200,Math.min(5e3,j.h*C))}))};return window.addEventListener("pointer-viz-zoom",g),()=>window.removeEventListener("pointer-viz-zoom",g)},[]);let ye=(0,ee.useCallback)((g,v)=>{v.stopPropagation();let M=(e??[]).find(I=>I?.id===g);if(!M)return;let C=F(v.clientX,v.clientY),j=U(M);Je.current=!1,m({x:C.x-(j?.x??0),y:C.y-(j?.y??0)}),w(g)},[e,F,U]),lt={},Mn={};{let g={};(t??[]).forEach(v=>{let M=v?.targetId??"";g[M]=(g[M]??-1)+1,lt[v?.id??""]=g[M]}),(t??[]).forEach(v=>{Mn[v?.id??""]=(g[v?.targetId??""]??0)+1})}let te=(0,ee.useCallback)(g=>{let v=(e??[]).find(vt=>vt?.id===g?.sourceId),M=(e??[]).find(vt=>vt?.id===g?.targetId);if(!v||!M)return null;let C=U(v),j=U(M),I=Pa(v),P=Nn(v),W=Pa(M),Ne=Nn(M),ke=j.y>=C.y+P+20,V,ue,Ge;v?.type==="struct_node"?(V=C.x+I,ue=C.y+hb(v,g?.sourceField),Ge=0):ke?(V=C.x+I/2,ue=C.y+P,Ge=1):(V=C.x+I,ue=C.y+P/2,Ge=0);let q=lt[g?.id??""]??0,xe=Mn[g?.id??""]??1,de=(q-(xe-1)/2)*16,Se=C.y+P<=j.y+10,je,Xt,Ji;if(Se)je=j.x+W/2+Math.max(-W/2+14,Math.min(W/2-14,de)),Xt=j.y,Ji=1;else{let vt=M?.type==="struct_node"?Pn/2:Ne/2;je=j.x,Xt=j.y+vt+Math.max(-vt+8,Math.min(vt-8,de)),Ji=0}return{source:v,target:M,sp:C,tp:j,sw:I,sx:V,sy:ue,sdir:Ge,tx:je,ty:Xt,tdir:Ji}},[e,U,t]),bt=ee.default.useMemo(()=>{if(b||Le)return null;let g=(e??[]).map(M=>{let C=U(M);return{x:C.x,y:C.y,w:Pa(M),h:Nn(M)}}),v=[];(t??[]).forEach(M=>{if(K[M?.id??""]?.length||M?.selfLoop||M?.sourceId===M?.targetId)return;let C=te(M);C&&v.push({id:M.id,sx:C.sx,sy:C.sy,sdir:C.sdir,tx:C.tx,ty:C.ty,tdir:C.tdir})});try{return Ak(g,v)}catch{return null}},[e,t,_,K,b,Le]),wn=(0,ee.useCallback)(g=>{let v=te(g);return v?{s:{x:v.sx,y:v.sy},t:{x:v.tx,y:v.ty}}:null},[te]),Gt=(0,ee.useCallback)(g=>{let v=te(g);if(!v)return"";let M=K[g?.id??""];if(M&&M.length)return Wc([{x:v.sx,y:v.sy},...M,{x:v.tx,y:v.ty}],8);if(g?.selfLoop||v.source?.id===v.target?.id){let P=v.sp.x+v.sw/2,W=v.sp.y;return`M ${v.sx} ${v.sy} C ${v.sx+80} ${v.sy-30}, ${P+50} ${W-60}, ${P} ${W-2}`}let C=bt?.[g?.id??""];if(C&&C.length>=2)return Wc(C,10);let j=v.tx-v.sx,I=Math.max(40,Math.abs(j)*.4);return`M ${v.sx} ${v.sy} C ${v.sx+I} ${v.sy}, ${v.tx-I} ${v.ty}, ${v.tx} ${v.ty}`},[te,K,bt]),pt=(0,ee.useCallback)(g=>{let v=te(g);if(!v)return{x:0,y:0};let M=K[g?.id??""];if(M&&M.length){let j=[{x:v.sx,y:v.sy},...M,{x:v.tx,y:v.ty}],I=Math.floor((j.length-1)/2),P=j[I],W=j[I+1];return{x:(P.x+W.x)/2,y:(P.y+W.y)/2}}if(g?.selfLoop||v.source?.id===v.target?.id)return{x:v.sx+40,y:v.sy-45};let C=bt?.[g?.id??""];return C&&C.length>=2?Tk(C):{x:(v.sx+v.tx)/2,y:(v.sy+v.ty)/2}},[te,K,bt]),Qi=g=>g?.frame?.suspended&&(g?.type==="pointer"||g?.type==="double_pointer")?{bg:"#111827",border:Mt(g.frame.depth),text:Mt(g.frame.depth)}:g?.value==="NULL"||g?.isNull?{bg:"#7f1d1d",border:"#ef4444",text:"#fca5a5"}:g?.type==="struct_node"?{bg:"#134e4a",border:"#2dd4bf",text:"#99f6e4"}:g?.type==="double_pointer"?{bg:"#4a1d6e",border:"#a855f7",text:"#d8b4fe"}:g?.type==="pointer"?{bg:"#7c3a12",border:"#f59e0b",text:"#fde68a"}:{bg:"#1e3a5f",border:"#3b82f6",text:"#93c5fd"},ri=g=>{let v=re[g];return Qu.find(M=>M.hex===v)??Qu[0]},di=g=>a?.type==="node"&&a?.id===g,$=g=>a?.type==="edge"&&a?.id===g,ce=g=>!!(x&&g?.id===x||z&&(g?.sourceId===z||g?.targetId===z)),Lt=g=>{if(z&&z===g)return!0;if(x){let v=(t??[]).find(M=>M?.id===x);if(v&&(v.sourceId===g||v.targetId===g))return!0}return!1},Ot=(g,v)=>{if(b)return;let M=r?.current?.getBoundingClientRect();n({type:"node",id:g,position:{x:v.clientX-(M?.left??0),y:v.clientY-(M?.top??0)}})},Ei=(g,v)=>{v.stopPropagation(),O(null),N(M=>M===g?null:g)},Fu=(g,v,M)=>{M.stopPropagation(),pe(C=>({...C,[g]:v})),N(null)},or=(g,v,M,C=!1)=>{let j=K[g]??[],I=M!==void 0?M:j.length;J(P=>{let W=[...P[g]??[]];return W.splice(I,0,v),{...P,[g]:W}}),C&&et({edgeId:g,idx:I})},tl=(g,v)=>{J(M=>{let C=[...M[g]??[]];return C.splice(v,1),{...M,[g]:C}})},Wu=(g,v)=>{v.stopPropagation(),J(M=>{let C={...M};return delete C[g],C})},id=({cx:g,cy:v,color:M,edgeId:C})=>{let j=C&&x===C,P=(C?re[C]:void 0)??M;return(0,S.jsxs)("g",{style:{cursor:C?"pointer":"default"},children:[j&&(0,S.jsx)("circle",{cx:g,cy:v,r:Mk+5,fill:"none",stroke:"#fef08a",strokeWidth:"2"}),(0,S.jsx)("circle",{cx:g,cy:v,r:11,fill:"transparent",onMouseDown:C?W=>Ei(C,W):void 0}),(0,S.jsx)("circle",{cx:g,cy:v,r:Mk,fill:P,stroke:j?"#fef08a":"#fff",strokeWidth:j?2:1.5,pointerEvents:"none"})]})};return(0,S.jsxs)("div",{className:"relative w-full h-full bg-[#0a0f1a] overflow-hidden rounded-lg",children:[(0,S.jsxs)("svg",{ref:r,className:"w-full h-full cursor-grab active:cursor-grabbing",viewBox:`${u.x} ${u.y} ${u.w} ${u.h}`,onMouseDown:ge,onMouseMove:Z,onMouseUp:Be,onMouseLeave:Be,children:[(0,S.jsxs)("defs",{children:[(0,S.jsx)("pattern",{id:"gridSmall",width:"20",height:"20",patternUnits:"userSpaceOnUse",children:(0,S.jsx)("path",{d:"M 20 0 L 0 0 0 20",fill:"none",stroke:"#1a2332",strokeWidth:"0.5"})}),(0,S.jsxs)("pattern",{id:"gridLarge",width:"100",height:"100",patternUnits:"userSpaceOnUse",children:[(0,S.jsx)("rect",{width:"100",height:"100",fill:"url(#gridSmall)"}),(0,S.jsx)("path",{d:"M 100 0 L 0 0 0 100",fill:"none",stroke:"#1e293b",strokeWidth:"1"})]}),Qu.map(g=>(0,S.jsxs)(ee.default.Fragment,{children:[(0,S.jsx)("marker",{id:`arrowhead-${g.id}`,markerWidth:"12",markerHeight:"8",refX:"11",refY:"4",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 12 4, 0 8",fill:g.hex})}),(0,S.jsx)("marker",{id:`arrowheadHover-${g.id}`,markerWidth:"14",markerHeight:"10",refX:"13",refY:"5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 14 5, 0 10",fill:g.activeHex})})]},g.id)),(0,S.jsx)("marker",{id:"arrowhead-deleting",markerWidth:"13",markerHeight:"9",refX:"12",refY:"4.5",orient:"auto",markerUnits:"userSpaceOnUse",children:(0,S.jsx)("polygon",{points:"0 0, 13 4.5, 0 9",fill:"#f43f5e"})}),(0,S.jsxs)("filter",{id:"glow",children:[(0,S.jsx)("feGaussianBlur",{stdDeviation:"3",result:"blur"}),(0,S.jsxs)("feMerge",{children:[(0,S.jsx)("feMergeNode",{in:"blur"}),(0,S.jsx)("feMergeNode",{in:"SourceGraphic"})]})]}),(0,S.jsxs)("linearGradient",{id:"sheen",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,S.jsx)("stop",{offset:"0",stopColor:"#ffffff",stopOpacity:"0.16"}),(0,S.jsx)("stop",{offset:"1",stopColor:"#ffffff",stopOpacity:"0"})]}),(0,S.jsx)("filter",{id:"softShadow",x:"-20%",y:"-20%",width:"140%",height:"150%",children:(0,S.jsx)("feDropShadow",{dx:"0",dy:"5",stdDeviation:"5",floodColor:"#000000",floodOpacity:"0.55"})}),(0,S.jsxs)("filter",{id:"nodeGlow",children:[(0,S.jsx)("feGaussianBlur",{stdDeviation:"4",result:"blur"}),(0,S.jsxs)("feMerge",{children:[(0,S.jsx)("feMergeNode",{in:"blur"}),(0,S.jsx)("feMergeNode",{in:"SourceGraphic"})]})]})]}),(0,S.jsx)("rect",{x:"-5000",y:"-5000",width:"10000",height:"10000",fill:"url(#gridLarge)"}),(t??[]).map(g=>{let v=Gt(g);if(!v)return null;let M=g?.id??"",C=$(M)||ce(g),j=pt(g),I=g?.label&&g?.label!=="=",P=ri(M),W=!!g?.willBeDeleted,Ne=W?"#f43f5e":C?P.activeHex:P.hex,ke=W?"url(#arrowhead-deleting)":C?`url(#arrowheadHover-${P.id})`:`url(#arrowhead-${P.id})`;return(0,S.jsxs)("g",{children:[(0,S.jsx)("path",{d:v,fill:"none",stroke:"transparent",strokeWidth:"18",style:{cursor:"pointer"},onMouseDown:V=>V.stopPropagation(),onClick:V=>Ei(M,V),onDoubleClick:V=>{V.stopPropagation();let ue=F(V.clientX,V.clientY);or(M,ue),N(M)},onMouseEnter:V=>{let ue=r?.current?.getBoundingClientRect();n({type:"edge",id:M,position:{x:V.clientX-(ue?.left??0),y:V.clientY-(ue?.top??0)}})},onMouseLeave:()=>n(null)}),(0,S.jsx)("path",{d:v,fill:"none",stroke:Ne,strokeWidth:W?2.8:C?3:2.2,strokeDasharray:W?"5 4":C?"none":"8 4",markerEnd:ke,filter:C||W?"url(#glow)":"none",opacity:C||W?1:.9,className:"transition-all",pointerEvents:"none"}),I&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:j.x-g.label.length*3.4-4,y:j.y-9,width:g.label.length*6.8+8,height:"15",rx:"4",fill:"#0d1117",opacity:"0.88"}),(0,S.jsx)("text",{x:j.x,y:j.y+2,fill:W?"#fda4af":P.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",children:g.label})]}),W&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:j.x-36,y:j.y+(I?9:-8),width:"72",height:"15",rx:"4",fill:"#4c0519",stroke:"#f43f5e",strokeWidth:"1",opacity:"0.95"}),(0,S.jsx)("text",{x:j.x,y:j.y+(I?19.5:2.5),fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u2702 Silinecek"})]})]},M||"unknown")}),(e??[]).map(g=>{let v=Qi(g),M=di(g?.id??""),C=Lt(g?.id??""),j=M||C,I=U(g),P=I?.x??0,W=I?.y??0;if(g?.type==="struct_node"){let ke=g?.fields??[],V=Nn(g);return(0,S.jsxs)("g",{transform:`translate(${P}, ${W})`,onMouseDown:ue=>ye(g?.id??"",ue),onMouseEnter:ue=>Ot(g?.id??"",ue),onMouseLeave:()=>{b||n(null)},style:{cursor:b===g?.id?"grabbing":"pointer"},children:[(0,S.jsx)("rect",{width:at,height:V,rx:"12",ry:"12",fill:v.bg,stroke:j?"#fef08a":v.border,strokeWidth:j?3:2,filter:j?"url(#nodeGlow)":"url(#softShadow)"}),(0,S.jsx)("rect",{width:at,height:V,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),g?.willBeDeleted&&(0,S.jsx)("rect",{x:"-2",y:"-2",width:at+4,height:V+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),g?.memRegion&&(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:g.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:g.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"26",y:"-7",fill:g.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:g.memRegion==="heap"?"HEAP":"STACK"})]}),g?.willBeDeleted&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:at-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,S.jsx)("text",{x:at-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,S.jsx)("path",{d:`M 0 ${Pn} V 12 Q 0 0 12 0 H ${at-12} Q ${at} 0 ${at} 12 V ${Pn} Z`,fill:v.border,opacity:"0.22"}),(0,S.jsx)("rect",{x:"10",y:"8",width:Math.max(34,(g?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:v.border,opacity:"0.32"}),(0,S.jsx)("text",{x:10+Math.max(34,(g?.dataType??"").length*7.2+14)/2,y:"20",fill:v.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:g?.dataType??""}),(0,S.jsx)("text",{x:at-12,y:"20",fill:v.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.75",children:g?.address??""}),(0,S.jsxs)("text",{x:"12",y:"43",fill:"#fff",fontSize:"15",fontWeight:"bold",fontFamily:"monospace",children:[g?.name??"",g?.isNull?" = NULL":""]}),ke.map((ue,Ge)=>{let q=Pn+Ge*ea,xe=ue?.isPointer&&ue?.pointsTo?(t??[]).find(je=>je?.sourceId===g?.id&&je?.sourceField===ue?.name):null,de=ue?.isPointer?"":`${ue?.value??"?"}`,Se=Math.max(30,de.length*8+16);return(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"1",y:q,width:at-2,height:ea,fill:Ge%2===0?"#000000":"#ffffff",opacity:Ge%2===0?.16:.04}),(0,S.jsx)("line",{x1:"0",y1:q,x2:at,y2:q,stroke:v.border,strokeWidth:"0.6",opacity:"0.35"}),ue?.isPointer?(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"9",y:q+7,width:"16",height:"16",rx:"4",fill:"#92400e",stroke:"#f59e0b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"17",y:q+19,fill:"#fde68a",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"*"})]}):(0,S.jsx)("circle",{cx:"17",cy:q+ea/2,r:"5",fill:"#3b82f6",stroke:"#93c5fd",strokeWidth:"1"}),(0,S.jsx)("text",{x:"32",y:q+20,fill:"#e2e8f0",fontSize:"13",fontFamily:"monospace",children:ue?.name??""}),ue?.isPointer?ue?.pointsTo?(0,S.jsxs)(S.Fragment,{children:[(()=>{let je=wk(c,ue?.targetAddr,ue?.targetData),Xt=Math.max(44,je.length*6.8+14);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:at-18-Xt,y:q+6,width:Xt,height:"18",rx:"9",fill:"#164e63",stroke:"#22d3ee",strokeWidth:"1"}),(0,S.jsx)("text",{x:at-18-Xt/2,y:q+19,fill:"#a5f3fc",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:je})]})})(),(0,S.jsx)(id,{cx:at,cy:q+ea/2,color:v.border,edgeId:xe?.id??null})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:at-66,y:q+6,width:"54",height:"18",rx:"9",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,S.jsx)("text",{x:at-39,y:q+19,fill:"#fecaca",fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"NULL \u2205"})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:at-Se-12,y:q+5,width:Se,height:"20",rx:"6",fill:"#0f172a",stroke:"#475569",strokeWidth:"1"}),(0,S.jsx)("text",{x:at-12-Se/2,y:q+20,fill:"#ffffff",fontSize:"13",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:de})]})]},Ge)})]},g?.id??"unknown")}let Ne=g?.type==="pointer"||g?.type==="double_pointer"?(t??[]).find(ke=>ke?.sourceId===g?.id):null;return(0,S.jsxs)("g",{transform:`translate(${P}, ${W})`,onMouseDown:ke=>ye(g?.id??"",ke),onMouseEnter:ke=>Ot(g?.id??"",ke),onMouseLeave:()=>{b||n(null)},style:{cursor:b===g?.id?"grabbing":"pointer"},children:[(0,S.jsx)("rect",{width:ci,height:ur,rx:"12",ry:"12",fill:v.bg,stroke:j?"#fef08a":v.border,strokeWidth:j?3:2,filter:j?"url(#nodeGlow)":"url(#softShadow)"}),(0,S.jsx)("rect",{width:ci,height:ur,rx:"12",ry:"12",fill:"url(#sheen)",pointerEvents:"none"}),g?.willBeDeleted&&(0,S.jsx)("rect",{x:"-2",y:"-2",width:ci+4,height:ur+4,rx:"10",ry:"10",fill:"none",stroke:"#f43f5e",strokeWidth:"2.5",strokeDasharray:"6 3",pointerEvents:"none"}),g?.memRegion&&(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"0",y:"-18",width:"52",height:"15",rx:"4",fill:g.memRegion==="heap"?"#7c2d12":"#1e293b",stroke:g.memRegion==="heap"?"#f59e0b":"#64748b",strokeWidth:"1"}),(0,S.jsx)("text",{x:"26",y:"-7",fill:g.memRegion==="heap"?"#fbbf24":"#cbd5e1",fontSize:"9",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:g.memRegion==="heap"?"HEAP":"STACK"})]}),g?.willBeDeleted&&(0,S.jsxs)("g",{pointerEvents:"none",children:[(0,S.jsx)("rect",{x:ci-86,y:"-18",width:"86",height:"15",rx:"4",fill:"#881337",stroke:"#f43f5e",strokeWidth:"1"}),(0,S.jsx)("text",{x:ci-43,y:"-7",fill:"#fecdd3",fontSize:"8.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:"\u{1F5D1} S\u0130L\u0130NECEK"})]}),(0,S.jsx)("path",{d:`M 0 26 V 12 Q 0 0 12 0 H ${ci-12} Q ${ci} 0 ${ci} 12 V 26 Z`,fill:v.border,opacity:"0.22"}),(0,S.jsx)("rect",{x:"10",y:"5",width:Math.max(30,(g?.dataType??"").length*7.2+14),height:"17",rx:"8.5",fill:v.border,opacity:"0.32"}),(0,S.jsx)("text",{x:10+Math.max(30,(g?.dataType??"").length*7.2+14)/2,y:"17",fill:v.text,fontSize:"11",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:g?.dataType==="ptr"?"i\u015Faret\xE7i":g?.dataType??""}),(0,S.jsx)("text",{x:ci-12,y:"17",fill:v.text,fontSize:"10",fontFamily:"monospace",textAnchor:"end",opacity:"0.85",children:g?.frame?`${g.frame.label.replace("()","")}${g.frame.nth?" #"+g.frame.nth:""}${g.frame.suspended?" \u23F8":" \u25B6"}`:g?.address??""}),(0,S.jsx)("text",{x:"12",y:"50",fill:"#fff",fontSize:"16",fontWeight:"bold",fontFamily:"monospace",children:g?.name??""}),(()=>{let ke=g?.value==="NULL",V=g?.type==="pointer"||g?.type==="double_pointer",ue=ke?"NULL \u2205":V?c==="none"||!g?.targetAddr?"g\xF6steriyor \u2192":wk(c,g?.targetAddr,g?.targetData)+" \u2192":`${g?.value??"?"}`,Ge=Math.max(48,ue.length*8+16);return(0,S.jsxs)("g",{children:[(0,S.jsx)("rect",{x:"12",y:"58",width:Ge,height:"18",rx:"9",fill:ke?"#7f1d1d":V?"#164e63":"#0f172a",stroke:ke?"#ef4444":V?"#22d3ee":"#475569",strokeWidth:"1"}),(0,S.jsx)("text",{x:12+Ge/2,y:"71",fill:ke?"#fecaca":V?"#a5f3fc":"#fff",fontSize:"12",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",children:ue})]})})(),(g?.type==="pointer"||g?.type==="double_pointer")&&g?.value!=="NULL"&&(()=>{let ke=Ne?te(Ne):null;return(0,S.jsx)(id,{cx:ke?ke.sx-P:ci,cy:ke?ke.sy-W:ur/2,color:v.border,edgeId:Ne?.id??null})})()]},g?.id??"unknown")}),x&&(()=>{let g=(t??[]).find(q=>q?.id===x);if(!g)return null;let v=g.id,M=wn(g);if(!M)return null;let C=pt(g),j=K[v]??[],I=ri(v),P=[M.s,...j,M.t],W=P.slice(0,-1).map((q,xe)=>{let de=P[xe+1];return{x:(q.x+de.x)/2,y:(q.y+de.y)/2,insertIdx:xe}}),Ne=j.length>0,ke=Ne?216:144,V=30,ue=C.x-ke/2,Ge=C.y-44;return(0,S.jsxs)("g",{children:[W.map((q,xe)=>(0,S.jsxs)("g",{style:{cursor:"grab"},onMouseDown:de=>{de.button===0&&(de.stopPropagation(),or(v,{x:q.x,y:q.y},q.insertIdx,!0))},children:[(0,S.jsx)("circle",{cx:q.x,cy:q.y,r:"7",fill:"#0f172a",stroke:I.activeHex,strokeWidth:"2",strokeDasharray:"2 2"}),(0,S.jsx)("text",{x:q.x,y:q.y+3.5,fill:I.activeHex,fontSize:"10",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"+"})]},`seg-add-${xe}`)),j.map((q,xe)=>(0,S.jsxs)("g",{children:[(0,S.jsx)("circle",{cx:q.x,cy:q.y,r:"6.5",fill:I.hex,stroke:"#0a0f1a",strokeWidth:"2",style:{cursor:"move"},onMouseDown:de=>{de.button===0&&(de.stopPropagation(),et({edgeId:v,idx:xe}))},onDoubleClick:de=>{de.stopPropagation(),tl(v,xe)},onContextMenu:de=>{de.preventDefault(),de.stopPropagation(),tl(v,xe)}}),(0,S.jsxs)("g",{style:{cursor:"pointer"},onMouseDown:de=>{de.stopPropagation(),tl(v,xe)},onClick:de=>{de.stopPropagation()},children:[(0,S.jsx)("circle",{cx:q.x+11,cy:q.y-11,r:"7",fill:"#7f1d1d",stroke:"#f87171",strokeWidth:"1.5"}),(0,S.jsx)("text",{x:q.x+11,y:q.y-7.5,fill:"#fecaca",fontSize:"10",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"\xD7"})]})]},`wp-${xe}`)),(0,S.jsxs)("g",{transform:`translate(${ue}, ${Ge})`,onMouseDown:q=>q.stopPropagation(),onClick:q=>q.stopPropagation(),children:[(0,S.jsx)("rect",{x:"0",y:"0",width:ke,height:V,rx:"8",fill:"#0f172a",stroke:"#334155",strokeWidth:"1.5",opacity:"0.96"}),Qu.map((q,xe)=>{let de=18+xe*26,Se=V/2,je=I.hex===q.hex;return(0,S.jsxs)("g",{style:{cursor:"pointer"},onClick:Xt=>Fu(v,q.hex,Xt),children:[(0,S.jsx)("title",{children:q.label}),je&&(0,S.jsx)("circle",{cx:de,cy:Se,r:"10.5",fill:"none",stroke:"#ffffff",strokeWidth:"1.8"}),(0,S.jsx)("circle",{cx:de,cy:Se,r:"7.5",fill:q.hex,stroke:"#0a0f1a",strokeWidth:"1.5"})]},q.id)}),Ne&&(0,S.jsxs)("g",{style:{cursor:"pointer"},onClick:q=>Wu(v,q),children:[(0,S.jsx)("line",{x1:"142",y1:"6",x2:"142",y2:V-6,stroke:"#334155",strokeWidth:"1"}),(0,S.jsx)("rect",{x:"148",y:"5",width:"62",height:V-10,rx:"5",fill:"#7f1d1d",stroke:"#ef4444",strokeWidth:"1"}),(0,S.jsx)("text",{x:"179",y:"18.5",fill:"#fecaca",fontSize:"9.5",fontWeight:"bold",fontFamily:"monospace",textAnchor:"middle",pointerEvents:"none",children:"K\u0131r\u0131lma Sil"})]})]})]},`sel-overlay-${v}`)})()]}),Object.keys(_).length>0&&(0,S.jsx)("button",{onClick:()=>{Y({}),Te.current=new Set},className:"absolute top-3 right-3 flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded border border-amber-500/60 bg-[#0a0f1a]/90 text-amber-300 hover:bg-amber-500/15 select-none",title:"Elle ta\u015F\u0131d\u0131\u011F\u0131n\u0131z kutular\u0131 program\u0131n planl\u0131 yerle\u015Fimine geri al\u0131r",children:"\u21BA Planl\u0131 d\xFCzene d\xF6n"}),(0,S.jsxs)("div",{className:"absolute top-3 left-3 max-w-[340px] text-[11px] font-mono select-none",children:[(0,S.jsxs)("button",{onClick:()=>D(g=>!g),className:"flex items-center gap-1.5 px-2 py-1 rounded border border-slate-700 bg-[#0a0f1a]/90 text-slate-300 hover:bg-slate-800",title:y?"Bilgi penceresini gizle":"Renkler, i\u015Faret de\u011Feri ve kontroller",children:[(0,S.jsx)("span",{children:y?"\u25BE":"\u25B8"}),(0,S.jsx)("span",{children:"\u2139 Bilgi ve ayarlar"})]}),y&&(0,S.jsxs)("div",{className:"mt-1 rounded border border-slate-700 bg-[#0a0f1a]/95 px-2.5 py-2 space-y-2.5 shadow-lg",children:[(0,S.jsxs)("div",{children:[(0,S.jsx)("div",{className:"text-slate-500 mb-1",children:"Renkler"}),(0,S.jsxs)("div",{className:"flex flex-col gap-1",children:[(0,S.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#7c2d12",border:"1px solid #f59e0b"}}),(0,S.jsx)("span",{className:"text-amber-300",children:"HEAP (new ile)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#1e293b",border:"1px solid #64748b"}}),(0,S.jsx)("span",{className:"text-slate-300",children:"STACK (yerel/i\u015Faret\xE7i)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1.5",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#881337",border:"1px dashed #f43f5e"}}),(0,S.jsx)("span",{className:"text-rose-300",children:"S\u0130L\u0130NECEK (sonraki ad\u0131mda kalkacak)"})]}),(0,S.jsxs)("span",{className:"flex items-center gap-1.5",title:"\xC7a\u011Fr\u0131 zincirinde bekleyen (\u23F8) fonksiyonlar\u0131n i\u015Faret\xE7ileri zincirdeki renklerinde g\xF6r\xFCn\xFCr; \u25B6 \u015Fu an \xE7al\u0131\u015Fan fonksiyon",children:[(0,S.jsx)("span",{className:"inline-block w-2.5 h-2.5 rounded-sm flex-shrink-0",style:{background:"#111827",border:"1px solid #a78bfa"}}),(0,S.jsx)("span",{className:"text-violet-300",children:"\u23F8 bekleyen fonksiyonun i\u015Faret\xE7isi (zincir rengi)"})]})]})]}),(0,S.jsxs)("div",{title:"\u0130\u015Faret\xE7i alanlar\u0131nda hedefin ne g\xF6sterilece\u011Fi",children:[(0,S.jsx)("div",{className:"text-slate-500 mb-1",children:"\u0130\u015Faret de\u011Feri"}),(0,S.jsx)("div",{className:"flex items-center gap-1",children:[["none","Kapal\u0131"],["addr","Adres"],["addrdata","Adres+veri"]].map(([g,v])=>(0,S.jsx)("button",{onClick:()=>h(g),className:`px-2 py-0.5 rounded border ${c===g?"bg-cyan-700 border-cyan-400 text-white":"bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"}`,children:v},g))})]}),(0,S.jsxs)("div",{children:[(0,S.jsx)("div",{className:"text-slate-500 mb-1",children:"Kontroller"}),(0,S.jsxs)("div",{className:"text-slate-400 leading-snug space-y-0.5",children:[(0,S.jsx)("div",{children:"Tekerlek: Yak\u0131nla\u015Ft\u0131r \u2022 Bo\u015F alan\u0131 s\xFCr\xFCkle: Kayd\u0131r"}),(0,S.jsx)("div",{children:"Kutuyu s\xFCr\xFCkle: yerini de\u011Fi\u015Ftir (sa\u011F \xFCstte \u201CPlanl\u0131 d\xFCzene d\xF6n\u201D \xE7\u0131kar)"}),(0,S.jsx)("div",{children:"Oka 1. t\u0131k: 5 renk se\xE7ene\u011Fi & k\u0131r\u0131lma noktas\u0131 d\xFCzenle \u2022 2. t\u0131k / renk se\xE7imi: se\xE7imi bitir"}),(0,S.jsx)("div",{children:"Se\xE7ili ok: + tutamac\u0131 \xE7ek = k\u0131r\u0131lma ekle \u2022 K\u0131r\u0131lma \xFCst\xFCndeki \xD7 / \xE7ift t\u0131k / sa\u011F t\u0131k = sil"})]})]})]})]})]})}var ee,S,ci,ur,at,Pn,ea,Mk,Qu,Ck=Zt(()=>{"use strict";"use client";ee=Oe(pi());$c();Nk();S=Oe(nt()),ci=190,ur=80,at=220,Pn=52,ea=30,Mk=6;Qu=[{id:"amber",label:"Alt\u0131n Sar\u0131s\u0131",hex:"#facc15",activeHex:"#fef08a"},{id:"cyan",label:"Camg\xF6be\u011Fi",hex:"#22d3ee",activeHex:"#a5f3fc"},{id:"emerald",label:"Z\xFCmr\xFCt Ye\u015Fili",hex:"#34d399",activeHex:"#a7f3d0"},{id:"rose",label:"Mercan Pembe",hex:"#fb7185",activeHex:"#fecdd3"},{id:"purple",label:"Eflatun Mor",hex:"#c084fc",activeHex:"#e9d5ff"}]});function el(e,t){let i=e[t],n=t+1;for(;n<e.length&&e[n]!==i;)e[n]==="\\"&&n++,n++;return n+1}function yb(e,t){let i=0;for(let n=t;n<e.length;){let a=e[n];if(a==='"'||a==="'"){n=el(e,n);continue}if(a==="{")i++;else if(a==="}"&&(i--,i===0))return n;n++}return-1}function bb(e,t){let i=t-1;for(;i>=0&&e[i]===" ";)i--;if(i<0)return!1;let n=e[i];return n===")"?!0:!(n==="="||n===","||n==="{"||n==="]"||n==="("||!e.slice(0,i+1).match(/([A-Za-z_][A-Za-z0-9_]*)$/))}function vb(e){let t=[],i=0,n=0,a=0;for(let r=0;r<e.length;){let u=e[r];if(u==='"'||u==="'"){r=el(e,r);continue}if(u==="(")n++;else if(u===")")n--;else if(u==="{")a++;else if(u==="}"){if(a--,a===0&&n===0){let s=e.slice(r+1).trimStart();!/^(else|catch|while)\b/.test(s)&&!s.startsWith(";")&&(t.push(e.slice(i,r+1).trim()),i=r+1)}}else u===";"&&n===0&&a===0&&(t.push(e.slice(i,r+1).trim()),i=r+1);r++}let l=e.slice(i).trim();return l&&t.push(l),t.filter(Boolean)}function sr(e,t){e=e.trim();for(let i=0;i<e.length;){let n=e[i];if(n==='"'||n==="'"){i=el(e,i);continue}if(n==="{"){let a=yb(e,i);if(a<0)return[t+e];let l=e.slice(i+1,a).trim();if(bb(e,i)&&l.length>0){let r=e.slice(0,i).trimEnd(),u=e.slice(a+1).trim(),s=[t+r+" {"];for(let o of vb(l))s.push(...sr(o,t+Ic));if(u==="")s.push(t+"}");else if(u.startsWith(";")){s.push(t+"};");let o=u.slice(1).trim();o&&s.push(...sr(o,t))}else if(/^(else|catch|while)\b/.test(u)){let o=sr(u,t);s.push(t+"} "+o[0].trim(),...o.slice(1))}else s.push(t+"}",...sr(u,t));return s}i=a+1;continue}i++}return[t+e]}function Rk(e){for(let t=0;t<e.length;){let i=e[t];if(i==='"'||i==="'"){t=el(e,t);continue}if(i==="/"&&e[t+1]==="/")return t;t++}return-1}function xb(e,t){let i=0;for(let n=t;n<e.length;){let a=e[n];if(a==='"'||a==="'"){n=el(e,n);continue}if(a==="(")i++;else if(a===")"&&(i--,i===0))return n;n++}return-1}function Sb(e){let t=0;for(let i=0;i<e.length;){let n=e[i];if(n==='"'||n==="'"){i=el(e,i);continue}if(n==="(")t++;else if(n===")")t--;else if(n===";"&&t===0)return i;i++}return-1}function Pc(e,t){let i=e.replace(/^\}\s*/,""),n=e.slice(0,e.length-i.length),a=i.replace(/"(\\.|[^"\\])*"|'(\\.|[^'\\])*'/g,'""');if(a.includes("{")||a.includes("}"))return null;let l,r,u=/^(else\s+if|if|for|while)\b\s*\(/.exec(i);if(u){if(u[1]==="while"&&n)return null;let f=i.indexOf("(",u[1].length),b=xb(i,f);if(b<0)return null;l=i.slice(0,b+1),r=i.slice(b+1).trim()}else if(/^else\b/.test(i)&&!/^else\s+if\b/.test(i))l="else",r=i.slice(4).trim();else return null;if(r===""||r===";"||r.startsWith("//"))return null;let s=/^(if|for|while)\b\s*\(/.test(r)?Pc(r,t+Ic):null,o=[];if(o.push(t+n+l+" {"),s)return o.push(...s),o.push(t+"}"),o;let d=Sb(r);if(d<0)return null;let k=r.slice(0,d+1).trim(),p=r.slice(d+1).trim();if(o.push(t+Ic+k),p==="")o.push(t+"}");else if(/^else\b/.test(p)){let f=Pc(p,t)??[t+p];o.push(t+"} "+f[0].trim(),...f.slice(1))}else o.push(t+"}",t+p);return o}function Db(e){let t=[],i=[];for(let n of e.split(`
`)){let a=Rk(n),l=a>=0?n.slice(0,a):n,r=a>=0?n.slice(a):"",u=(l.match(/^\s*/)??[""])[0],s=l.trim(),o=s?Pc(s,u):null,d=o??[n];o&&r&&(d=[...o.slice(0,-1),o[o.length-1]+" "+r]),/^else\b/.test(s)&&t.length&&i[t.length-1]&&t[t.length-1].trim()==="}"&&(t[t.length-1]=t[t.length-1].replace(/\}\s*$/,"} "+d[0].trim()),i[t.length-1]=!1,d=d.slice(1)),d.forEach((k,p)=>{t.push(k),i.push(!!o&&p===d.length-1&&k.trim()==="}")})}return t.join(`
`)}function Ju(e){let t=[];for(let i of e.split(`
`)){let n=Rk(i),a=n>=0?i.slice(0,n):i,l=n>=0?i.slice(n):"",r=(a.match(/^\s*/)??[""])[0],u=a.trim();if(!u.includes("{")||!u.includes("}")||u.startsWith("#")){t.push(i);continue}let s=sr(u,r);if(s.length===1){t.push(i);continue}l&&(s[s.length-1]+=" "+l),t.push(...s)}return Db(t.join(`
`))}var Ic,ed=Zt(()=>{"use strict";Ic="    "});var Eb,Bk,Yk=Zt(()=>{"use strict";ed();Eb=[{name:"\u25B6 Dairesel Liste-1 (\xC7al\u0131\u015Ft\u0131r)",description:"Dairesel liste: ekle/yazdir/cikar + destructor \u2014 \xC7al\u0131\u015Ft\u0131r",code:`#include <iostream>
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
b->sonraki = nullptr;`}],Bk=Eb.map(e=>({...e,code:Ju(e.code)}))});var Uk={};il(Uk,{default:()=>_k});function _k({code:e,onCodeChange:t,errors:i,highlightLine:n,callerLines:a,callStack:l,readOnly:r,closing:u}){let[s,o]=(0,li.useState)(!1),[d,k]=(0,li.useState)(0),p=(0,li.useRef)(null),f=(0,li.useRef)(null),b=(0,li.useCallback)(y=>{t(y?.code??""),o(!1)},[t]),w=(i??[]).map(y=>y?.line??0),L=(e??"").split(`
`),m=a??[],c=l&&l.length>0?l[l.length-1]:null,h=(0,li.useCallback)(y=>{if(!y||!p.current)return;let E=p.current,D=(y-1)*Si;E.scrollTop=Math.max(0,D-E.clientHeight/2),k(E.scrollTop)},[]);return(0,li.useEffect)(()=>{if(!n||!p.current)return;let y=p.current,E=(n-1)*Si,D=y.scrollTop,z=D+y.clientHeight;(E<D+Si||E>z-Si*2)&&(y.scrollTop=Math.max(0,E-y.clientHeight/2),k(y.scrollTop))},[n]),(0,li.useEffect)(()=>{if(!r||!n||!f.current)return;let y=f.current,E=y.querySelector(`[data-ln="${n}"]`);if(!E)return;let D=E.offsetTop,z=D+E.offsetHeight;(D<y.scrollTop+Si||z>y.scrollTop+y.clientHeight-Si*3)&&(y.scrollTop=Math.max(0,D-y.clientHeight/2))},[n,r,l]),(0,G.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-r border-slate-800",children:[(0,G.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,G.jsxs)("div",{className:"flex items-center gap-2",children:[(0,G.jsx)(hk,{className:"w-4 h-4 text-cyan-400"}),(0,G.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Kod Edit\xF6r\xFC"}),r&&(0,G.jsxs)("span",{className:"flex items-center gap-1 text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded",children:[(0,G.jsx)(xk,{className:"w-3 h-3"})," \xC7al\u0131\u015Fma modu"]})]}),(0,G.jsxs)("div",{className:"relative",children:[(0,G.jsxs)("button",{onClick:()=>o(!s),className:"flex items-center gap-1 px-2 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors",children:[(0,G.jsx)(bk,{className:"w-3 h-3"}),"\xD6rnekler",(0,G.jsx)(Xu,{className:"w-3 h-3"})]}),s&&(0,G.jsx)("div",{className:"absolute right-0 top-full mt-1 w-60 max-h-80 overflow-auto bg-[#1c2333] border border-slate-700 rounded-lg shadow-xl z-50",children:(Bk??[]).map((y,E)=>(0,G.jsxs)("button",{onClick:()=>b(y),className:"block w-full text-left px-3 py-2 hover:bg-slate-700/50 transition-colors first:rounded-t-lg last:rounded-b-lg",children:[(0,G.jsx)("div",{className:"text-sm text-slate-200 font-medium",children:y?.name??""}),(0,G.jsx)("div",{className:"text-xs text-slate-500",children:y?.description??""})]},E))})]})]}),r&&c&&(0,G.jsxs)("div",{className:"px-2.5 py-1.5 bg-amber-950/35 border-b border-amber-700/40 flex flex-col gap-1",children:[(0,G.jsxs)("div",{className:"flex items-center justify-between gap-1 flex-wrap",children:[(0,G.jsxs)("button",{type:"button",onClick:()=>h(c.line),className:"flex items-center gap-1 text-[11px] font-mono hover:brightness-125 transition text-left",style:{color:Mt(l.length-1)},title:"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131ra gitmek i\xE7in t\u0131klay\u0131n",children:[(0,G.jsx)(yk,{className:"w-3 h-3 flex-shrink-0"}),(0,G.jsxs)("span",{children:[u?"Kapat\u0131l\u0131yor \u2014 d\xF6n\xFClecek sat\u0131r: ":"Ayr\u0131ld\u0131\u011F\u0131 sat\u0131r: ",(0,G.jsxs)("strong",{className:"underline",children:["Sat\u0131r ",c.line]})," (",c.fromFunc," \u2192 ",c.targetFunc,")",u?" \u23CE kapat\u0131l\u0131yor":""]})]}),n&&(0,G.jsxs)("button",{type:"button",onClick:()=>h(n),className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 transition-colors flex-shrink-0",title:"Aktif sat\u0131ra d\xF6n",children:["Aktif: S.",n]})]}),l&&l.length>1&&(0,G.jsxs)("div",{className:"flex flex-col text-[10px] font-mono text-slate-400 max-h-32 overflow-y-auto pr-1",children:[(0,G.jsx)("span",{className:"text-slate-500 mb-0.5",children:"\xC7a\u011Fr\u0131 zinciri (en \xFCstte ilk \xE7a\u011F\u0131ran):"}),l.map((y,E)=>(0,G.jsxs)("button",{type:"button",onClick:()=>h(y.line),className:"flex items-center gap-1 text-left hover:brightness-125 rounded px-1 py-[1px] border-l-2",style:{marginLeft:E*14,borderLeftColor:Mt(E),backgroundColor:Zi(Mt(E),.1)},title:`${y.fromFunc} i\xE7inde sat\u0131r ${y.line}: ${y.reason??y.targetFunc}`,children:[E>0&&(0,G.jsx)("span",{style:{color:Mt(E-1)},children:"\u21B3"}),(0,G.jsx)("span",{className:"font-bold",style:{color:Mt(E)},children:y.fromFunc}),(0,G.jsxs)("span",{className:"whitespace-nowrap",style:{color:Mt(E)},children:["sat\u0131r ",y.line]}),(0,G.jsx)("span",{className:"truncate max-w-[160px]",style:{color:Zi(Mt(E),.85)},children:y.reason??""}),(0,G.jsx)("span",{className:"whitespace-nowrap flex-shrink-0 font-bold",style:{color:Mt(E)},children:u&&E===l.length-1?"\u23CE kapat\u0131l\u0131yor":"\u2193"})]},E)),(0,G.jsxs)("button",{type:"button",onClick:()=>n&&h(n),className:"flex items-center gap-1 text-left rounded px-1 py-[1px] bg-cyan-500/10",style:{marginLeft:l.length*14},children:[(0,G.jsx)("span",{className:"text-cyan-400",children:"\u21B3"}),(0,G.jsx)("span",{className:"text-cyan-300 font-bold",children:l[l.length-1].targetFunc}),(0,G.jsxs)("span",{className:"text-slate-400",children:["\u015Fu an sat\u0131r ",n]})]})]})]}),r?(0,G.jsx)("div",{ref:f,className:"flex-1 relative overflow-auto bg-transparent font-mono text-sm leading-6 py-2",children:L.map((y,E)=>{let D=E+1,z=n===D,O=!z&&m.includes(D),x=O?(l??[]).reduce((J,re,pe)=>re.line===D?pe:J,-1):-1,N=x>=0?(l??[])[x]:null,_=O&&c?.line===D,Y=x>=0?Mt(x):"#f59e0b",K=O&&N?_&&u?`\u23CE ${x+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:_?`\u21B3 ${x+1}. \xE7a\u011Fr\u0131 \u2014 buradan ayr\u0131ld\u0131 \u2192 ${N.targetFunc}`:`\u21B3 ${x+1}. \xE7a\u011Fr\u0131 \u2192 ${N.targetFunc}`:null;return(0,G.jsxs)("div",{"data-ln":D,children:[(0,G.jsxs)("div",{className:"flex",style:{minHeight:Si},children:[(0,G.jsx)("div",{className:`text-right pr-2 text-xs w-10 flex-shrink-0 select-none ${z?"text-cyan-300 font-bold":O?"font-bold":"text-slate-600"}`,style:{lineHeight:`${Si}px`,...O?{color:Y}:{}},children:D}),(0,G.jsx)("div",{className:`flex-1 whitespace-pre pl-2 pr-2 border-l-2 ${z?"bg-cyan-500/20 border-cyan-400 text-slate-100":O?"text-slate-200":"border-transparent text-slate-300"}`,style:{lineHeight:`${Si}px`,...O?{backgroundColor:Zi(Y,_?.22:.12),borderLeftColor:Y}:{}},children:y||" "})]}),K&&(0,G.jsxs)("div",{className:"flex",style:{minHeight:22},children:[(0,G.jsx)("div",{className:"w-10 flex-shrink-0"}),(0,G.jsx)("div",{className:"flex-1 pl-2 border-l-2 flex items-center",style:{borderLeftColor:Y,backgroundColor:Zi(Y,.08)},children:(0,G.jsx)("span",{className:"text-[11px] font-mono px-2 py-0.5 rounded-sm whitespace-nowrap",style:{color:Y,background:Zi(Y,.15),border:`1px solid ${Zi(Y,.5)}`},children:K})})]})]},E)})}):(0,G.jsx)(G.Fragment,{children:(0,G.jsxs)("div",{className:"flex-1 relative overflow-hidden",children:[(0,G.jsx)("div",{className:"absolute left-0 top-0 right-0 p-2 pointer-events-none select-none",style:{transform:`translateY(${-d}px)`},children:L.map((y,E)=>{let D=E+1,z=w.includes(D),O=n===D,x=!O&&m.includes(D),N=x?(l??[]).reduce((J,re,pe)=>re.line===D?pe:J,-1):-1,_=N>=0?(l??[])[N]:null,Y=x&&c?.line===D,K=N>=0?Mt(N):"#f59e0b";return(0,G.jsxs)("div",{className:"flex items-center",style:{height:Si},children:[(0,G.jsx)("div",{className:`text-right pr-2 text-xs leading-6 w-8 flex-shrink-0 bg-[#0d1117] ${O?"text-cyan-300 font-bold":x?"font-bold":"text-slate-600"}`,style:!O&&x?{color:K}:void 0,children:D}),(0,G.jsx)("div",{className:`flex-1 h-6 rounded-sm flex items-center justify-end pr-2 ${O?"bg-cyan-500/20 border-l-2 border-cyan-400":x?"border-l-2":z?"bg-red-900/30 border-l-2 border-red-500":""}`,style:!O&&x?{backgroundColor:Zi(K,Y?.22:.12),borderLeftColor:K}:void 0,children:x&&_&&(0,G.jsx)("span",{className:"text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0d1117]/90 border shadow-sm",style:{color:K,borderColor:Zi(K,.6)},children:Y&&u?`\u23CE ${N+1}. \xE7a\u011Fr\u0131 kapat\u0131l\u0131yor`:`\u21B3 ${N+1}. \xE7a\u011Fr\u0131 \u2014 ${Y?`Buradan ayr\u0131ld\u0131 \u2192 ${_.targetFunc}`:`\u2192 ${_.targetFunc}`}`})})]},E)})}),(0,G.jsx)("textarea",{ref:p,value:e??"",onChange:y=>t(y?.target?.value??""),onScroll:y=>k(y.target.scrollTop),readOnly:r,wrap:"off",className:`w-full h-full p-2 pl-10 bg-transparent text-slate-300 caret-cyan-400 font-mono text-sm leading-6 resize-none outline-none relative whitespace-pre overflow-auto ${r?"cursor-default":""}`,spellCheck:!1,placeholder:`// C/C++ pointer kodu yaz\u0131n...
// \xD6rnek:
int x = 5;
int *p = &x;`})]})}),(i??[]).length>0&&(0,G.jsxs)("div",{className:"border-t border-slate-800 bg-red-950/30 max-h-32 overflow-auto",children:[(0,G.jsxs)("div",{className:"flex items-center gap-1 px-3 py-1 text-xs text-red-400",children:[(0,G.jsx)(Gu,{className:"w-3 h-3"}),"Hatalar (",(i??[]).length,")"]}),(i??[]).map((y,E)=>(0,G.jsxs)("div",{className:"px-3 py-1 text-xs text-red-300 font-mono",children:[(0,G.jsxs)("span",{className:"text-red-500",children:["Sat\u0131r ",y?.line??"?",":"]})," ",y?.message??"",(0,G.jsx)("span",{className:"text-red-700 ml-2",children:y?.code??""})]},E))]})]})}var li,G,Si,Hk=Zt(()=>{"use strict";"use client";li=Oe(pi());Yk();$c();rr();G=Oe(nt()),Si=24});var Kk,jk=Zt(()=>{"use strict";Kk=[{topic:"diziler",title:"Dizi parametresi: diziArttir(int* p, int boyut)",description:'Dizi fonksiyona verilirken kopyalanmaz; fonksiyon ilk eleman\u0131n adresini (p) al\u0131r. Bu y\xFCzden p[i]++ ana programdaki diziyi de\u011Fi\u015Ftirir. \xC7a\u011Fr\u0131 ad\u0131m\u0131nda "arg\xFCmanlar" sat\u0131r\u0131na ve dizi kutusunun de\u011Fi\u015Fen h\xFCcrelerine bak\u0131n.',expect:`Once: 2 3 4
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
}`},{topic:"avl",title:"AVL silme: minDeger / maxDeger ve d\xF6nd\xFCrme",description:"Silme \xF6nce BST gibi ilerler: silinecek d\xFC\u011F\xFCm bulunur. \xC7ocu\u011Fu olmayan ya da tek \xE7ocuklu d\xFC\u011F\xFCm kald\u0131r\u0131l\u0131r (delete) ve yerine \xE7ocu\u011Fu ba\u011Flan\u0131r. \u0130ki \xE7ocuklu d\xFC\u011F\xFCmde sa\u011F alt a\u011Fac\u0131n en k\xFC\xE7\xFC\u011F\xFC (minDeger) d\xFC\u011F\xFCme yaz\u0131l\u0131r ve o de\u011Fer sa\u011F alt a\u011Fa\xE7tan silinir. D\xF6n\xFC\u015F yolunda her d\xFC\u011F\xFCmde dengele() \xE7al\u0131\u015F\u0131r: 25 silinince k\xF6kte fark 2 olur ve sa\u011Fa d\xF6nd\xFCrme yap\u0131l\u0131r. minDeger / maxDeger en soldaki / en sa\u011Fdaki de\u011Feri bulur.",expect:`20 10 5 3 15 30 25 
3 30
10 5 3 20 15 30 
15 5 3 20 30 
15 5 20 
5 20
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

Dugum* dengele(Dugum* d) {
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

int minDeger(Dugum* d) {
    while (d->sol != 0) {
        d = d->sol;
    }
    return d->veri;
}

int maxDeger(Dugum* d) {
    while (d->sag != 0) {
        d = d->sag;
    }
    return d->veri;
}

Dugum* ekle(Dugum* d, int veri) {
    if (d == 0) return new Dugum(veri);
    if (veri < d->veri) d->sol = ekle(d->sol, veri);
    else if (veri > d->veri) d->sag = ekle(d->sag, veri);
    else return d;
    return dengele(d);
}

Dugum* sil(Dugum* d, int veri) {
    if (d == 0) return 0;
    if (veri < d->veri) {
        d->sol = sil(d->sol, veri);
    } else if (veri > d->veri) {
        d->sag = sil(d->sag, veri);
    } else {
        if (d->sol == 0) {
            Dugum* sagCocuk = d->sag;
            delete d;
            return sagCocuk;
        }
        if (d->sag == 0) {
            Dugum* solCocuk = d->sol;
            delete d;
            return solCocuk;
        }
        d->veri = minDeger(d->sag);
        d->sag = sil(d->sag, d->veri);
    }
    return dengele(d);
}

void preorder(Dugum* d) {
    if (d == 0) return;
    cout << d->veri << " ";
    preorder(d->sol);
    preorder(d->sag);
}

int main() {
    Dugum* kok = 0;
    kok = ekle(kok, 20);
    kok = ekle(kok, 10);
    kok = ekle(kok, 30);
    kok = ekle(kok, 5);
    kok = ekle(kok, 15);
    kok = ekle(kok, 25);
    kok = ekle(kok, 3);
    preorder(kok);
    cout << endl;
    cout << minDeger(kok) << " " << maxDeger(kok) << endl;
    kok = sil(kok, 25);
    preorder(kok);
    cout << endl;
    kok = sil(kok, 10);
    preorder(kok);
    cout << endl;
    kok = sil(kok, 3);
    kok = sil(kok, 30);
    preorder(kok);
    cout << endl;
    cout << minDeger(kok) << " " << maxDeger(kok) << endl;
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
}`}]});function qk(e){let t=e.toLocaleLowerCase("tr-TR");return t.includes("veri tipleri")?"veri":t.includes("bellek y\xF6netimi")?"bellek":t.includes("& ve *")?"pointer":t.includes("\xE7ift pointer")?"cift-pointer":t.includes("\xF6zyineleme")?"ozyineleme":t.includes("liste, statik")?"diziler":t.includes("tek y\xF6nl\xFC")?"tek":t.includes("\xE7ift y\xF6nl\xFC")?"cift":t.includes("y\u0131\u011F\u0131t")?"yigit":t.includes("kuyruk")?"kuyruk":t.includes("a\u011Fa\xE7 veri")?"agac":t.includes("ikili a\u011Fa\xE7")?"bst":t.includes("\xF6ncelikli")?"heap":t.includes("avl")?"avl":t.includes("genel a\u011Fa\xE7")?"huffman":t.includes("hash")?"hash":t.includes("\u015Fablon")?"sablon":null}var zb,Vk,Gk=Zt(()=>{"use strict";jk();ed();zb=[{topic:"veri",title:"Dizide do\u011Frusal arama",description:"Dizinin her eleman\u0131 tek tek kontrol edilir. En k\xF6t\xFC durumda n kar\u015F\u0131la\u015Ft\u0131rma yap\u0131l\u0131r: O(n). Ad\u0131mlarda d\xF6ng\xFC de\u011Fi\u015Fkeninin (i) ve bulunan indeksin nas\u0131l ilerledi\u011Fine bak\u0131n.",code:`#include <iostream>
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
}`}],Vk=[...zb,...Kk].map(e=>({...e,code:Ju(e.code)}))});var $k={};il($k,{default:()=>Zk});function Zk({isOpen:e,onToggle:t,onLoadExample:i}){let[n,a]=(0,Xk.useState)(0);return e?(0,he.jsxs)("div",{className:"flex flex-col h-full bg-[#0d1117] border-l border-slate-800 w-full overflow-hidden",children:[(0,he.jsxs)("div",{className:"flex items-center justify-between px-3 py-2 bg-[#161b22] border-b border-slate-800",children:[(0,he.jsxs)("div",{className:"flex items-center gap-2",children:[(0,he.jsx)(vk,{className:"w-4 h-4 text-cyan-400"}),(0,he.jsx)("span",{className:"text-sm font-semibold text-slate-200",children:"Pointer Rehberi"})]}),(0,he.jsx)("button",{onClick:t,className:"p-1 hover:bg-slate-700 rounded transition-colors",children:(0,he.jsx)(gk,{className:"w-4 h-4 text-slate-400"})})]}),(0,he.jsx)("div",{className:"flex-1 overflow-auto scrollbar-none",children:(Ab??[]).map((l,r)=>{let u=n===r;return(0,he.jsxs)("div",{className:"border-b border-slate-800/50",children:[(0,he.jsxs)("button",{onClick:()=>a(u?null:r),className:"flex items-center gap-2 w-full px-3 py-2.5 hover:bg-slate-800/50 transition-colors text-left",children:[(0,he.jsx)("span",{className:"text-base",children:l?.icon??""}),(0,he.jsx)("span",{className:"flex-1 text-sm font-medium text-slate-200",children:l?.title??""}),u?(0,he.jsx)(Xu,{className:"w-4 h-4 text-slate-500"}):(0,he.jsx)(kk,{className:"w-4 h-4 text-slate-500"})]}),u&&(0,he.jsxs)("div",{className:"px-3 pb-3",children:[(0,he.jsx)("div",{className:"text-[13px] text-slate-300 leading-relaxed whitespace-pre-line mb-3",children:l?.content??""}),(0,he.jsxs)("div",{className:"bg-[#161b22] rounded-lg border border-slate-800 overflow-hidden",children:[(0,he.jsx)("div",{className:"px-2 py-1 bg-slate-800/50 text-[11px] text-slate-500 font-mono",children:"\xD6rnek Kod"}),(0,he.jsx)("pre",{className:"px-2 py-2 text-[13px] font-mono text-cyan-300 leading-6 whitespace-pre-wrap",children:l?.codeExample??""})]}),(()=>{let s=qk(l?.title??""),o=s?Vk.filter(d=>d.topic===s):[];return o.length===0?null:(0,he.jsxs)("div",{className:"mt-3",children:[(0,he.jsxs)("div",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:["\xC7al\u0131\u015Ft\u0131r\u0131labilir \xF6rnekler (",o.length,")"]}),(0,he.jsx)("div",{className:"space-y-2",children:o.map((d,k)=>(0,he.jsxs)("div",{className:"rounded-lg border border-slate-800 bg-[#0d1117] p-2",children:[(0,he.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,he.jsx)("span",{className:"text-[13px] font-medium text-slate-100",children:d.title}),(0,he.jsxs)("button",{onClick:()=>i(d.code),className:"flex items-center gap-1 px-2 py-1 bg-emerald-900/30 hover:bg-emerald-900/50 text-emerald-300 text-[11px] rounded-md flex-shrink-0",title:"\xD6rne\u011Fi kod paneline y\xFCkle ve ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r",children:[(0,he.jsx)(Ia,{className:"w-3 h-3"})," Y\xFCkle ve \xE7al\u0131\u015Ft\u0131r"]})]}),(0,he.jsx)("p",{className:"text-[12px] text-slate-400 leading-relaxed mt-1",children:d.description})]},k))})]})})(),l?.visual&&(0,he.jsxs)("button",{onClick:()=>i(l?.codeExample??""),className:"flex items-center gap-1 mt-2 px-3 py-1.5 bg-cyan-900/30 hover:bg-cyan-900/50 text-cyan-400 text-xs rounded-md transition-colors w-full justify-center",children:[(0,he.jsx)(Ia,{className:"w-3 h-3"}),"Canvas'ta G\xF6ster"]})]})]},r)})})]}):(0,he.jsx)("button",{onClick:t,className:"absolute right-0 top-1/2 -translate-y-1/2 bg-[#161b22] border border-slate-700 border-r-0 rounded-l-lg px-1 py-6 hover:bg-slate-800 transition-colors z-30",title:"E\u011Fitim Paneli",children:(0,he.jsx)(Sk,{className:"w-4 h-4 text-cyan-400"})})}var Xk,he,Ab,Qk=Zt(()=>{"use strict";"use client";Xk=Oe(pi());rr();Gk();he=Oe(nt()),Ab=[{title:"\u{1F4D6} Nas\u0131l Kullan\u0131l\u0131r & Kod Yaz\u0131m Kurallar\u0131 (BA\u015ELA)",icon:"\u{1F680}",visual:!0,content:`Bu ara\xE7 \u0130K\u0130 FARKLI MODDA \xE7al\u0131\u015F\u0131r. Kodunuzda main() olup olmad\u0131\u011F\u0131na g\xF6re modu otomatik se\xE7er:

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
// topla<int>(2,5) ve topla<float>(5.0f,9.0f)`}]});var Fk={};il(Fk,{default:()=>Jk});function Jk({hoverInfo:e,nodes:t,edges:i}){if(!e)return null;let n=null;if(e.type==="node"){let a=(t??[]).find(l=>l?.id===e.id);if(!a)return null;if(a.type==="variable")n={title:`${a.dataType} ${a.name}`,description:`Bu bir ${a.dataType} de\u011Fi\u015Fkendir.`,details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,`Mevcut de\u011Feri: ${a.value}`,`Boyutu: ${a.dataType==="int"?"4":a.dataType==="char"?"1":"4"} byte`]};else if(a.type==="pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;a.value==="NULL"?n={title:`${a.dataType} ${a.name}`,description:"Bu bir NULL pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,"Hi\xE7bir ge\xE7erli adresi g\xF6stermez (NULL).","\u26A0\uFE0F Dereference edilmesi hataya neden olur!"]}:n={title:`${a.dataType} ${a.name}`,description:"Bu bir pointer de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} de\u011Fi\u015Fkenini g\xF6sterir.`:"",`Dereference ile de\u011Ferine ula\u015Fmak i\xE7in *${(a.name??"").replace(/^\*+/,"")} kullan\u0131l\u0131r.`,l?`*${(a.name??"").replace(/^\*+/,"")} = ${l.value}`:""].filter(Boolean)}}else if(a.type==="struct_node"){let l=a.fields??[],r=l.filter(o=>!o.isPointer),u=l.filter(o=>o.isPointer),s=[`Bellekte ${a.address} adresinde saklanan bir \u201C${a.structType??"struct"}\u201D d\xFC\u011F\xFCm\xFCd\xFCr.`];a.isNull?s.push("Bu d\xFC\u011F\xFCm \u015Fu an NULL (bo\u015F) \u2014 hi\xE7bir veri tutmaz."):(r.forEach(o=>s.push(`Veri alan\u0131 \u201C${o.name}\u201D = ${o.value}`)),u.forEach(o=>{if(o.pointsTo){let d=(t??[]).find(k=>k?.id===o.pointsTo);s.push(`\u201C${o.name}\u201D alan\u0131 \u2192 ${d?.name??"?"} d\xFC\u011F\xFCm\xFCn\xFC g\xF6sterir${d?.id===a.id?" (kendisini)":""}.`)}else s.push(`\u201C${o.name}\u201D alan\u0131 = NULL (hi\xE7bir d\xFC\u011F\xFCm\xFC g\xF6stermiyor).`)})),s.push(`${a.name}->alan ile alanlar\u0131na eri\u015Filir.`),n={title:`${a.structType??"struct"}* ${a.name}`,description:"Bu bir ba\u011Fl\u0131 liste d\xFC\u011F\xFCm\xFCd\xFCr (heap\u2019te new ile olu\u015Fturulmu\u015F bir yap\u0131).",details:s}}else if(a.type==="double_pointer"){let l=a.pointsTo?(t??[]).find(r=>r?.id===a.pointsTo):null;n={title:`${a.dataType} ${a.name}`,description:"Bu bir \xE7ift pointer (pointer to pointer) de\u011Fi\u015Fkenidir.",details:[`Bellekte ${a.address} adresinde saklan\u0131r.`,l?`${l.address} adresindeki ${l.name} pointer'\u0131n\u0131 g\xF6sterir.`:"","\u0130ki kez dereference edilerek as\u0131l de\u011Fere ula\u015F\u0131l\u0131r."].filter(Boolean)}}n&&a.willBeDeleted&&n.details.push(`\u{1F5D1} D\u0130KKAT: ${a.deleteReason??"Bu varl\u0131k bir sonraki ad\u0131mda silinerek ekrandan kalkacakt\u0131r."}`)}else if(e.type==="edge"){let a=(i??[]).find(o=>o?.id===e.id);if(!a)return null;let l=(t??[]).find(o=>o?.id===a.sourceId),r=(t??[]).find(o=>o?.id===a.targetId);if(!l||!r)return null;let u=(l.name??"").replace(/^\*+/,""),s=(r.name??"").replace(/^\*+/,"");if(a.label&&a.label!=="="&&l.type==="struct_node"){let o=l.id===r.id;n={title:`${u}->${a.label} \u2192 ${s}`,description:`Bu ok, ${u} d\xFC\u011F\xFCm\xFCn\xFCn \u201C${a.label}\u201D alan\u0131n\u0131n ${o?"kendisini":s+" d\xFC\u011F\xFCm\xFCn\xFC"} g\xF6sterdi\u011Fini belirtir.`,details:[`Yani ${u}->${a.label} = ${o?u:s} ili\u015Fkisidir.`,`\u201C${a.label}\u201D alan\u0131nda saklanan adres: ${r.address}`,o?"Bu, dairesel (circular) bir ba\u011Flant\u0131d\u0131r.":""].filter(Boolean)}}else n={title:`${u} \u2192 ${s}`,description:`Bu ok, ${u} pointer'\u0131n\u0131n ${s} de\u011Fi\u015Fkeninin adresini tuttu\u011Funu g\xF6sterir.`,details:[`Yani ${u} = &${s} ili\u015Fkisidir.`,`${u} i\xE7inde saklanan adres: ${r.address}`]};n&&a.willBeDeleted&&n.details.push(`\u2702 D\u0130KKAT: ${a.deleteReason??"Bu ba\u011Flant\u0131 oku bir sonraki ad\u0131mda kopacak veya silinecektir."}`)}return n?(0,$i.jsx)("div",{className:"absolute z-50 pointer-events-none",style:{left:Math.min((e?.position?.x??0)+12,typeof window<"u"?window.innerWidth-320:400),top:(e?.position?.y??0)+12},children:(0,$i.jsxs)("div",{className:"bg-[#1c2333] border border-slate-600 rounded-lg shadow-2xl p-3 max-w-[280px]",children:[(0,$i.jsx)("div",{className:"text-sm font-bold text-cyan-400 font-mono mb-1",children:n.title}),(0,$i.jsx)("div",{className:"text-xs text-slate-300 mb-2",children:n.description}),(n.details??[]).map((a,l)=>(0,$i.jsxs)("div",{className:"text-[11px] text-slate-400 leading-relaxed flex items-start gap-1",children:[(0,$i.jsx)("span",{className:"text-cyan-600 mt-0.5",children:"\u2022"}),(0,$i.jsx)("span",{children:a})]},l))]})}):null}var $i,Wk=Zt(()=>{"use strict";"use client";$i=Oe(nt())});var Pk={};il(Pk,{default:()=>Ik});function Ik({onAddVariable:e,onAddPointer:t,onClear:i,onZoomIn:n,onZoomOut:a,onReset:l,onFit:r}){return(0,ta.jsx)("div",{className:"flex items-center gap-1 px-2 py-1.5 bg-[#161b22] border-b border-slate-800",children:[{icon:sk,label:"De\u011Fi\u015Fken Ekle",onClick:e,color:"text-blue-400 hover:bg-blue-900/30"},{icon:ok,label:"Pointer Ekle",onClick:t,color:"text-amber-400 hover:bg-amber-900/30"},{icon:null,label:"sep1",onClick:()=>{},color:""},{icon:dk,label:"Yak\u0131nla\u015Ft\u0131r",onClick:n,color:"text-slate-400 hover:bg-slate-700"},{icon:fk,label:"Uzakla\u015Ft\u0131r",onClick:a,color:"text-slate-400 hover:bg-slate-700"},{icon:pk,label:"S\u0131\u011Fd\u0131r",onClick:r??(()=>{}),color:"text-emerald-400 hover:bg-emerald-900/30"},{icon:qu,label:"G\xF6r\xFCn\xFCm\xFC S\u0131f\u0131rla",onClick:l,color:"text-slate-400 hover:bg-slate-700"},{icon:null,label:"sep2",onClick:()=>{},color:""},{icon:mk,label:"Temizle",onClick:i,color:"text-red-400 hover:bg-red-900/30"}].map((s,o)=>{if(!s?.icon)return(0,ta.jsx)("div",{className:"w-px h-5 bg-slate-700 mx-1"},s?.label??o);let d=s.icon;return(0,ta.jsxs)("button",{onClick:s?.onClick,className:`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors ${s?.color??""}`,title:s?.label??"",children:[(0,ta.jsx)(d,{className:"w-3.5 h-3.5"}),(0,ta.jsx)("span",{className:"hidden sm:inline",children:s?.label??""})]},s?.label??o)})})}var ta,eh=Zt(()=>{"use strict";"use client";rr();ta=Oe(nt())});var ah=Oe(Jg());var ae=Oe(pi());var Fg="1.2.6";var Wg=[{v:"1.2.6",d:"2026-12-06",notes:["\xDCst \xE7ubu\u011Fa ad\u0131m \xE7ubu\u011Fu eklendi: ad\u0131mlarda ileri-geri sar\u0131l\u0131r, main() i\xE7indeki \xE7a\u011Fr\u0131lar\u0131n ba\u015Flad\u0131\u011F\u0131 yerler etiketle g\xF6sterilir","\xDCstteki tarih yaz\u0131s\u0131 kald\u0131r\u0131ld\u0131","AVL silme \xF6rne\u011Fi sadele\u015Ftirildi (yaprak / tek \xE7ocuk / iki \xE7ocuk durumlar\u0131 ayr\u0131)"]},{v:"1.2.5",d:"2026-12-06",notes:["Yeni \xF6rnek: AVL silme (minDeger / maxDeger, silme sonras\u0131 d\xF6nd\xFCrme)"]},{v:"1.2.4",d:"2026-12-05",notes:["\xC7a\u011Fr\u0131 sat\u0131r\u0131 hatas\u0131 d\xFCzeltildi: ayn\u0131 ifadedeki ikinci \xE7a\u011Fr\u0131 ve d\xF6ng\xFC ko\u015Fulundaki \xE7a\u011Fr\u0131lar art\u0131k kendi sat\u0131r\u0131nda g\xF6sterilir (yanl\u0131\u015F sat\u0131rda tak\u0131l\u0131p \xE7\u0131kma bitti)","return i\xE7indeki \xE7a\u011Fr\u0131larda gereksiz ek bekleme ad\u0131m\u0131 kald\u0131r\u0131ld\u0131","Sol \xFCstteki \xE7a\u011Fr\u0131 alan\u0131 yine i\xE7eri\u011Fine g\xF6re b\xFCy\xFCr/k\xFC\xE7\xFCl\xFCr; \xE7a\u011Fr\u0131 \xE7ubu\u011Fu her ad\u0131mda g\xF6r\xFCn\xFCr","Yeni testler: her \xC7A\u011ERI ad\u0131m\u0131 \xE7a\u011Fr\u0131n\u0131n yaz\u0131ld\u0131\u011F\u0131 sat\u0131rda olmal\u0131; bo\u015F sat\u0131rda durulmaz (ileride eklenecek \xF6rnekler otomatik denetlenir)"]},{v:"1.2.3",d:"2026-12-05",notes:["Ad\u0131mlar aras\u0131nda ge\xE7erken sol \xFCstteki \xE7a\u011Fr\u0131 bilgi alan\u0131 kay\u0131p geri gelmez; y\xFCksekli\u011Fi t\xFCm \xE7al\u0131\u015Ft\u0131rma i\xE7in sabit"]},{v:"1.2.2",d:"2026-12-05",notes:["Elle ta\u015F\u0131madan sonra gelen yeni y\u0131\u011F\u0131n i\u015Faret\xE7i kutular\u0131 art\u0131k di\u011Fer kutular\u0131n \xFCst\xFCne binmez"]},{v:"1.2.1",d:"2026-12-05",notes:["T\xFCm \xF6rneklerde (80 kod) s\xFCsl\xFCs\xFCz tek sat\u0131rl\u0131k if / else / for / while deyimleri de alt alta, s\xFCsl\xFC parantezle yaz\u0131l\u0131r"]},{v:"1.2.0",d:"2026-12-05",notes:["Renkler, i\u015Faret de\u011Feri ve kontroller tek birle\u015Fik, gizlenebilir \u201CBilgi ve ayarlar\u201D penceresinde","Kutular elle ta\u015F\u0131n\u0131nca \u201CPlanl\u0131 d\xFCzene d\xF6n\u201D d\xFC\u011Fmesi \xE7\u0131kar","S\xFCr\xFCm rozeti \xFCst men\xFCde"]},{v:"1.1.0",d:"2026-12-05",notes:["\xC7a\u011Fr\u0131 zinciri: her fonksiyon \xE7\u0131k\u0131\u015F\u0131 kendi ad\u0131m\u0131yla kapan\u0131r (hepsi birden de\u011Fil)","\xC7a\u011Fr\u0131 etiketi kodun alt\u0131nda ayr\u0131 \u015Ferit olarak g\xF6sterilir","\xD6rneklerde tek sat\u0131rl\u0131k bloklar alt alta yaz\u0131l\u0131r","Elle ta\u015F\u0131nan kutular\u0131n ba\u011Fl\u0131 yeni kutular\u0131, ta\u015F\u0131nan yere g\xF6re yerle\u015Fir","Koyu temal\u0131 kayd\u0131rma \xE7ubuklar\u0131"]},{v:"1.0.0",d:"2026-12-04",notes:["\u0130lk yay\u0131n: 68 haz\u0131r \xF6rnek, ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rma, \xE7a\u011Fr\u0131 zinciri renkleri"]}];var ai=Oe(pi()),Xi=Oe(nt());function lb(e){let t=[];return e.forEach((i,n)=>{if(!i.description.startsWith("\u21AA \xC7A\u011ERI")||(i.callStack?.length??0)!==0)return;let a=/^↪ ÇAĞRI: (.*?) → /.exec(i.description);t.push({idx:n,label:(a?a[1]:i.description).replace(/\s+/g," ")})}),t}var rb=5.6,ar=8;function Hc({steps:e,stepIdx:t,onSeek:i}){let n=(0,ai.useRef)(null),[a,l]=(0,ai.useState)(480),r=(0,ai.useRef)(!1),u=Math.max(1,e.length-1);(0,ai.useEffect)(()=>{let f=n.current;if(!f)return;let b=new ResizeObserver(()=>l(f.clientWidth));return b.observe(f),l(f.clientWidth),()=>b.disconnect()},[]);let s=(0,ai.useMemo)(()=>lb(e),[e]),o=f=>ar+f/u*Math.max(1,a-ar*2),d=(0,ai.useMemo)(()=>{let f=[-1e9,-1e9];return s.map(b=>{let w=b.label.length>16?b.label.slice(0,15)+"\u2026":b.label,L=w.length*rb+6,m=Math.min(Math.max(o(b.idx)-L/2,0),Math.max(0,a-L)),c=-1;for(let h of[0,1])if(m>f[h]+4){c=h;break}return c>=0&&(f[c]=m+L),{...b,text:w,left:m,row:c}})},[s,a,u]),k=f=>{let b=n.current.getBoundingClientRect(),w=f.clientX-b.left;for(let L of s)if(Math.abs(o(L.idx)-w)<=5)return L.idx;return Math.round(Math.min(1,Math.max(0,(w-ar)/Math.max(1,b.width-ar*2)))*u)},p=s.reduce((f,b)=>b.idx<=t?b.idx:f,-1);return(0,Xi.jsxs)("div",{ref:n,className:"relative h-[38px] select-none touch-none cursor-pointer",role:"slider","aria-label":"Ad\u0131m \xE7ubu\u011Fu","aria-valuemin":1,"aria-valuemax":e.length,"aria-valuenow":t+1,title:"T\u0131klay\u0131n ya da s\xFCr\xFCkleyin: ad\u0131mlarda ileri-geri gidin",onPointerDown:f=>{r.current=!0,f.currentTarget.setPointerCapture(f.pointerId),i(k(f))},onPointerMove:f=>{r.current&&i(k(f))},onPointerUp:()=>{r.current=!1},onPointerCancel:()=>{r.current=!1},children:[(0,Xi.jsx)("div",{className:"absolute left-2 right-2 top-[18px] h-[3px] rounded bg-slate-700/80"}),(0,Xi.jsx)("div",{className:"absolute left-2 top-[18px] h-[3px] rounded bg-cyan-500",style:{width:Math.max(0,o(t)-ar)}}),d.map(f=>(0,Xi.jsxs)(ai.default.Fragment,{children:[(0,Xi.jsx)("div",{className:`absolute top-[14px] w-[2px] h-[11px] rounded ${f.idx===p?"bg-amber-300":f.idx<=t?"bg-cyan-300":"bg-slate-400"}`,style:{left:o(f.idx)-1},title:`Ad\u0131m ${f.idx+1}: ${f.label}`}),f.row>=0&&(0,Xi.jsx)("span",{className:`absolute text-[9px] font-mono leading-none whitespace-nowrap ${f.idx===p?"text-amber-300":"text-slate-400"}`,style:{left:f.left,top:f.row===0?1:26},children:f.text})]},f.idx)),(0,Xi.jsx)("div",{className:"absolute top-[14px] w-[10px] h-[11px] rounded-sm bg-white shadow border border-cyan-400",style:{left:o(t)-5}})]})}var Kc=4096;function zn(){let e="0x"+Kc.toString(16).toUpperCase();return Kc+=4,e}function ub(e){if(!e||e.startsWith("//")||e.startsWith("#")||e.startsWith("/*")||e.startsWith("*")||e==="{"||e==="}"||e==="};"||e===")"||e==="(")return!0;let t=["using ","return","class ","struct ","public","private","protected","for","while","if","else","switch","do","cout","cin","std::","srand","rand","printf","scanf","break","continue","template","typedef","namespace","void ","bool ","const "];for(let i of t)if(e.startsWith(i))return!0;return!!(/\{\s*$/.test(e)||/^[A-Za-z_][\w:.]*\s*\(.*\)\s*;?\s*$/.test(e)&&!e.includes("=")&&!e.includes("new "))}function sb(e){let t="",i=0,n=e.length;for(;i<n;)if(e[i]==="/"&&e[i+1]==="/")for(;i<n&&e[i]!==`
`;)i++;else if(e[i]==="/"&&e[i+1]==="*"){for(i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&(t+=`
`),i++;i+=2}else t+=e[i],i++;return t}function ob(e){let t={},i=e.split(""),n=/struct\s+([A-Za-z_]\w*)\s*\{/g,a;for(;(a=n.exec(e))!==null;){let l=a[1]??"",r=n.lastIndex,u=1,s=r,o="";for(;s<e.length&&u>0;){let p=e[s]??"";if(p==="{")u++;else if(p==="}"&&(u--,u===0))break;o+=p,s++}let d=[];for(let p of o.split(/[\n;]/)){let f=p.trim();if(!f||f.includes("("))continue;let b=f.match(/^([A-Za-z_][\w:]*)\s*(\*?)\s*([A-Za-z_]\w*)$/);if(b){let w=b[1]??"",L=(b[2]??"")==="*",m=b[3]??"";d.push({name:m,isPointer:L,value:L?"":"?",pointsTo:null,structType:L?w:void 0})}}l&&(t[l]=d);let k=s;for(let p=a.index;p<=k&&p<i.length;p++)i[p]!==`
`&&(i[p]=" ")}return{schema:t,cleaned:i.join("")}}function cb(e){let t=e.split(""),i=/class\s+[A-Za-z_]\w*/g,n;for(;(n=i.exec(e))!==null;){let u=i.lastIndex;for(;u<e.length&&e[u]!=="{"&&e[u]!==";";)u++;if(e[u]!=="{")continue;let s=1,o=u+1;for(;o<e.length&&s>0;)e[o]==="{"?s++:e[o]==="}"&&s--,o++;for(let d=n.index;d<o&&d<t.length;d++)t[d]!==`
`&&(t[d]=" ")}let a=t.join(""),l=/\b(?:void|int|char|float|double|bool|long|short|auto|[A-Za-z_]\w*)\s*\**\s+([A-Za-z_]\w*)\s*\([^;{}]*\)\s*\{/g,r;for(;(r=l.exec(a))!==null;){let u=r[1]??"";if(u==="main"||u==="if"||u==="while"||u==="for"||u==="switch")continue;let s=l.lastIndex-1,o=1,d=s+1;for(;d<a.length&&o>0;)a[d]==="{"?o++:a[d]==="}"&&o--,d++;for(let k=r.index;k<d&&k<t.length;k++)t[k]!==`
`&&(t[k]=" ")}return t.join("")}function tk(e){Kc=4096;let t=[],i=[],n=[],a=sb(e??""),l=cb(a),{schema:r,cleaned:u}=ob(l),s=u.split(`
`),o={},d=0,k=0,p=220,f=160,b=80,w=80,L=3;function m(){let E={x:b+d*p,y:w+k*f};return d++,d>=L&&(d=0,k++),E}let c=0;function h(){let E={x:60+c%4*300,y:120+Math.floor(c/4)*240};return c++,E}function y(E,D){for(let z=i.length-1;z>=0;z--){let O=i[z];O&&O.sourceId===E&&(D===void 0||O.sourceField===D)&&i.splice(z,1)}}for(let E=0;E<s.length;E++){let D=(s[E]??"").trim();if(ub(D))continue;let z=D.match(/^(?:delete(?:\s*\[\s*\])?\s+([A-Za-z_]\w*)|free\s*\(\s*([A-Za-z_]\w*)\s*\))\s*;\s*$/);if(z){let U=(z[1]??z[2]??"").trim(),T=o[U];if(T){let R=T.id;delete o[U];let B=t.findIndex(F=>F.id===R);B!==-1&&t.splice(B,1);for(let F=i.length-1;F>=0;F--){let ge=i[F];ge&&(ge.sourceId===R||ge.targetId===R)&&i.splice(F,1)}for(let F of t)if(F.pointsTo===R&&(F.pointsTo=null,F.value="NULL",F.isNull=!0),F.fields)for(let ge of F.fields)ge.pointsTo===R&&(ge.pointsTo=null,ge.value="")}continue}let O=D.match(/^([A-Za-z_]\w*)\s*\*?\s*([A-Za-z_]\w*)\s*=\s*new\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*;\s*$/),x=D.match(/^([A-Za-z_]\w*)\s*\*\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),N=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),_=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),Y=D.match(/^([A-Za-z_]\w*)\s*->\s*([A-Za-z_]\w*)\s*=\s*(.+?)\s*;\s*$/),K=D.match(/^([A-Za-z_]\w*)\s*=\s*([A-Za-z_]\w*)\s*;\s*$/),J=D.match(/^(int|float|double|char|long|short|unsigned)\s+([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),re=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),pe=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*=\s*(NULL|nullptr|0)\s*;\s*$/),Le=D.match(/^(int|float|double|char|long|short)\s+\*\*([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),et=D.match(/^\*([a-zA-Z_]\w*)\s*=\s*(.+?)\s*;\s*$/),Je=D.match(/^([a-zA-Z_]\w*)\s*=\s*&([a-zA-Z_]\w*)\s*;\s*$/),Te=D.match(/^(int|float|double|char|long|short)\s+([a-zA-Z_]\w*)\s*;\s*$/),wt=D.match(/^(int|float|double|char|long|short)\s+\*([a-zA-Z_]\w*)\s*;\s*$/);if(O&&r[O[3]??""]){let U=O[2]??"",T=O[3]??"",R=(O[4]??"").trim(),B=R?R.split(",").map(lt=>lt.trim()):[],ge=(r[T]??[]).map(lt=>({...lt,value:lt.isPointer?"":"?",pointsTo:null})),Z=0;for(let lt of ge)!lt.isPointer&&Z<B.length&&(lt.value=B[Z]??"?",Z++);let Be=zn(),ye={id:`node_${U}`,name:U,type:"struct_node",dataType:`${T}*`,structType:T,value:"",address:Be,pointsTo:null,fields:ge,position:h()};t.push(ye),o[U]=ye;continue}if(x&&r[x[1]??""]){let U=x[1]??"",T=x[2]??"",B=(r[U]??[]).map(Z=>({...Z,value:Z.isPointer?"":"?",pointsTo:null})),F=zn(),ge={id:`node_${T}`,name:T,type:"struct_node",dataType:`${U}*`,structType:U,value:"NULL",address:F,pointsTo:null,fields:B,isNull:!0,position:h()};t.push(ge),o[T]=ge;continue}if(N){let U=N[1]??"",T=N[2]??"",R=o[U];if(!R||!R.fields){n.push({line:E+1,message:`'${U}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let B=R.fields.find(F=>F.name===T);B&&(B.pointsTo=null,B.value="",y(R.id,T));continue}if(_){let U=_[1]??"",T=_[2]??"",R=_[3]??"",B=o[U];if(!B||!B.fields){n.push({line:E+1,message:`'${U}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let F=B.fields.find(Z=>Z.name===T);if(!F){n.push({line:E+1,message:`'${U}' d\xFC\u011F\xFCm\xFCnde '${T}' alan\u0131 yok`,code:D});continue}let ge=o[R];if(F.isPointer){if(!ge){n.push({line:E+1,message:`'${R}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}F.pointsTo=ge.id,y(B.id,T),i.push({id:`edge_${U}_${T}_${R}`,sourceId:B.id,targetId:ge.id,label:T,sourceField:T,selfLoop:ge.id===B.id})}else F.value=R;continue}if(Y){let U=Y[1]??"",T=Y[2]??"",R=(Y[3]??"").trim(),B=o[U];if(!B||!B.fields){n.push({line:E+1,message:`'${U}' tan\u0131ml\u0131 bir d\xFC\u011F\xFCm de\u011Fil`,code:D});continue}let F=B.fields.find(ge=>ge.name===T);F&&!F.isPointer&&(F.value=R);continue}if(Le){let[,U,T,R]=Le;if(!U||!T||!R)continue;let B=o[R];if(!B){n.push({line:E+1,message:`'${R}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let F=zn(),ge={id:`node_${T}`,name:`**${T}`,type:"double_pointer",dataType:`${U}**`,value:B.address,address:F,pointsTo:B.id,position:m()};t.push(ge),o[T]=ge,i.push({id:`edge_${T}_${R}`,sourceId:ge.id,targetId:B.id});continue}if(pe){let[,U,T]=pe;if(!U||!T)continue;let R=zn(),B={id:`node_${T}`,name:`*${T}`,type:"pointer",dataType:`${U}*`,value:"NULL",address:R,pointsTo:null,position:m()};t.push(B),o[T]=B;continue}if(re){let[,U,T,R]=re;if(!U||!T||!R)continue;let B=o[R];if(!B){n.push({line:E+1,message:`'${R}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let F=zn(),ge={id:`node_${T}`,name:`*${T}`,type:"pointer",dataType:`${U}*`,value:B.address,address:F,pointsTo:B.id,position:m()};t.push(ge),o[T]=ge,i.push({id:`edge_${T}_${R}`,sourceId:ge.id,targetId:B.id});continue}if(J){let[,U,T,R]=J;if(!U||!T||R&&(R.includes("(")||/\bnew\b/.test(R)))continue;let B=zn(),F={id:`node_${T}`,name:T,type:"variable",dataType:U,value:R??"0",address:B,pointsTo:null,position:m()};t.push(F),o[T]=F;continue}if(Te){let[,U,T]=Te;if(!U||!T)continue;let R=zn(),B={id:`node_${T}`,name:T,type:"variable",dataType:U,value:"?",address:R,pointsTo:null,position:m()};t.push(B),o[T]=B;continue}if(wt){let[,U,T]=wt;if(!U||!T)continue;let R=zn(),B={id:`node_${T}`,name:`*${T}`,type:"pointer",dataType:`${U}*`,value:"?",address:R,pointsTo:null,position:m()};t.push(B),o[T]=B;continue}if(et){let[,U,T]=et;if(!U||!T)continue;let R=o[U];if(!R){n.push({line:E+1,message:`'${U}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}if(!R.pointsTo){n.push({line:E+1,message:`'${U}' hi\xE7bir yere i\u015Faret etmiyor`,code:D});continue}let B=t.find(F=>F.id===R.pointsTo);B&&(B.value=T.trim());continue}if(Je){let[,U,T]=Je;if(!U||!T)continue;let R=o[U];if(!R){n.push({line:E+1,message:`'${U}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}let B=o[T];if(!B){n.push({line:E+1,message:`'${T}' tan\u0131mlanmam\u0131\u015F`,code:D});continue}y(R.id),R.pointsTo=B.id,R.value=B.address,i.push({id:`edge_${U}_${T}`,sourceId:R.id,targetId:B.id});continue}if(K){let U=K[1]??"",T=K[2]??"",R=o[U],B=o[T];if(R&&B&&R.type==="struct_node"){y(R.id,"__self"),R.pointsTo=B.id,i.push({id:`edge_${U}_head_${T}`,sourceId:R.id,targetId:B.id,label:"=",sourceField:"__self",selfLoop:B.id===R.id});continue}continue}}return{nodes:t,edges:i,errors:n}}function jc(e,t){let i=[],n=new Set;for(let a of e??[])if(a?.type==="variable"){let l=a?.dataType??"int";i.push(`${l} ${a?.name??"x"} = ${a?.value??"0"};`),n.add(a?.id??"")}for(let a of e??[])if(a?.type==="pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int*").replace("*",""),r=(a?.name??"*p").replace("*","");if(a?.value==="NULL"||!a?.pointsTo)i.push(`${l} *${r} = NULL;`);else{let u=(e??[]).find(s=>s?.id===a?.pointsTo);if(u){let s=(u?.name??"").replace(/^\*+/,"");i.push(`${l} *${r} = &${s};`)}}n.add(a?.id??"")}for(let a of e??[])if(a?.type==="double_pointer"&&!n.has(a?.id??"")){let l=(a?.dataType??"int**").replace("**",""),r=(a?.name??"**pp").replace(/^\*+/,""),u=(e??[]).find(s=>s?.id===a?.pointsTo);if(u){let s=(u?.name??"").replace(/^\*+/,"");i.push(`${l} **${r} = &${s};`)}n.add(a?.id??"")}return i.join(`
`)}function db(e){let t="",i=0,n=e.length;for(;i<n;){let a=e[i],l=e[i+1];if(a==="/"&&l==="/")for(;i<n&&e[i]!==`
`;)t+=" ",i++;else if(a==="/"&&l==="*"){for(t+="  ",i+=2;i<n&&!(e[i]==="*"&&e[i+1]==="/");)t+=e[i]===`
`?`
`:" ",i++;i<n&&(t+="  ",i+=2)}else if(a==='"'||a==="'"){let r=a;for(t+=" ",i++;i<n&&e[i]!==r&&e[i]!==`
`;){if(e[i]==="\\"&&i+1<n){t+="  ",i+=2;continue}t+=" ",i++}i<n&&e[i]===r&&(t+=" ",i++)}else t+=a,i++}return t}function ik(e){let t=[];return db(e).split(`
`).forEach((n,a)=>{let l=a+1;if(/^\s*#/.test(n))return;let r=n.replace(/\bdelete\s*\[\s*\]/g,"         "),u=o=>t.push({line:l,message:o}),s=r.match(/\b(vector|list|stack|queue|deque|map|set|unordered_map|priority_queue|array)\s*</);s&&u(`STL konteyneri '${s[1]}' desteklenmiyor. Veri yap\u0131s\u0131n\u0131 struct/class ve pointer ile kurun.`),(/\bcin\s*>>/.test(r)||/\bgetline\s*\(/.test(r))&&u("'cin' (klavye girdisi) desteklenmiyor. De\u011Ferleri koda yaz\u0131n (\xF6r. int n = 5;)."),/\boperator\s*[^\s\w(]/.test(r)&&u("Operat\xF6r a\u015F\u0131r\u0131 y\xFCkleme ('operator<<', 'operator>' ...) desteklenmiyor. Ayn\u0131 i\u015Fi normal bir fonksiyonla yaz\u0131n."),/\bswitch\s*\(/.test(r)&&u("'switch' desteklenmiyor. if / else if kullan\u0131n."),/\bgoto\b/.test(r)&&u("'goto' desteklenmiyor."),/\b(class|struct)\s+\w+\s*:\s*(public|private|protected)\b/.test(r)&&u("Kal\u0131t\u0131m (inheritance) hen\xFCz desteklenmiyor. Her s\u0131n\u0131f\u0131 ba\u011F\u0131ms\u0131z yaz\u0131n.")}),t}function fb(e){let t=[],i=0,n=1,a=["->","==","!=","<=",">=","&&","||","++","--","<<",">>","::","+=","-=","*=","/=","%="];for(;i<e.length;){let l=e[i];if(l===`
`){n++,i++;continue}if(l===" "||l==="	"||l==="\r"){i++;continue}if(l==="/"&&e[i+1]==="/"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==="/"&&e[i+1]==="*"){for(i+=2;i<e.length&&!(e[i]==="*"&&e[i+1]==="/");)e[i]===`
`&&n++,i++;i+=2;continue}if(l==="#"){for(;i<e.length&&e[i]!==`
`;)i++;continue}if(l==='"'){let u="";for(i++;i<e.length&&e[i]!=='"';)e[i]==="\\"?(u+=e[i+1]==="n"?`
`:e[i+1]==="t"?"	":e[i+1],i+=2):(u+=e[i],i++);i++,t.push({type:"str",value:u,line:n});continue}if(l==="'"){let u="";for(i++;i<e.length&&e[i]!=="'";)e[i]==="\\"&&i+1<e.length?(u+={n:`
`,t:"	",0:"\0","\\":"\\","'":"'"}[e[i+1]]??e[i+1],i+=2):(u+=e[i],i++);i++,t.push({type:"num",value:String(u.charCodeAt(0)||0),line:n,chr:!0});continue}if(/[0-9]/.test(l)){let u="";for(;i<e.length&&/[0-9.]/.test(e[i]);)u+=e[i],i++;let s=u.includes(".");for(;i<e.length&&/[fFlLuU]/.test(e[i]);)i++;t.push({type:"num",value:u,line:n,flt:s});continue}if(/[A-Za-z_]/.test(l)){let u="";for(;i<e.length&&/[A-Za-z0-9_]/.test(e[i]);)u+=e[i],i++;t.push({type:"id",value:u,line:n});continue}let r=!1;for(let u of a)if(e.startsWith(u,i)){t.push({type:"op",value:u,line:n}),i+=u.length,r=!0;break}r||(t.push({type:"op",value:l,line:n}),i++)}return t.push({type:"op",value:"<EOF>",line:n}),t}var mb=new Set(["int","char","float","double","bool","void","long","short","unsigned","size_t","auto","string"]);function pb(e){let t=new Set,i=[];for(let a=0;a<e.length;a++){let l=e[a];if(l.type==="id"&&l.value==="template"&&e[a+1]?.value==="<"){let r=a+2;for(;r<e.length&&e[r].value!==">";)e[r].type==="id"&&e[r-1]&&(e[r-1].value==="typename"||e[r-1].value==="class")&&t.add(e[r].value),r++;a=r;continue}i.push(l)}let n=[];for(let a=0;a<i.length;a++){let l=i[a];if(l.type==="id"&&t.has(l.value)){n.push({...l,value:"int"});continue}if(l.type==="op"&&l.value==="<"&&n.length&&n[n.length-1].type==="id"){let r=i[a+1],u=i[a+2],s=i[a+3],o=d=>!!d&&d.type==="id"&&/^(int|char|float|double|bool|long|string|[A-Z]\w*)$/.test(d.value);if(o(r)&&u?.value===">"){a+=2;continue}if(o(r)&&u?.value==="*"&&s?.value===">"){a+=3;continue}}n.push(l)}return n}var Vc=class{constructor(t){this.p=0;this.typeNames=new Set(mb);this.classes={};this.funcs={};this.globals=[];this.toks=pb(t),t=this.toks;for(let i=0;i<t.length-1;i++)t[i].type==="id"&&(t[i].value==="class"||t[i].value==="struct")&&t[i+1].type==="id"&&this.typeNames.add(t[i+1].value)}peek(t=0){return this.toks[Math.min(this.p+t,this.toks.length-1)]}nx(){return this.toks[this.p++]}is(t){let i=this.peek();return i.value!==t?!1:/^[A-Za-z_]/.test(t)?i.type==="id":i.type==="op"}isId(){return this.peek().type==="id"}eat(t){if(!this.is(t))throw{line:this.peek().line,message:`'${t}' bekleniyordu, '${this.peek().value}' bulundu`};return this.nx()}atEnd(){return this.peek().value==="<EOF>"}isType(t){return this.typeNames.has(t)}parseProgram(){for(;!this.atEnd();)this.parseTopLevel();return{classes:this.classes,funcs:this.funcs,globals:this.globals}}parseTopLevel(){let t=this.peek();if(t.value===";"){this.nx();return}if(t.value==="using"||t.value==="typedef"||t.value==="extern"){for(;!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}if(t.value==="class"||t.value==="struct"){this.parseClass();return}this.parseFuncOrGlobal()}parseClass(){this.nx();let t=this.nx().value;this.typeNames.add(t),this.classes[t]||(this.classes[t]={name:t,fields:[],methods:{}});let i=this.classes[t];if(this.is(":"))for(;!this.is("{")&&!this.atEnd();)this.nx();for(this.eat("{");!this.is("}")&&!this.atEnd();){if(this.is("public")||this.is("private")||this.is("protected")){this.nx(),this.is(":")&&this.nx();continue}if(this.is(";")){this.nx();continue}if(this.is("~")){this.nx();let n=this.nx().value,a=this.parseFuncRest("~"+n,"void",!1);i.methods["~"+n]=a;continue}this.parseMember(i)}this.eat("}"),this.is(";")&&this.nx()}parseTypeSpec(){for(;this.is("const")||this.is("unsigned")||this.is("signed")||this.is("static")||this.is("virtual")||this.is("inline")||this.is("friend");)this.nx();this.is("std")&&this.peek(1).value==="::"&&(this.nx(),this.nx());let t=this.nx().value;for(;(t==="long"||t==="short")&&(this.is("long")||this.is("int")||this.is("double"));)this.nx();(t==="long"||t==="short")&&(t="int");let i=!1,n=!1;for(;this.is("*")||this.is("const");)this.is("*")&&(i=!0),this.nx();return this.is("&")&&(this.nx(),n=!0),{type:t,isPointer:i,isRef:n}}parseMember(t){let i=this.p,n=this.parseTypeSpec();if(n.type===t.name&&this.is("(")){let l=this.parseFuncRest(t.name,"void",!1);t.methods[t.name]=l;return}let a=this.nx().value;if(this.is("(")){let l=this.parseFuncRest(a,n.type,n.isPointer);t.methods[a]=l}else{let l=()=>{if(this.is("[")){this.nx();let u=this.parseExpr();return this.eat("]"),u}},r=(u,s)=>{let o=l();t.fields.push({name:u,isPointer:s||!!o,type:n.type,arr:o,elemPtr:s})};for(r(a,n.isPointer);this.is(",");){this.nx();let u=!1;for(;this.is("*");)u=!0,this.nx();let s=this.nx().value;r(s,u)}if(this.is("="))for(;!this.is(";")&&!this.atEnd();)this.nx();this.eat(";")}}parseFuncRest(t,i,n){this.eat("(");let a=[];for(;!this.is(")")&&!this.atEnd();){let u=this.parseTypeSpec(),s="";this.isId()&&(s=this.nx().value);let o=u.isPointer;for(;this.is("[");){for(this.nx();!this.is("]")&&!this.atEnd();)this.nx();this.eat("]"),o=!0}this.is("=")&&(this.nx(),this.parseAssign()),a.push({name:s,isPointer:o,type:u.type,isRef:u.isRef}),this.is(",")&&this.nx()}this.eat(")");let l;for(;this.is("const")||this.is(":");)if(this.is("const")&&this.nx(),this.is(":"))for(this.nx(),l=[];!this.is("{")&&!this.is(";")&&!this.atEnd();){let u=this.nx().value,s=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)s.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}l.push({name:u,args:s}),this.is(",")&&this.nx()}let r=null;return this.is("{")?r=this.parseBlock():this.is(";")&&this.nx(),{name:t,params:a,body:r,retType:i,inits:l}}parseFuncOrGlobal(){let t=this.parseTypeSpec();if(this.is("::")){this.nx();let a=t.type;if(this.classes[a]||(this.classes[a]={name:a,fields:[],methods:{}}),this.is("~")){this.nx();let r=this.nx().value;this.classes[a].methods["~"+r]=this.parseFuncRest("~"+r,"void",!1);return}let l=this.nx().value;this.classes[a].methods[l]=this.parseFuncRest(l,"void",!1);return}let i=this.nx().value,n=null;if(this.is("::")&&(this.nx(),n=i,i=this.nx().value),i==="~"){i=this.nx().value;let a=this.parseFuncRest("~"+i,"void",!1);n&&this.classes[n]&&(this.classes[n].methods["~"+i]=a);return}if(this.is("(")){let a=this.parseFuncRest(i,t.type,t.isPointer);n?(this.classes[n]||(this.classes[n]={name:n,fields:[],methods:{}}),this.classes[n].methods[i]=a):this.funcs[i]=a}else{let a,l;if(this.is("[")){this.nx();let r=null;this.is("]")||(r=this.parseExpr()),this.eat("]"),a={size:r}}if(this.is("="))if(this.nx(),this.is("{"))l=this.parseInitList();else{let r=this.parseAssign();for(this.globals.push({name:i,init:r,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx();return}for(this.globals.push({name:i,init:null,isPointer:t.isPointer,type:t.type,arr:a,initList:l});!this.is(";")&&!this.atEnd();)this.nx();this.is(";")&&this.nx()}}parseBlock(){let t=this.peek().line;this.eat("{");let i=[];for(;!this.is("}")&&!this.atEnd();)i.push(this.parseStatement());let n=this.peek().line;return this.eat("}"),{t:"block",stmts:i,line:t,endLine:n}}looksLikeDecl(){let t=this.peek();if(t.type!=="id"||!this.isType(t.value))return!1;let i=1;for(;this.peek(i).value==="*"||this.peek(i).value==="&";)i++;return this.peek(i).type==="id"}parseStatement(){let t=this.peek(),i=t.line;if(t.value===";")return this.nx(),{t:"empty",line:i};if(t.value==="{")return this.parseBlock();if(t.value==="if")return this.parseIf();if(t.value==="while")return this.parseWhile();if(t.value==="for")return this.parseFor();if(t.value==="do")return this.parseDoWhile();if(t.value==="return"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"return",e:a,line:i}}if(t.value==="break")return this.nx(),this.is(";")&&this.nx(),{t:"break",line:i};if(t.value==="continue")return this.nx(),this.is(";")&&this.nx(),{t:"continue",line:i};if(t.value==="delete"){this.nx();let a=!1;this.is("[")&&(this.nx(),this.eat("]"),a=!0);let l=this.parseExpr();return this.is(";")&&this.nx(),{t:"delete",e:l,line:i,arr:a}}if(t.value==="cout")return this.parseCout();if(t.value==="throw"){this.nx();let a=null;return this.is(";")||(a=this.parseExpr()),this.is(";")&&this.nx(),{t:"throw",e:a,line:i}}if(t.value==="try"){this.nx();let a=this.parseBlock(),l=[];for(;this.is("catch");){this.nx(),this.eat("(");let r="";for(;!this.is(")")&&!this.atEnd();){let u=this.nx();u.type==="id"&&this.is(")")&&(r=u.value)}this.eat(")"),l.push({name:r==="exception"||r==="int"||r==="string"||r==="out_of_range"?"":r,body:this.parseBlock()})}return{t:"try",body:a,catches:l,line:i}}if(this.looksLikeDecl())return this.parseVarDecl();let n=this.parseExpr();return this.is(";")&&this.nx(),{t:"exprstmt",e:n,line:i}}parseVarDecl(){let t=this.peek().line,i=this.parseTypeSpec(),n=[];for(;;){let a=i.isPointer;for(;this.is("*");)a=!0,this.nx();let l=this.nx().value,r=null,u=null,s=null,o=null;if(this.is("[")){this.nx();let d=null;this.is("]")||(d=this.parseExpr()),this.eat("]"),s={size:d}}if(this.is("="))this.nx(),this.is("{")?o=this.parseInitList():r=this.parseAssign();else if(this.is("(")){for(this.nx(),u=[];!this.is(")")&&!this.atEnd();)u.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}if(n.push({name:l,isPointer:a,init:r,ctorArgs:u,arr:s,initList:o,isRef:i.isRef}),this.is(",")){this.nx();continue}break}return this.is(";")&&this.nx(),{t:"vardecl",varType:i.type,decls:n,line:t}}parseInitList(){this.eat("{");let t=[];for(;!this.is("}")&&!this.atEnd();)t.push(this.parseAssign()),this.is(",")&&this.nx();return this.eat("}"),t}parseIf(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement(),a=null;return this.is("else")&&(this.nx(),a=this.parseStatement()),{t:"if",cond:i,then:n,els:a,line:t}}parseWhile(){let t=this.peek().line;this.nx(),this.eat("(");let i=this.parseExpr();this.eat(")");let n=this.parseStatement();return{t:"while",cond:i,body:n,line:t}}parseDoWhile(){let t=this.peek().line;this.nx();let i=this.parseStatement();this.eat("while"),this.eat("(");let n=this.parseExpr();return this.eat(")"),this.is(";")&&this.nx(),{t:"dowhile",body:i,cond:n,line:t}}parseFor(){let t=this.peek().line;this.nx(),this.eat("(");let i=null;this.is(";")||(this.looksLikeDecl()?i=this.parseVarDeclNoSemi():i={t:"exprstmt",e:this.parseExpr(),line:t}),this.eat(";");let n=null;this.is(";")||(n=this.parseExpr()),this.eat(";");let a=null;this.is(")")||(a=this.parseExpr()),this.eat(")");let l=this.parseStatement();return{t:"for",init:i,cond:n,update:a,body:l,line:t}}parseVarDeclNoSemi(){let t=this.peek().line,i=this.parseTypeSpec(),n=i.isPointer;for(;this.is("*");)n=!0,this.nx();let a=this.nx().value,l=null;return this.is("=")&&(this.nx(),l=this.parseAssign()),{t:"vardecl",varType:i.type,decls:[{name:a,isPointer:n,init:l,ctorArgs:null}],line:t}}parseCout(){let t=this.peek().line;this.nx();let i=[];for(;this.is("<<");)this.nx(),this.is("endl")?(this.nx(),i.push({t:"endl"})):i.push(this.parseAssign());return this.is(";")&&this.nx(),{t:"cout",parts:i,line:t}}parseExpr(){return this.parseAssign()}parseTernary(){let t=this.parseLogicOr();if(this.is("?")){this.nx();let i=this.parseAssign();this.eat(":");let n=this.parseAssign();return{t:"cond",c:t,a:i,b:n}}return t}parseAssign(){let t=this.parseTernary();if(["=","+=","-=","*=","/=","%="].includes(this.peek().value)){let i=this.nx().value,n=this.parseAssign();return{t:"assign",op:i,target:t,value:n}}return t}parseLogicOr(){let t=this.parseLogicAnd();for(;this.is("||");){this.nx();let i=this.parseLogicAnd();t={t:"bin",op:"||",l:t,r:i}}return t}parseLogicAnd(){let t=this.parseEquality();for(;this.is("&&");){this.nx();let i=this.parseEquality();t={t:"bin",op:"&&",l:t,r:i}}return t}parseEquality(){let t=this.parseRel();for(;this.is("==")||this.is("!=");){let i=this.nx().value,n=this.parseRel();t={t:"bin",op:i,l:t,r:n}}return t}parseRel(){let t=this.parseAdd();for(;this.is("<")||this.is(">")||this.is("<=")||this.is(">=");){let i=this.nx().value,n=this.parseAdd();t={t:"bin",op:i,l:t,r:n}}return t}parseAdd(){let t=this.parseMul();for(;this.is("+")||this.is("-");){let i=this.nx().value,n=this.parseMul();t={t:"bin",op:i,l:t,r:n}}return t}parseMul(){let t=this.parseUnary();for(;this.is("*")||this.is("/")||this.is("%");){let i=this.nx().value,n=this.parseUnary();t={t:"bin",op:i,l:t,r:n}}return t}parseUnary(){if(this.is("!")||this.is("-")||this.is("*")||this.is("&")){let t=this.nx().value,i=this.parseUnary();return{t:"unary",op:t,e:i,prefix:!0}}if(this.is("++")||this.is("--")){let t=this.nx().value,i=this.parseUnary();return{t:"incdec",op:t,e:i,prefix:!0}}return this.parsePostfix()}parsePostfix(){let t=this.parsePrimary();for(;;)if(this.is("->")||this.is(".")){let i=this.nx().value==="->",n=this.nx().value;t={t:"member",obj:t,arrow:i,name:n}}else if(this.is("(")){this.nx();let i=[];for(;!this.is(")")&&!this.atEnd();)i.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")"),t={t:"call",callee:t,args:i}}else if(this.is("[")){this.nx();let i=this.parseExpr();this.eat("]"),t={t:"index",obj:t,idx:i}}else if(this.is("++")||this.is("--"))t={t:"incdec",op:this.nx().value,e:t,prefix:!1};else break;return t}parsePrimary(){let t=this.peek();if(t.value==="("&&this.peek(1).type==="id"&&["int","char","double","float","bool","long"].includes(this.peek(1).value)&&this.peek(2).value===")"){this.nx();let i=this.nx().value;this.nx();let n=this.parseUnary();return{t:"cast",type:i,e:n}}if(t.value==="("){this.nx();let i=this.parseExpr();return this.eat(")"),i}if(t.type==="num")return this.nx(),{t:"num",v:parseFloat(t.value),c:!!t.chr,d:!!t.flt};if(t.type==="str")return this.nx(),{t:"str",v:t.value};if(t.value==="new"){for(this.nx();this.is("const")||this.is("unsigned");)this.nx();let i=this.nx().value,n=!1;for(;this.is("*");)this.nx(),n=!0;if(this.is("[")){this.nx();let l=null;this.is("]")||(l=this.parseExpr()),this.eat("]");let r=null;return this.is("{")&&(r=this.parseInitList()),{t:"newarr",typeName:i,size:l,initList:r,elemPtr:n}}let a=[];if(this.is("(")){for(this.nx();!this.is(")")&&!this.atEnd();)a.push(this.parseAssign()),this.is(",")&&this.nx();this.eat(")")}return{t:"new",typeName:i,args:a}}if(t.value==="nullptr"||t.value==="NULL")return this.nx(),{t:"null"};if(t.value==="true")return this.nx(),{t:"num",v:1};if(t.value==="false")return this.nx(),{t:"num",v:0};if(t.value==="this")return this.nx(),{t:"this"};if(t.type==="id")return this.nx(),t.value==="std"&&this.is("::")?(this.nx(),{t:"id",name:this.nx().value}):{t:"id",name:t.value};throw{line:t.line,message:`beklenmeyen ifade: '${t.value}'`}}},X=(e,t,i)=>t||i?{k:"int",v:e,...t?{c:!0}:{},...i?{d:!0}:{}}:{k:"int",v:e},Wn={k:"ptr",target:null};function xi(e){return e.k==="int"?e.v!==0:e.k==="str"?e.v.length>0:e.k==="ptr"?e.target!==null:e.k==="obj"}function Ke(e){return e.k==="int"?e.v:e.k==="ptr"?e.target===null?0:e.target:0}var lr=class{constructor(t){this.val=t}},Ja=class{constructor(t,i){this.val=t,this.line=i}},Fa=class{},Wa=class{},gb=1500,qc=class{constructor(t,i,n=[]){this.heap={};this.globalScope={};this.objCounter=0;this.slotCount=0;this.scopeCounter=0;this.steps=[];this.output="";this.lastLine=1;this.curStmtLine=1;this.stack=[];this.globalDecls=[];this.classes=t,this.funcs=i,this.globalDecls=n}get frame(){return this.stack[this.stack.length-1]}newObj(t,i,n){let a=++this.objCounter,l="0x"+(4096+a*32).toString(16).toUpperCase(),r={id:a,typeName:t,fields:{},rendered:i,address:l,order:a,onHeap:n};i&&(r.slot=this.slotCount++);let u=this.classes[t];if(this.heap[a]=r,u)for(let s of u.fields)if(s.arr){let o=Ke(this.evalExpr(s.arr)),d=this.newArrObj(s.type,o,!!s.elemPtr,n);r.fields[s.name]={k:"ptr",target:d.id},(r.owned??=[]).push(d.id)}else r.fields[s.name]=s.isPointer?{k:"ptr",target:null}:this.coerceType(s.type,X(0));return r}newArrObj(t,i,n,a){let l=this.newObj(`${t}${n?"*":""}[${i}]`,!0,a);l.isArr=!0;for(let r=0;r<i;r++)l.fields[String(r)]=n?{k:"ptr",target:null}:X(0);return l}clearRefsToDeletedObj(t){for(let i of Object.values(this.heap))for(let n of Object.keys(i.fields)){let a=i.fields[n];a&&a.k==="ptr"&&a.target===t&&(i.fields[n]=Wn)}for(let i of this.stack)for(let n of i.scopes)for(let a of Object.keys(n)){let l=n[a];l&&l.k==="ptr"&&l.target===t&&(n[a]=Wn)}}pushScope(){this.frame.scopes.push({}),this.frame.scopeIds.push(++this.scopeCounter)}popScope(){this.frame.scopes.pop(),this.frame.scopeIds.pop()}runScopeDestructors(t){if(!t)return;let i=Object.keys(t).reverse();for(let n of i){let a=t[n];if(a&&a.k==="alias"){let l=this.heap[a.box];l&&l.isBox&&l.ownerScope===t&&(delete this.heap[l.id],this.clearRefsToDeletedObj(l.id))}if(a&&a.k==="obj"){let l=this.heap[a.target];l&&l.ownerScope===t&&this.destroyObj(l,this.curStmtLine||this.lastLine,`~${l.typeName}() (${n} kapsam sonu y\u0131k\u0131c\u0131)`)}delete t[n]}}declareVar(t,i){this.frame.scopes[this.frame.scopes.length-1][t]=i}findVarScope(t){let i=this.frame;for(let n=i.scopes.length-1;n>=0;n--)if(t in i.scopes[n])return i.scopes[n];return null}getVar(t){let i=this.findVarScope(t);if(i){let a=i[t];return a.k==="alias"?this.aliasGet(a):a}let n=this.frame;if(n.thisId!==null){let a=this.heap[n.thisId];if(a&&t in a.fields)return a.fields[t]}if(t in this.globalScope){let a=this.globalScope[t];return a.k==="alias"?this.aliasGet(a):a}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}setVar(t,i){let n=this.findVarScope(t);if(n){let l=n[t];l.k==="alias"?this.aliasSet(l,i):n[t]=i;return}let a=this.frame;if(a.thisId!==null){let l=this.heap[a.thisId];if(l&&t in l.fields){l.fields[t]=i;return}}if(t in this.globalScope){let l=this.globalScope[t];l.k==="alias"?this.aliasSet(l,i):this.globalScope[t]=i;return}throw{line:0,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}step(t,i){if(this.steps.length>=gb)throw{line:t,message:"Ad\u0131m limiti a\u015F\u0131ld\u0131 \u2014 olas\u0131 sonsuz d\xF6ng\xFC. D\xF6ng\xFC ko\u015Fulunuzu kontrol edin."};this.frame&&(this.frame.hasOwnStepAtEnd=!0);let n=this.snapshot(),a="",l=null,r=this.frame;if(r&&r.thisId!==null&&(l=this.heap[r.thisId]??null),!l)for(let d=this.stack.length-1;d>=0;d--){let k=this.stack[d];for(let p=k.scopes.length-1;p>=0;p--){let f=k.scopes[p];for(let b of Object.keys(f)){let w=f[b];if(w&&w.k==="obj"&&this.heap[w.target]){l=this.heap[w.target];break}}if(l)break}if(l)break}if(l){for(let d of Object.keys(l.fields))if(/say|count|boyut|size|adet/i.test(d)){let k=l.fields[d];k&&k.k==="int"&&(a=`${d} = ${k.v}`)}}let u=[];for(let d=1;d<this.stack.length;d++){let k=this.stack[d].caller;k&&k.line>0&&u.push(k)}let s=Array.from(new Set(u.map(d=>d.line))),o=[];this.stack.forEach(d=>d.scopes.forEach(k=>Object.keys(k).forEach(p=>{let f=k[p];o.push({name:p,fn:d.funcLabel??"main()",type:this.typeOfVal(f),value:this.varDisplay(f)})}))),this.steps.push({line:t,description:i,nodes:n.nodes,edges:n.edges,output:this.output,counter:a,callerLines:s,callStack:u,vars:o}),this.lastLine=t,this.curStmtLine=t}tinfo(t){if(t.k!=="ptr"||t.target===null)return{};let i=this.heap[t.target];if(!i)return{};let n=this.addrStr(t),a;if(i.isBox)a=this.fieldDisplay(i.fields[Object.keys(i.fields)[0]]);else if(i.isArr){let l=i.fields[String(t.off??0)];l&&l.k!=="ptr"&&(a=this.fieldDisplay(l))}else for(let l of Object.keys(i.fields)){let r=i.fields[l];if(r.k!=="ptr"){a=this.fieldDisplay(r);break}}return{addr:n,data:a}}snapshot(){let t=[],i=[],n=Object.values(this.heap).filter(x=>x.rendered&&!x.pending).sort((x,N)=>x.order-N.order),a={};n.forEach(x=>{a[x.id]="obj_"+x.id});let l=300,r=250,u=320,s=70,o=4,d=["sol","izq","left"],k=["sag","der","right"],p=(x,N)=>{for(let _ of N){let Y=x.fields[_];if(Y&&Y.k==="ptr"&&Y.target!==null){let K=this.heap[Y.target];if(K&&K.rendered)return K}}return null},f=n.filter(x=>[...d,...k].some(N=>N in x.fields)),b={};if(f.length){let x=new Set;f.forEach(K=>{[p(K,d),p(K,k)].forEach(J=>{J&&x.add(J.id)})});let N=new Set,_=0,Y=(K,J)=>{if(N.has(K.id))return;N.add(K.id);let re=p(K,d),pe=p(K,k);re&&Y(re,J+1),b[K.id]={x:70+_*250,y:320+J*190},_++,pe&&Y(pe,J+1)};f.filter(K=>!x.has(K.id)).forEach(K=>Y(K,0))}n.forEach((x,N)=>{let _=a[x.id],Y=this.classes[x.typeName],J=(Y?Y.fields.map(Je=>Je.name):Object.keys(x.fields)).map(Je=>{let Te=x.fields[Je];if(Te&&Te.k==="ptr"){let wt=Te.target!==null&&!!a[Te.target];return{name:Je,isPointer:!0,value:"",pointsTo:wt?a[Te.target]:null,structType:x.typeName,...wt?{targetAddr:this.tinfo(Te).addr,targetData:this.tinfo(Te).data}:{}}}return{name:Je,isPointer:!1,value:Te?this.fieldDisplay(Te):"0",pointsTo:null}}),re=x.slot??N,pe=re%o,Le=Math.floor(re/o),et=b[x.id]??{x:s+pe*l,y:u+Le*r};t.push({id:_,name:x.typeName+" @"+x.address,type:"struct_node",dataType:x.typeName,value:"",address:x.address,pointsTo:null,position:et,fields:J,structType:x.typeName,memRegion:x.onHeap?"heap":"stack"})}),n.forEach(x=>{let N=this.classes[x.typeName],_=N?N.fields.filter(Y=>Y.isPointer).map(Y=>Y.name):Object.keys(x.fields);for(let Y of _){let K=x.fields[Y];K&&K.k==="ptr"&&K.target!==null&&a[K.target]&&i.push({id:`e_${x.id}_${Y}`,sourceId:"obj_"+x.id,targetId:a[K.target],label:Y,sourceField:Y,selfLoop:K.target===x.id})}});let w=[],L=this.stack.length-1,m=x=>{let N=this.stack[x]?.funcLabel??"main()",_=0,Y=0;return this.stack.forEach((K,J)=>{(K.funcLabel??"main()")===N&&(Y++,J<=x&&_++)}),{label:N,depth:x,suspended:x<L,line:this.stack[x+1]?.caller?.line,nth:Y>1?_:void 0}},c=new Set;this.stack.forEach((x,N)=>{for(let _=0;_<x.scopes.length;_++){let Y=x.scopes[_];for(let K of Object.keys(Y)){let J=Y[K];if(J&&J.k==="ptr"){let re=`ptr_${N}_${_}_${K}`,pe=J.target!==null&&a[J.target]?J.target:null;if(!c.has(re))c.add(re),w.push({id:re,rawName:K,name:K,target:pe,depth:N,isMember:!1,frame:m(N),...this.tinfo(J)});else{let Le=w.findIndex(et=>et.id===re);Le!==-1&&(w[Le]={id:re,rawName:K,name:K,target:pe,depth:N,isMember:!1,frame:m(N),...this.tinfo(J)})}}if(J&&J.k==="obj"){let re=this.heap[J.target];if(re&&!re.rendered)for(let pe of Object.keys(re.fields)){let Le=re.fields[pe];if(Le&&Le.k==="ptr"){let et=`ptr_o${re.id}_${pe}`;if(!c.has(et)){c.add(et);let Je=Le.target!==null&&a[Le.target]?Le.target:null;w.push({id:et,rawName:pe,name:pe,target:Je,depth:N,isMember:!0,...this.tinfo(Le)})}}}}}}if(x.thisId!==null){let _=this.heap[x.thisId];if(_&&!_.rendered)for(let Y of Object.keys(_.fields)){let K=_.fields[Y];if(K&&K.k==="ptr"){let J=`ptr_o${_.id}_${Y}`;if(!c.has(J)){c.add(J);let re=K.target!==null&&a[K.target]?K.target:null;w.push({id:J,rawName:Y,name:Y,target:re,depth:N,isMember:!0,...this.tinfo(K)})}}}}});let h={};w.forEach((x,N)=>{x.isMember||(h[`${x.depth}|${x.rawName}`]=N)});let y=w.filter((x,N)=>x.isMember||h[`${x.depth}|${x.rawName}`]===N),E=190,D=16,z=y.map(x=>{let N=x.target!==null&&!!a[x.target],_=N?t.find(Y=>Y.id===a[x.target]):void 0;return{np:x,has:N,tx:_?_.position.x:1/0}});z.sort((x,N)=>x.has===N.has?x.tx-N.tx:x.has?-1:1);let O=s;return z.forEach(({np:x,has:N,tx:_})=>{let Y=N?Math.max(O,_):O;O=Y+E+D,t.push({id:x.id,name:x.name,type:"pointer",dataType:"ptr",value:N?"PTR":"NULL",address:"",pointsTo:N?a[x.target]:null,position:{x:Y,y:48},isNull:!N,memRegion:"stack",targetAddr:N?x.addr:void 0,targetData:N?x.data:void 0,frame:x.isMember?void 0:x.frame}),N&&i.push({id:`ep_${x.id}`,sourceId:x.id,targetId:a[x.target],label:x.name})}),{nodes:t,edges:i}}rawObj(t){return t.k==="ptr"&&t.target!==null?this.heap[t.target]??null:t.k==="obj"?this.heap[t.target]??null:t.k==="alias"?this.heap[t.box]??null:null}objOf(t){let i=this.rawObj(t);if(i&&i.isArr&&i.elemObjs){let n=t.k==="ptr"?t.off??0:0,a=i.fields[String(n)];return a&&a.k==="ptr"&&a.target!==null?this.heap[a.target]??null:null}return i}promoteVar(t){let i=this.findVarScope(t);if(!i){let r=this.globalScope;if(t in r){let s=r[t];if(s.k==="alias")return s;let o=this.newBox(t,s,void 0);return r[t]={k:"alias",box:o.id,key:t},r[t]}let u=this.frame;if(u.thisId!==null){let s=this.heap[u.thisId];if(s&&t in s.fields)return{k:"alias",box:s.id,key:t}}throw{line:this.curStmtLine,message:`tan\u0131ms\u0131z de\u011Fi\u015Fken: '${t}'`}}let n=i[t];if(n.k==="alias")return n;let l={k:"alias",box:this.newBox(t,n,i).id,key:t};return i[t]=l,l}newBox(t,i,n,a=!1){let l=this.newObj(this.typeOfVal(i)||"int",!0,a);return l.isBox=!0,l.fields[t]=i,l.ownerScope=n,l}aliasOf(t){if(t.t==="id")return this.promoteVar(t.name);if(t.t==="member"){let i=this.objOf(this.evalExpr(t.obj));if(!i)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' adresi al\u0131namaz`};return{k:"alias",box:i.id,key:t.name}}if(t.t==="index"){let i=this.asArrPtr(this.evalExpr(t.obj)),n=i?this.heap[i.target]:null,a=Ke(this.evalExpr(t.idx))+(i?.off??0);if(!n||!n.isArr||!(String(a)in n.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"alias",box:n.id,key:String(a)}}if(t.t==="unary"&&t.op==="*"){let i=this.evalExpr(t.e);return this.ptrToAlias(i)}throw{line:this.curStmtLine,message:"Bu ifadenin adresi/referans\u0131 al\u0131nam\u0131yor. Bir de\u011Fi\u015Fken, dizi eleman\u0131 ya da nesne alan\u0131 kullan\u0131n."}}ptrToAlias(t){let i=this.rawObj(t);if(!i)throw{line:this.curStmtLine,message:"NULL pointer g\xF6sterdi\u011Fi de\u011Fere eri\u015Filemez"};if(i.isBox)return{k:"alias",box:i.id,key:Object.keys(i.fields)[0]};if(t.k==="ptr"&&t.key!==void 0)return{k:"alias",box:i.id,key:t.key};if(i.isArr){let n=t.k==="ptr"?t.off??0:0;if(!(String(n)in i.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${n}`};return{k:"alias",box:i.id,key:String(n)}}return{k:"alias",box:i.id,key:""}}aliasGet(t){let i=this.heap[t.box];if(!i)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};return t.key===""?{k:"obj",target:i.id}:i.fields[t.key]??X(0)}aliasSet(t,i){let n=this.heap[t.box];if(!n)throw{line:this.curStmtLine,message:"Bu de\u011Fi\u015Fken art\u0131k bellekte yok (kapsam\u0131 bitti ya da silindi)"};if(t.key===""){if(i.k==="obj"){let l=this.heap[i.target];if(l)for(let r of Object.keys(l.fields))n.fields[r]=l.fields[r]}return}let a=n.fields[t.key];n.fields[t.key]=this.coerceLike(a,i)}coerceLike(t,i){return t?t.k==="ptr"&&i.k==="int"?i.v===0?Wn:{k:"ptr",target:i.v}:t.k==="int"&&i.k==="int"?t.c?X(i.v,!0):t.d?X(i.v,!1,!0):i.d||i.c?X(Math.trunc(i.v)):i:i:i}coerceType(t,i,n=!1){return n?i.k==="int"&&i.v===0?Wn:i:i.k!=="int"?i:t==="char"?X(Math.trunc(i.v),!0):t==="float"||t==="double"?X(i.v,!1,!0):t==="bool"?X(i.v!==0?1:0):t==="int"?X(Math.trunc(i.v)):i}asArrPtr(t){if(t.k==="obj"){let i=this.heap[t.target];return i&&i.isArr?{k:"ptr",target:i.id,off:0}:null}if(t.k==="ptr"&&t.target!==null){let i=this.heap[t.target];return i&&i.isArr?t:null}return null}derefLoc(t){if(t.k==="ptr"&&t.target===null)throw{line:this.curStmtLine,message:"NULL pointer \xFCzerinden * (dereference) hatas\u0131"};if(t.k!=="ptr"&&t.k!=="obj")throw{line:this.curStmtLine,message:"* operat\xF6r\xFC yaln\u0131zca i\u015Faret\xE7ilere uygulanabilir"};let i=this.ptrToAlias(t);if(i.k!=="alias")throw{line:this.curStmtLine,message:"ge\xE7ersiz dereference"};return{get:()=>this.aliasGet(i),set:n=>this.aliasSet(i,n)}}ptrArith(t,i){let n=this.asArrPtr(t);if(!n)throw{line:this.curStmtLine,message:"\u0130\u015Faret\xE7i aritmeti\u011Fi (p+1, p++) yaln\u0131zca dizi i\u015Faret\xE7ilerinde desteklenir"};return{k:"ptr",target:n.target,off:(n.off??0)+i}}addrStr(t){if(t.k==="alias"&&(t=this.aliasGet(t)),t.k==="ptr"){if(t.target===null)return"NULL";let i=this.heap[t.target];return i?"0x"+(parseInt(i.address,16)+(t.off??0)*4).toString(16).toUpperCase():"0x?"}return t.k==="obj"?this.heap[t.target]?.address??"0x?":""}makeObjArray(t,i,n,a){let l=this.newArrObj(t,i,!0,n);l.typeName=`${t}[${i}]`,l.elemObjs=!0,l.owned=[];let r=this.classes[t]?.methods[t];for(let u=0;u<i;u++){let s=this.newObj(t,!0,n);l.fields[String(u)]={k:"ptr",target:s.id},l.owned.push(s.id),r&&r.body&&this.callFunc(r,[],s.id,t,`${t}[${u}] kurucusu`,a)}return l}destroyObj(t,i,n){if(!this.heap[t.id])return;let a=this.classes[t.typeName]?.methods["~"+t.typeName];a&&a.body&&this.callFunc(a,[],t.id,t.typeName,n,i);let l=t.owned??[];delete this.heap[t.id],this.clearRefsToDeletedObj(t.id);for(let r of l){let u=this.heap[r];u&&this.destroyObj(u,i,`~${u.typeName}() (eleman)`)}}evalArgs(t,i){return i.map((n,a)=>{let l=t?.params[a];return l&&l.isRef?this.aliasOf(n):this.evalExpr(n)})}evalExpr(t){switch(t.t){case"num":return X(t.v,t.c,t.d);case"str":return{k:"str",v:t.v};case"null":return Wn;case"this":return{k:"obj",target:this.frame.thisId??0};case"id":return this.getVar(t.name);case"cond":return xi(this.evalExpr(t.c))?this.evalExpr(t.a):this.evalExpr(t.b);case"cast":{let i=this.evalExpr(t.e);return this.coerceType(t.type,i.k==="int"&&t.type==="int"?X(Math.trunc(i.v)):i)}case"member":{let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL ya da ge\xE7ersiz pointer \xFCzerinde '${t.arrow?"->":"."}${t.name}' eri\u015Fimi`};return t.name in n.fields||(n.fields[t.name]=X(0)),n.fields[t.name]}case"new":{if(!this.classes[t.typeName]){let r=t.args.length?this.evalExpr(t.args[0]):X(0),u=this.newBox("de\u011Fer",this.coerceType(t.typeName,r),void 0,!0);return u.typeName=t.typeName,{k:"ptr",target:u.id}}let i=this.newObj(t.typeName,!0,!0),n=this.classes[t.typeName],a=n?.methods[t.typeName],l=t.args.map(r=>this.evalExpr(r));if(a&&a.body&&(i.pending=!0),a&&a.body)this.callFunc(a,l,i.id,t.typeName,`new ${t.typeName}(${t.args.map(r=>this.exprStr(r)).join(", ")})`,this.curStmtLine);else if(l.length&&n){delete i.pending;let r=n.fields.filter(u=>!u.isPointer);l.forEach((u,s)=>{r[s]&&(i.fields[r[s].name]=u)})}return{k:"ptr",target:i.id}}case"bin":return this.evalBin(t);case"unary":{if(t.op==="!")return X(xi(this.evalExpr(t.e))?0:1);if(t.op==="-"){let i=this.evalExpr(t.e);return i.k==="int"?X(-i.v,i.c,i.d):X(-Ke(i))}if(t.op==="*")return this.derefLoc(this.evalExpr(t.e)).get();if(t.op==="&"){if(t.e.t==="id"){let n=this.getVar(t.e.name);if(n.k==="obj")return{k:"ptr",target:n.target}}if(t.e.t==="index"){let n=this.asArrPtr(this.evalExpr(t.e.obj));if(n){let a=(n.off??0)+Ke(this.evalExpr(t.e.idx)),l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}`};return{k:"ptr",target:n.target,off:a}}}let i=this.aliasOf(t.e);if(i.k==="alias"){let n=this.heap[i.box];return n&&n.isBox?{k:"ptr",target:n.id}:n&&n.isArr?{k:"ptr",target:n.id,off:Number(i.key)}:{k:"ptr",target:i.box,key:i.key}}return i}return this.evalExpr(t.e)}case"incdec":{let i=this.getLval(t.e),n=i.get();if(n.k==="ptr"||n.k==="obj"){let u=this.ptrArith(n,t.op==="++"?1:-1);return i.set(u),t.prefix?u:n}let a=Ke(n),l=t.op==="++"?a+1:a-1,r=n.k==="int"?X(l,n.c,n.d):X(l);return i.set(r),t.prefix?r:n}case"assign":return this.evalAssign(t);case"call":return this.evalCall(t);case"index":{let i=this.evalExpr(t.obj),n=Ke(this.evalExpr(t.idx));if(i.k==="str"){if(n<0||n>=i.v.length)throw{line:this.curStmtLine,message:`string indeksi s\u0131n\u0131r d\u0131\u015F\u0131: ${n}`};return X(i.v.charCodeAt(n),!0)}let a=this.asArrPtr(i);if(!a)throw i.k==="ptr"&&i.target===null?{line:this.curStmtLine,message:"NULL pointer \xFCzerinden dizi eri\u015Fimi"}:{line:this.curStmtLine,message:`'${t.obj.name??"ifade"}' bir dizi de\u011Fil; [] yaln\u0131zca dizilerde kullan\u0131labilir`};let l=this.heap[a.target],r=n+(a.off??0);if(!l||!(String(r)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${r}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};return l.fields[String(r)]}case"newarr":{let i=t.initList??[],n=t.size?Ke(this.evalExpr(t.size)):i.length;if(n<0)throw{line:this.curStmtLine,message:"dizi boyutu negatif olamaz"};if(this.classes[t.typeName]&&!t.elemPtr)return{k:"ptr",target:this.makeObjArray(t.typeName,n,!0,this.curStmtLine).id};let a=this.newArrObj(t.typeName,n,!!t.elemPtr,!0);return i.forEach((l,r)=>{let u=this.evalExpr(l);u=this.coerceType(t.typeName,u,!!t.elemPtr),a.fields[String(r)]=u}),{k:"ptr",target:a.id}}default:return{k:"void"}}}evalBin(t){if(t.op==="&&")return X(xi(this.evalExpr(t.l))&&xi(this.evalExpr(t.r))?1:0);if(t.op==="||")return X(xi(this.evalExpr(t.l))||xi(this.evalExpr(t.r))?1:0);let i=this.evalExpr(t.l),n=this.evalExpr(t.r),a=o=>o.k==="ptr"||o.k==="obj";if(i.k==="str"||n.k==="str"){let o=d=>d.k==="str"?d.v:d.k==="int"?String.fromCharCode(d.v):"";if(t.op==="+")return{k:"str",v:o(i)+o(n)};if(t.op==="==")return X(o(i)===o(n)?1:0);if(t.op==="!=")return X(o(i)!==o(n)?1:0)}if(t.op==="=="||t.op==="!="){let o;if(a(i)||a(n)){let d=k=>k.k==="ptr"?k.target===null?"null":`${k.target}:${k.off??0}:${k.key??""}`:k.k==="obj"?`${k.target}:0:`:Ke(k)===0?"null":String(Ke(k));o=d(i)===d(n)}else o=Ke(i)===Ke(n);return X((t.op==="=="?o:!o)?1:0)}if((t.op==="+"||t.op==="-")&&(i.k==="ptr"||i.k==="obj")&&n.k==="int")return this.ptrArith(i,t.op==="+"?n.v:-n.v);if(t.op==="+"&&i.k==="int"&&(n.k==="ptr"||n.k==="obj"))return this.ptrArith(n,i.v);if(t.op==="-"&&(i.k==="ptr"||i.k==="obj")&&(n.k==="ptr"||n.k==="obj")){let o=this.asArrPtr(i),d=this.asArrPtr(n);if(o&&d&&o.target===d.target)return X((o.off??0)-(d.off??0))}let l=Ke(i),r=Ke(n),u=i.k==="int"&&!!i.d||n.k==="int"&&!!n.d,s=o=>X(o,!1,u);switch(t.op){case"+":return s(l+r);case"-":return s(l-r);case"*":return s(l*r);case"/":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};return s(u?l/r:Math.trunc(l/r));case"%":if(r===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131 (mod)"};return X(l%r);case"<":return X(l<r?1:0);case">":return X(l>r?1:0);case"<=":return X(l<=r?1:0);case">=":return X(l>=r?1:0)}return X(0)}getLval(t){if(t.t==="id")return{get:()=>this.getVar(t.name),set:i=>this.setVar(t.name,i)};if(t.t==="member"){let i=this.evalExpr(t.obj),n=this.objOf(i);if(!n)throw{line:this.curStmtLine,message:`NULL pointer \xFCzerinde '${t.name}' atamas\u0131`};return{get:()=>t.name in n.fields?n.fields[t.name]:X(0),set:a=>{n.fields[t.name]=this.coerceLike(n.fields[t.name],a)}}}if(t.t==="index"){let i=this.evalExpr(t.obj),n=this.asArrPtr(i),a=Ke(this.evalExpr(t.idx))+(n?.off??0);if(!n)throw{line:this.curStmtLine,message:"dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131 veya ge\xE7ersiz dizi"};let l=this.heap[n.target];if(!l||!(String(a)in l.fields))throw{line:this.curStmtLine,message:`dizi s\u0131n\u0131r\u0131 a\u015F\u0131ld\u0131: indeks ${a}, eleman say\u0131s\u0131 ${l?Object.keys(l.fields).length:0}`};let r=String(a);return{get:()=>l.fields[r],set:u=>{l.fields[r]=this.coerceLike(l.fields[r],u)}}}if(t.t==="unary"&&t.op==="*")return this.derefLoc(this.evalExpr(t.e));throw{line:this.curStmtLine,message:"ge\xE7ersiz atama hedefi"}}evalAssign(t){let i=this.getLval(t.target),n=this.evalExpr(t.value);if(t.op!=="="){let l=i.get(),r=t.op.slice(0,-1);if(l.k==="str")n={k:"str",v:l.v+(n.k==="str"?n.v:n.k==="int"?String.fromCharCode(n.v):"")};else if((l.k==="ptr"||l.k==="obj")&&n.k==="int"&&(r==="+"||r==="-"))n=this.ptrArith(l,r==="+"?n.v:-n.v);else{let u=Ke(l),s=Ke(n),o=l.k==="int"&&!!l.d||n.k==="int"&&!!n.d;if((r==="/"||r==="%")&&s===0)throw{line:this.curStmtLine,message:"S\u0131f\u0131ra b\xF6lme hatas\u0131"};let d=r==="+"?u+s:r==="-"?u-s:r==="*"?u*s:r==="/"?o?u/s:Math.trunc(u/s):u%s;n=X(d,!1,o)}}let a=(()=>{try{return i.get()}catch{return null}})();return n=this.coerceLike(a,n),i.set(n),n}evalCall(t){let i=this.curStmtLine||this.lastLine;if(t.callee.t==="member"){let n=this.evalExpr(t.callee.obj),a=t.callee.name;if(n.k==="str"){if(a==="length"||a==="size")return X(n.v.length);if(a==="empty")return X(n.v.length===0?1:0);if(a==="what")return n}let l=this.objOf(n);if(!l)throw{line:i,message:`NULL nesne \xFCzerinde '${a}()' \xE7a\u011Fr\u0131s\u0131`};let u=this.classes[l.typeName]?.methods[a];if(!u||!u.body)throw{line:i,message:`'${l.typeName}' s\u0131n\u0131f\u0131nda '${a}()' metodu bulunamad\u0131 (tan\u0131ml\u0131 de\u011Fil ya da desteklenmiyor).`};let s=this.evalArgs(u,t.args);return this.callFunc(u,s,l.id,l.typeName,this.exprStr(t),i)}if(t.callee.t==="id"){let n=t.callee.name,a=this.frame;if(a&&a.thisId!==null){let u=this.heap[a.thisId],s=u&&this.classes[u.typeName]?.methods[n];if(s&&s.body)return this.callFunc(s,this.evalArgs(s,t.args),u.id,u.typeName,this.exprStr(t),i)}let l=this.funcs[n];if(l&&l.body)return this.callFunc(l,this.evalArgs(l,t.args),null,null,this.exprStr(t),i);if(n==="swap"&&t.args.length===2){let u=this.getLval(t.args[0]),s=this.getLval(t.args[1]),o=u.get(),d=s.get();return u.set(d),s.set(o),{k:"void"}}let r=t.args.map(u=>this.evalExpr(u));if(n==="rand")return X(Math.floor(Math.random()*32768));if(n==="abs")return X(Math.abs(Ke(r[0]??X(0))));if(n==="max"||n==="min"){let u=Ke(r[0]??X(0)),s=Ke(r[1]??X(0)),o=r.some(d=>d.k==="int"&&d.d);return X(n==="max"?Math.max(u,s):Math.min(u,s),!1,o)}if(n==="pow")return X(Math.pow(Ke(r[0]??X(0)),Ke(r[1]??X(0))),!1,!0);if(n==="sqrt")return X(Math.sqrt(Ke(r[0]??X(0))),!1,!0);if(n==="time"||n==="srand")return X(0);if(n==="setw"||n==="setfill"||n==="setprecision")return{k:"void"};if(["out_of_range","runtime_error","invalid_argument","logic_error","exception","overflow_error"].includes(n))return r[0]??{k:"str",v:n};throw{line:i,message:`Tan\u0131ms\u0131z fonksiyon '${n}()'. Tan\u0131mlamay\u0131 yaz\u0131n ya da desteklenen bir yerle\u015Fik fonksiyon kullan\u0131n.`}}return{k:"void"}}callFunc(t,i,n,a,l,r){let u=this.frame,s=u?.funcLabel??"main()",o=a?t.name===a?`${a}::${t.name} (Kurucu)`:t.name.startsWith("~")?`${a}::${t.name} (Y\u0131k\u0131c\u0131)`:`${a}::${t.name}()`:`${t.name}()`,d=r??this.curStmtLine??this.lastLine??1,k=this.curStmtLine,p=this.lastLine;if(u&&!t.name.startsWith("~")){let L=i.length?` \u2014 arg\xFCmanlar: ${i.map(m=>this.varDisplay(m)).join(", ")}`:"";this.step(d,`\u21AA \xC7A\u011ERI: ${l??o} \u2192 ${o} i\xE7ine giriliyor${L}`)}n!==null&&this.heap[n]?.pending&&delete this.heap[n].pending,u&&(u.hasOwnStepAtEnd=!1);let f={line:d,fromFunc:s,targetFunc:o,reason:l},b=++this.scopeCounter;if(this.stack.push({thisId:n,className:a,scopes:[{}],scopeIds:[b],funcLabel:o,caller:f,hasOwnStepAtEnd:!1}),t.params.forEach((L,m)=>{let c=i[m]??X(0);L.isRef||(c=this.coerceType(L.type,c,L.isPointer)),this.frame.scopes[0][L.name]=c}),t.inits&&n!==null){let L=this.heap[n];for(let m of t.inits)if(L&&m.name in L.fields&&m.args.length){let c=this.classes[L.typeName]?.fields.find(h=>h.name===m.name);L.fields[m.name]=this.coerceType(c?.type??"int",this.evalExpr(m.args[0]),!!c?.isPointer)}}let w={k:"void"};try{if(this.execStmt(t.body),u){let L=t.body.endLine??this.lastLine??d;this.step(L,`${o} sona erdi \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`)}}catch(L){if(L instanceof lr)w=L.val;else throw L instanceof Ja&&u&&this.step(this.lastLine??d,`${o} istisna nedeniyle sonland\u0131 \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`),this.cleanupCurrentFrame(),u&&(this.curStmtLine=k,this.lastLine=p),L}return this.cleanupCurrentFrame(),u&&(this.curStmtLine=k,this.lastLine=p),w.k==="int"&&(w=this.coerceType(t.retType,w)),w}cleanupCurrentFrame(){let t=this.stack[this.stack.length-1];if(t){for(;t.scopes.length>0;){let i=t.scopes[t.scopes.length-1];this.runScopeDestructors(i),t.scopes.pop(),t.scopeIds.pop()}this.stack.pop()}}exprHasCall(t){return t?t.t==="call"||t.t==="new"?!0:t.t==="bin"?this.exprHasCall(t.l)||this.exprHasCall(t.r):t.t==="unary"||t.t==="incdec"?this.exprHasCall(t.e):t.t==="assign"?this.exprHasCall(t.value):t.t==="member"?this.exprHasCall(t.obj):!1:!1}execScopedStmt(t){if(t){if(t.t==="block"){this.execStmt(t);return}this.pushScope();try{this.execStmt(t)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}}execStmt(t){switch(t&&typeof t.line=="number"&&t.line>0&&(this.curStmtLine=t.line),t.t){case"block":{this.pushScope();try{for(let i of t.stmts)this.execStmt(i)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}return}case"empty":return;case"vardecl":return this.execVarDecl(t);case"exprstmt":{let i=t.e,n=this.frame?.thisId!==null?this.heap[this.frame.thisId]:null;if(i.t==="call"&&(i.callee.t==="member"||i.callee.t==="id"&&(!!(this.funcs[i.callee.name]&&this.funcs[i.callee.name].body)||!!(n&&this.classes[n.typeName]?.methods[i.callee.name]?.body)))){let l=i.callee.t==="member"?`${this.exprStr(i.callee.obj)}.${i.callee.name}`:i.callee.name;this.step(t.line,`${l}(${i.args.map(r=>this.exprStr(r)).join(", ")}) \xE7a\u011Fr\u0131l\u0131yor \u2014 metoda giriliyor`),this.curStmtLine=t.line,this.evalExpr(i)}else this.evalExpr(i),this.step(t.line,this.describeExpr(i));return}case"if":return this.execIf(t);case"while":return this.execWhile(t);case"dowhile":return this.execDoWhile(t);case"for":return this.execFor(t);case"return":{t.e&&this.exprHasCall(t.e)&&(this.curStmtLine=t.line);let i=t.e?this.evalExpr(t.e):{k:"void"};throw this.step(t.line,t.e?`return ${this.valStr(i)} \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor`:"return \u2014 fonksiyondan \xE7\u0131k\u0131l\u0131yor"),new lr(i)}case"break":throw new Fa;case"continue":throw new Wa;case"delete":{let i=this.evalExpr(t.e),n=this.rawObj(i);if(n){if(!n.onHeap)throw{line:t.line,message:"delete yaln\u0131zca new ile ayr\u0131lm\u0131\u015F (HEAP) belle\u011Fe uygulanabilir; bu de\u011Fi\u015Fken STACK'te."};!!t.arr!=!!n.isArr&&n.isBox,this.destroyObj(n,t.line,`delete ${this.exprStr(t.e)} (~${n.typeName} y\u0131k\u0131c\u0131)`)}this.step(t.line,`delete${t.arr?"[]":""} ${this.exprStr(t.e)} \u2014 ${n?.isArr?"dizi":n?.isBox?"de\u011Fer":"d\xFC\u011F\xFCm"} HEAP bellekten silindi`);return}case"cout":return this.execCout(t);case"throw":{let i=t.e?this.evalExpr(t.e):{k:"str",v:"istisna"};throw this.step(t.line,`throw ${t.e?this.exprStr(t.e):""} \u2014 istisna f\u0131rlat\u0131ld\u0131; \xE7a\u011Fr\u0131 zincirinde catch aran\u0131yor`),new Ja(i,t.line)}case"try":{try{this.execStmt(t.body)}catch(i){if(!(i instanceof Ja)||!t.catches.length)throw i;let n=t.catches[0];this.step(n.body.line||t.line,`catch \u2014 istisna yakaland\u0131: ${this.valStr(i.val)}`),this.pushScope();try{n.name&&this.declareVar(n.name,i.val),this.execStmt(n.body)}finally{this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope()}}return}default:return}}execVarDecl(t){let i=this.classes[t.varType];for(let n of t.decls){if(n.arr){let a=n.initList??[],l=n.arr.size?Ke(this.evalExpr(n.arr.size)):a.length;if(n.initList&&a.length>l)throw{line:t.line,message:`ba\u015Flat\u0131c\u0131 ${a.length} eleman i\xE7eriyor ama dizi ${l} elemanl\u0131`};if(i&&!n.isPointer){let u=this.makeObjArray(t.varType,l,!1,t.line);u.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:u.id}),this.step(t.line,`${n.name}[${l}] \u2014 STACK'te ${l} adet ${t.varType} nesnesi olu\u015Fturuldu (her biri i\xE7in kurucu \xE7al\u0131\u015Ft\u0131)`);continue}let r=this.newArrObj(t.varType,l,!!n.isPointer,!1);r.ownerScope=this.frame.scopes[this.frame.scopes.length-1],a.forEach((u,s)=>{let o=this.evalExpr(u);o=this.coerceType(t.varType,o,!!n.isPointer),r.fields[String(s)]=o}),this.declareVar(n.name,{k:"obj",target:r.id}),this.step(t.line,`${n.name}[${l}] dizisi olu\u015Fturuldu \u2014 STACK'te ${l} elemanl\u0131 ${n.isPointer?"i\u015Faret\xE7i":"de\u011Fer"} dizisi${a.length?" (ba\u015Flat\u0131c\u0131 listesiyle dolduruldu)":" (elemanlar 0/NULL)"}`);continue}if(n.isRef&&n.init){let a=this.aliasOf(n.init);this.frame.scopes[this.frame.scopes.length-1][n.name]=a,this.step(t.line,`${n.name} \u2014 '${this.exprStr(n.init)}' i\xE7in takma ad (referans) olu\u015Fturuldu; ikisi AYNI kutuyu payla\u015F\u0131r`);continue}if(n.init)if(n.init.t==="new"&&this.classes[n.init.typeName]){let a=n.init,l=this.newObj(a.typeName,!0,!0),r=this.classes[a.typeName],u=r?.methods[a.typeName],s=a.args.map(o=>this.evalExpr(o));if(this.declareVar(n.name,{k:"ptr",target:l.id}),u&&u.body?l.pending=!0:this.step(t.line,`${n.name} = new ${a.typeName}(...) \u2014 HEAP (\xF6bek) bellekte d\xFC\u011F\xFCm ayr\u0131ld\u0131; '${n.name}' i\u015Faret\xE7isi STACK'te bu d\xFC\u011F\xFCm\xFC g\xF6steriyor.`),u&&u.body)this.callFunc(u,s,l.id,a.typeName,`${n.name} = new ${a.typeName}(${a.args.map(o=>this.exprStr(o)).join(", ")})`,t.line);else if(s.length&&r){let o=r.fields.filter(d=>!d.isPointer);s.forEach((d,k)=>{o[k]&&(l.fields[o[k].name]=d)}),this.step(t.line,`${n.name} d\xFC\u011F\xFCm\xFCn\xFCn alanlar\u0131 dolduruldu`)}}else{let a=this.evalExpr(n.init);a=this.coerceType(t.varType,a,!!n.isPointer),this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else if(!n.isPointer&&i){this.step(t.line,`${n.name} nesnesi olu\u015Fturuluyor (${t.varType}) \u2014 STACK'te. \u015Eimdi kurucu (constructor) \xE7al\u0131\u015Facak.`);let a=this.newObj(t.varType,!1,!1);a.ownerScope=this.frame.scopes[this.frame.scopes.length-1],this.declareVar(n.name,{k:"obj",target:a.id});let l=i.methods[t.varType],r=(n.ctorArgs||[]).map(u=>this.evalExpr(u));l&&l.body&&this.callFunc(l,r,a.id,t.varType,`${t.varType} ${n.name}`,t.line)}else if(n.isPointer)this.declareVar(n.name,Wn),this.step(t.line,`${t.varType}* ${n.name} = NULL \u2014 bo\u015F pointer olu\u015Fturuldu`);else if(t.varType==="string")this.declareVar(n.name,{k:"str",v:""}),this.step(t.line,`string ${n.name} = "" \u2014 bo\u015F yaz\u0131 olu\u015Fturuldu`);else if(n.ctorArgs&&n.ctorArgs.length&&!i){let a=this.coerceType(t.varType,this.evalExpr(n.ctorArgs[0]));this.declareVar(n.name,a),this.step(t.line,`${n.name} = ${this.valStr(a)} \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}else this.declareVar(n.name,this.coerceType(t.varType,X(0))),this.step(t.line,`${t.varType} ${n.name} = 0 \u2014 de\u011Fi\u015Fken olu\u015Fturuldu`)}}execIf(t){let i=xi(this.evalExpr(t.cond));this.step(t.line,`if (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU":"YANLI\u015E"}`),i?this.execScopedStmt(t.then):t.els&&this.execScopedStmt(t.els)}execWhile(t){for(;;){this.curStmtLine=t.line;let i=xi(this.evalExpr(t.cond));if(this.step(t.line,`while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, d\xF6ng\xFCye giriliyor":"YANLI\u015E, d\xF6ng\xFC bitti"}`),!i)break;try{this.execScopedStmt(t.body)}catch(n){if(n instanceof Fa)break;if(n instanceof Wa)continue;throw n}}}execDoWhile(t){for(;;){try{this.execScopedStmt(t.body)}catch(n){if(n instanceof Fa)break;if(!(n instanceof Wa))throw n}this.curStmtLine=t.line;let i=xi(this.evalExpr(t.cond));if(this.step(t.line,`do...while (${this.exprStr(t.cond)}) \u2192 ${i?"DO\u011ERU, tekrar":"YANLI\u015E, bitti"}`),!i)break}}execFor(t){this.pushScope();let i=!1;try{for(t.init&&this.execStmt(t.init.t?t.init:{t:"empty"});;){if(this.curStmtLine=t.line,!(t.cond?xi(this.evalExpr(t.cond)):!0)){this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope(),i=!0,this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 YANLI\u015E, d\xF6ng\xFC bitti`);break}this.step(t.line,`for ko\u015Fulu (${t.cond?this.exprStr(t.cond):""}) \u2192 DO\u011ERU`);try{this.execScopedStmt(t.body)}catch(a){if(a instanceof Fa)break;if(!(a instanceof Wa))throw a}t.update&&(this.curStmtLine=t.line,this.evalExpr(t.update))}}finally{i||(this.runScopeDestructors(this.frame.scopes[this.frame.scopes.length-1]),this.popScope())}}execCout(t){let i="";for(let n of t.parts)if(n.t==="endl")i+=`
`;else{let a=this.evalExpr(n);i+=this.coutStr(a)}this.output+=i,this.step(t.line,`cout \u2192 ekrana yazd\u0131r\u0131ld\u0131: "${i.replace(/\n/g,"\u21B5")}"`)}coutStr(t){return t.k==="void"?"":t.k==="str"?t.v:t.k==="ptr"?this.addrStr(t):t.k==="obj"?this.addrStr(t):t.k==="int"?t.c?String.fromCharCode(t.v):t.d?String(Number(t.v.toPrecision(6))):String(t.v):""}fieldDisplay(t){return t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:t.d?String(Number(t.v.toPrecision(6))):String(t.v):t.k==="str"?'"'+t.v+'"':String(Ke(t))}typeOfVal(t){if(t.k==="alias")return this.typeOfVal(this.aliasGet(t));if(t.k==="str")return"string";if(t.k==="int")return t.c?"char":t.d?"double":"int";if(t.k==="ptr"){let i=t.target!==null?this.heap[t.target]:void 0;return(i?i.typeName.replace(/\[.*$/,""):"void")+"*"}if(t.k==="obj"){let i=this.heap[t.target];return i?(i.isArr,i.typeName):"nesne"}return""}varDisplay(t){if(t.k==="alias")return this.varDisplay(this.aliasGet(t));if(t.k==="str")return'"'+t.v+'"';if(t.k==="int")return t.c?`'${String.fromCharCode(t.v)}' (${t.v})`:this.fieldDisplay(t);if(t.k==="ptr")return t.target===null?"NULL":this.addrStr(t);if(t.k==="obj"){let i=this.heap[t.target];if(!i)return"(yok)";if(i.isArr){let n=Object.keys(i.fields);return"{ "+n.slice(0,8).map(a=>this.valStrField(i.fields[a])).join(", ")+(n.length>8?", \u2026":"")+" }"}return i.typeName+" @"+i.address}return""}valStrField(t){return t.k==="ptr"?t.target===null?"NULL":"ptr":t.k==="int"?this.fieldDisplay(t):""}valStr(t){return t.k==="alias"?this.valStr(this.aliasGet(t)):t.k==="int"?t.c?`'${String.fromCharCode(t.v)}'`:this.fieldDisplay(t):t.k==="ptr"?t.target===null?"NULL":this.addrStr(t):t.k==="obj"?"nesne":t.k==="str"?'"'+t.v+'"':""}exprStr(t){if(!t)return"";switch(t.t){case"num":return t.c?`'${String.fromCharCode(t.v)}'`:String(t.v);case"str":return'"'+t.v+'"';case"null":return"NULL";case"this":return"this";case"id":return t.name;case"member":return this.exprStr(t.obj)+(t.arrow?"->":".")+t.name;case"bin":return this.exprStr(t.l)+" "+t.op+" "+this.exprStr(t.r);case"unary":return t.op+this.exprStr(t.e);case"incdec":return t.prefix?t.op+this.exprStr(t.e):this.exprStr(t.e)+t.op;case"assign":return this.exprStr(t.target)+" "+t.op+" "+this.exprStr(t.value);case"cond":return this.exprStr(t.c)+" ? "+this.exprStr(t.a)+" : "+this.exprStr(t.b);case"cast":return"("+t.type+")"+this.exprStr(t.e);case"new":return"new "+t.typeName+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";case"newarr":return"new "+t.typeName+"["+this.exprStr(t.size)+"]";case"index":return this.exprStr(t.obj)+"["+this.exprStr(t.idx)+"]";case"call":return this.exprStr(t.callee)+"("+t.args.map(i=>this.exprStr(i)).join(", ")+")";default:return""}}describeExpr(t){if(t.t==="assign"){let i=this.exprStr(t.target);return t.value.t==="new"?`${i} = new ${t.value.typeName}(...) \u2014 yeni d\xFC\u011F\xFCm olu\u015Fturulup ${i} ona ba\u011Fland\u0131`:t.value.t==="member"?`${i} = ${this.exprStr(t.value)} \u2014 pointer ta\u015F\u0131nd\u0131 (bir sonraki d\xFC\u011F\xFCme ge\xE7ildi)`:`${i} ${t.op} ${this.exprStr(t.value)}`}return t.t==="incdec"?`${this.exprStr(t.e)}${t.op} \u2014 say\u0131 g\xFCncellendi`:t.t==="call"?t.callee.t==="member"?`${this.exprStr(t.callee.obj)}.${t.callee.name}(${t.args.map(i=>this.exprStr(i)).join(", ")}) \u2014 fonksiyon \xE7a\u011Fr\u0131ld\u0131`:this.exprStr(t)+" \xE7a\u011Fr\u0131ld\u0131":this.exprStr(t)}markPendingDeletions(){for(let t=0;t<this.steps.length-1;t++){let i=this.steps[t],n=this.steps[t+1],a=new Set(n.nodes.map(r=>r.id)),l=new Map(n.edges.map(r=>[r.id,r]));for(let r of i.nodes)a.has(r.id)||(r.willBeDeleted=!0,r.deleteReason=r.memRegion==="heap"?"Sonraki ad\u0131mda delete ile HEAP bellekten silinecek":"Sonraki ad\u0131mda kapsam\u0131 (scope) bitti\u011Fi i\xE7in STACK'ten silinecek");for(let r of i.edges){let u=l.get(r.id);(!u||u.targetId!==r.targetId||u.sourceId!==r.sourceId)&&(r.willBeDeleted=!0,r.deleteReason=u?"Sonraki ad\u0131mda bu ok kopup yeni hedefe y\xF6nlenecek":"Sonraki ad\u0131mda bu ba\u011Flant\u0131 oku silinecek (ekrandan kalkacak)")}}}run(){let t=this.funcs.main;if(!t||!t.body)return{steps:[],error:{line:0,message:"main() fonksiyonu bulunamad\u0131. \xC7al\u0131\u015Ft\u0131rmak i\xE7in bir main() yaz\u0131n."},ok:!1};this.stack.push({thisId:null,className:null,scopes:[{}],scopeIds:[++this.scopeCounter],funcLabel:"main()",hasOwnStepAtEnd:!1});try{for(let i of this.globalDecls){if(i.arr){let a=i.initList??[],l=i.arr.size?Ke(this.evalExpr(i.arr.size)):a.length,r=this.newArrObj(i.type,l,i.isPointer,!1);a.forEach((u,s)=>{r.fields[String(s)]=this.coerceType(i.type,this.evalExpr(u),i.isPointer)}),this.globalScope[i.name]={k:"obj",target:r.id};continue}let n=i.init?this.coerceType(i.type,this.evalExpr(i.init),i.isPointer):i.isPointer?Wn:this.coerceType(i.type,X(0));this.globalScope[i.name]=n}for(this.step(t.body.line||1,"Program ba\u015Flad\u0131: main() \xE7al\u0131\u015F\u0131yor"),this.execStmt(t.body);this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||t.body.line||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}catch(i){if(i instanceof lr){for(;this.stack.length>0;)this.cleanupCurrentFrame();return this.step(this.lastLine||1,"Program sona erdi."),this.markPendingDeletions(),{steps:this.steps,error:null,ok:!0}}i instanceof Ja&&(i={line:i.line,message:`Yakalanmayan istisna: ${this.valStr(i.val)} \u2014 try/catch ile yakalay\u0131n.`});let n=i?.line??0,a=i?.message??String(i);return this.markPendingDeletions(),{steps:this.steps,error:{line:n,message:a},ok:!1}}}};function nk(e){let t=ik(e);if(t.length)return{steps:[],error:{line:t[0].line,message:t[0].message},ok:!1,issues:t};try{let i=fb(e),n=new Vc(i),{classes:a,funcs:l,globals:r}=n.parseProgram();return new qc(a,l,r).run()}catch(i){return{steps:[],error:{line:i?.line??0,message:i?.message??String(i)},ok:!1}}}function ju(e){return/\bmain\s*\(/.test(e)&&/\{/.test(e)}rr();var le=Oe(nt());function Zc({current:e,stepIdx:t,total:i,finished:n,prev:a,next:l}){let r=e?.vars??[],u=(e?.nodes??[]).filter(b=>b?.willBeDeleted),s=(e?.edges??[]).filter(b=>b?.willBeDeleted),o=e?.callStack&&e.callStack.length>0?e.callStack[e.callStack.length-1]:null,d=o&&o.line!==e?.line,k=e?.callStack?.length??0,p=a?.callStack?.length??0,f=null;if(e&&a&&p>k){let b=a.callStack[k],w=l?l.line!==e.line?` Sonraki ad\u0131mda sat\u0131r ${l.line} \xE7al\u0131\u015Facak.`:"":" Program sona erecek.";f=e.line===b.line?{kind:"done",text:`\u2713 ${b.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. Sat\u0131r ${e.line} tamamland\u0131.${w}`}:{kind:"done",text:`\u21A9 ${b.targetFunc.replace(/ \(.*\)$/,"")} bitti, \xE7\u0131k\u0131\u015F yap\u0131ld\u0131. ${b.fromFunc} i\xE7inde sat\u0131r ${b.line} tamamland\u0131; \u015Fimdi sat\u0131r ${e.line}.${w}`}}else e&&o&&/fonksiyondan çıkılıyor/.test(e.description)&&(f={kind:"exit",text:`\u23CE ${o.targetFunc} \xE7\u0131k\u0131\u015F yap\u0131yor \u2014 kontrol ${o.fromFunc} i\xE7inde sat\u0131r ${o.line}'a d\xF6necek.`});return(0,le.jsxs)("div",{className:"h-full flex flex-col bg-[#0d1117] border-l border-slate-800 text-slate-200 overflow-hidden",children:[(0,le.jsxs)("div",{className:"px-3 py-2 border-b border-slate-800 flex items-center justify-between",children:[(0,le.jsx)("span",{className:"text-sm font-semibold text-cyan-300",children:"\xC7al\u0131\u015Fma Paneli"}),(0,le.jsx)("span",{className:"text-[11px] font-mono text-slate-400",children:n?"Bitti":`Ad\u0131m ${t+1} / ${i}`})]}),f&&(0,le.jsx)("div",{className:`px-3 py-1.5 text-[12px] font-mono border-b ${f.kind==="done"?"bg-emerald-950/40 border-emerald-800/50 text-emerald-300":"bg-amber-950/40 border-amber-800/50 text-amber-300"}`,children:f.text}),(0,le.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[(0,le.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,le.jsxs)("div",{className:"flex items-start gap-2",children:[(0,le.jsxs)("span",{className:"text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded flex-shrink-0",children:["Sat\u0131r ",e?.line??"-"]}),(0,le.jsx)("p",{className:"text-[13px] leading-snug text-slate-100",children:e?.description??"Program hen\xFCz ba\u015Flamad\u0131."})]}),d&&o&&(0,le.jsxs)("div",{className:"mt-2 text-[11px] font-mono",children:[(0,le.jsxs)("span",{className:"inline-block text-amber-300 bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 rounded",children:["\u21AA Buraya gelme sebebi: Sat\u0131r ",o.line]}),(0,le.jsxs)("div",{className:"text-slate-400 mt-1",children:[o.fromFunc," \u2192 ",(0,le.jsx)("span",{className:"text-cyan-300",children:o.targetFunc}),o.reason?` \u2022 ${o.reason}`:""]})]}),e?.counter&&(0,le.jsx)("p",{className:"text-[11px] text-amber-300 font-mono mt-2",children:e.counter}),(u.length>0||s.length>0)&&(0,le.jsxs)("div",{className:"mt-2 text-[11px] font-mono rounded border border-rose-900/60 bg-rose-950/30 p-2",children:[(0,le.jsx)("div",{className:"text-rose-300 font-semibold mb-1",children:"\u{1F5D1} Sonraki ad\u0131mda silinecek"}),u.length>0&&(0,le.jsxs)("div",{className:"text-rose-200",children:["Varl\u0131klar: ",u.map(b=>b.name).join(", ")]}),s.length>0&&(0,le.jsxs)("div",{className:"text-rose-200",children:["Oklar: ",s.map(b=>b.sourceField?`${b.sourceField} oku`:"ok").join(", ")]})]})]}),(0,le.jsxs)("section",{className:"px-3 py-2.5 border-b border-slate-800",children:[(0,le.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"\xC7\u0131kt\u0131 (cout)"}),(0,le.jsx)("pre",{className:"min-h-[2.5rem] max-h-40 overflow-auto rounded bg-black/40 border border-slate-800 p-2 text-[12px] font-mono text-emerald-300 whitespace-pre-wrap break-all",children:e?.output?e.output:(0,le.jsx)("span",{className:"text-slate-600",children:"\u2014 hen\xFCz \xE7\u0131kt\u0131 yok \u2014"})})]}),(0,le.jsxs)("section",{className:"px-3 py-2.5",children:[(0,le.jsx)("h3",{className:"text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1.5",children:"De\u011Fi\u015Fkenler"}),r.length===0?(0,le.jsx)("p",{className:"text-[12px] text-slate-600",children:"Bu ad\u0131mda kapsamda de\u011Fi\u015Fken yok."}):(0,le.jsxs)("table",{className:"w-full text-[12px] font-mono",children:[(0,le.jsx)("thead",{children:(0,le.jsxs)("tr",{className:"text-slate-500 text-left",children:[(0,le.jsx)("th",{className:"font-normal pb-1",children:"Ad"}),(0,le.jsx)("th",{className:"font-normal pb-1",children:"T\xFCr"}),(0,le.jsx)("th",{className:"font-normal pb-1",children:"De\u011Fer"})]})}),(0,le.jsx)("tbody",{children:r.map((b,w)=>(0,le.jsxs)("tr",{className:"border-t border-slate-800/70 align-top",children:[(0,le.jsxs)("td",{className:"py-1 pr-2 text-cyan-300",children:[b.name,(0,le.jsx)("div",{className:"text-[10px] text-slate-600",children:b.fn})]}),(0,le.jsx)("td",{className:"py-1 pr-2 text-slate-400",children:b.type}),(0,le.jsx)("td",{className:"py-1 text-slate-100 break-all",children:b.value})]},`${b.fn}-${b.name}-${w}`))})]})]})]})]})}var Zu=Oe(pi());function In(e,t){return function(n){let[a,l]=Zu.default.useState(null);return Zu.default.useEffect(()=>{let r=!0;return e().then(u=>{r&&l(()=>u.default)}),()=>{r=!1}},[]),a?Zu.default.createElement(a,n):t&&t.loading?t.loading():null}}var H=Oe(nt()),Tb=In(()=>Promise.resolve().then(()=>(Ck(),Ok)),{ssr:!1,loading:()=>(0,H.jsx)("div",{className:"flex-1 bg-[#0a0f1a]"})}),Nb=In(()=>Promise.resolve().then(()=>(Hk(),Uk)),{ssr:!1,loading:()=>(0,H.jsx)("div",{className:"w-80 bg-[#0d1117]"})}),th=In(()=>Promise.resolve().then(()=>(Qk(),$k)),{ssr:!1,loading:()=>null}),Mb=In(()=>Promise.resolve().then(()=>(Wk(),Fk)),{ssr:!1,loading:()=>null}),wb=In(()=>Promise.resolve().then(()=>(eh(),Pk)),{ssr:!1,loading:()=>null}),ih=`// Pointer \xF6rne\u011Fi
int x = 42;
int *p = &x;`,nh=[{label:"Yava\u015F",ms:1300},{label:"Normal",ms:650},{label:"H\u0131zl\u0131",ms:280}],Di=0;function td(){let[e,t]=(0,ae.useState)(ih),[i,n]=(0,ae.useState)([]),[a,l]=(0,ae.useState)([]),[r,u]=(0,ae.useState)([]),[s,o]=(0,ae.useState)(null),[d,k]=(0,ae.useState)(!0),[,p]=(0,ae.useState)("code"),f=(0,ae.useRef)(!1),[b,w]=(0,ae.useState)(!1),[L,m]=(0,ae.useState)([]),[c,h]=(0,ae.useState)(0),[y,E]=(0,ae.useState)(!1),[D,z]=(0,ae.useState)(null),[O,x]=(0,ae.useState)(1),[N,_]=(0,ae.useState)(0),[Y,K]=(0,ae.useState)(320),J=(0,ae.useRef)(!1),re=(0,ae.useCallback)($=>{$.preventDefault(),J.current=!0,document.body.style.cursor="col-resize",document.body.style.userSelect="none";let ce=Ot=>{J.current&&K(Math.min(760,Math.max(240,Ot.clientX)))},Lt=()=>{J.current=!1,document.body.style.cursor="",document.body.style.userSelect="",window.removeEventListener("mousemove",ce),window.removeEventListener("mouseup",Lt)};window.addEventListener("mousemove",ce),window.addEventListener("mouseup",Lt)},[]),pe=(0,ae.useCallback)($=>{if(!f.current){if(f.current=!0,t($),p("code"),ju($))n([]),l([]),u([]);else{let ce=tk($);n(ce?.nodes??[]),l(ce?.edges??[]),u(ce?.errors??[])}_(ce=>ce+1),setTimeout(()=>{f.current=!1},50)}},[]),Le=$=>btoa(unescape(encodeURIComponent($))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),et=$=>{let ce=$.replace(/-/g,"+").replace(/_/g,"/");for(;ce.length%4;)ce+="=";return decodeURIComponent(escape(atob(ce)))},[Je,Te]=(0,ae.useState)(""),wt=(0,ae.useCallback)(()=>{let $=`${window.location.origin}${window.location.pathname}#code=${Le(e)}`,ce=()=>{Te("Ba\u011Flant\u0131 kopyaland\u0131"),setTimeout(()=>Te(""),2500)};navigator?.clipboard?.writeText?navigator.clipboard.writeText($).then(ce,()=>{window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",$)}):window.prompt("Ba\u011Flant\u0131y\u0131 kopyalay\u0131n:",$)},[e]);(0,ae.useEffect)(()=>{let $=ih;try{let ce=window.location.hash;ce.startsWith("#code=")&&($=et(ce.slice(6)))}catch{}pe($)},[pe]);let U=(0,ae.useCallback)($=>{b||(z(null),pe($))},[pe,b]),T=(0,ae.useCallback)(()=>{if(!ju(e)){z({line:0,message:"Ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() fonksiyonu olan tam bir program gerekir (s\u0131n\u0131f/struct + d\xF6ng\xFCler). Basit pointer \xF6rnekleri otomatik \xE7izilir."});return}let $=nk(e);if(!$.steps||$.steps.length===0){z($.error??{line:0,message:"\xC7al\u0131\u015Ft\u0131r\u0131lamad\u0131."});return}m($.steps),h(0),z($.error??null),w(!0),E(!1),_(ce=>ce+1)},[e]),R=(0,ae.useCallback)(()=>{w(!1),E(!1),m([]),h(0),z(null),pe(e)},[e,pe]),B=(0,ae.useCallback)($=>{h(ce=>{let Lt=L.length-1,Ot=Math.max(0,Math.min(Lt,$));return Ot===Lt&&E(!1),Ot})},[L.length]),F=(0,ae.useCallback)(()=>B(c+1),[B,c]),ge=(0,ae.useCallback)(()=>{E(!1),B(c-1)},[B,c]);(0,ae.useEffect)(()=>{if(!y||!b)return;if(c>=L.length-1){E(!1);return}let $=setTimeout(()=>h(ce=>Math.min(L.length-1,ce+1)),nh[O].ms);return()=>clearTimeout($)},[y,b,c,L.length,O]);let Z=(0,ae.useCallback)(($,ce,Lt)=>{b||n(Ot=>(Ot??[]).map(Ei=>Ei?.id===$?{...Ei??{},position:{x:ce,y:Lt}}:Ei))},[b]),Be=(0,ae.useCallback)(()=>{if(b)return;Di++;let $=`var${Di}`,ce={id:`node_${$}`,name:$,type:"variable",dataType:"int",value:"0",address:"0x"+(8192+Di*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+Di%3*220,y:100+Math.floor(Di/3)*160}};p("canvas"),n(Lt=>{let Ei=[...Lt??[],ce].filter((Fu,or,tl)=>tl.findIndex(Wu=>Wu?.id===Fu?.id)===or);return f.current||(f.current=!0,t(jc(Ei,a)),setTimeout(()=>{f.current=!1},50)),Ei})},[a,b]),ye=(0,ae.useCallback)(()=>{if(b)return;Di++;let $=`ptr${Di}`,ce={id:`node_${$}`,name:`*${$}`,type:"pointer",dataType:"int*",value:"NULL",address:"0x"+(12288+Di*4).toString(16).toUpperCase(),pointsTo:null,position:{x:100+Di%3*220,y:100+Math.floor(Di/3)*160}};n(Lt=>{let Ot=[...Lt??[],ce];return f.current||(f.current=!0,t(jc(Ot,a)),setTimeout(()=>{f.current=!1},50)),Ot}),p("canvas")},[a,b]),lt=(0,ae.useCallback)(()=>{b&&R(),n([]),l([]),t(""),u([]),z(null)},[b,R]),Mn=(0,ae.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"in"}}))},[]),te=(0,ae.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"out"}}))},[]),bt=(0,ae.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"reset"}}))},[]),wn=(0,ae.useCallback)(()=>{window?.dispatchEvent?.(new CustomEvent("pointer-viz-zoom",{detail:{direction:"fit"}}))},[]),Gt=(0,ae.useCallback)($=>{b&&R(),z(null),pe($)},[pe,b,R]),pt=b&&L[c]?L[c]:null,Qi=pt?pt.nodes:i,ri=pt?pt.edges:a,di=ju(e);return(0,H.jsxs)("div",{className:"flex flex-col h-screen bg-[#0a0f1a] text-slate-200 overflow-hidden",children:[(0,H.jsxs)("header",{className:"flex items-center justify-between px-4 py-2 bg-[#0d1117] border-b border-slate-800",children:[(0,H.jsxs)("div",{className:"flex items-center gap-3",children:[(0,H.jsx)("div",{className:"w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center",children:(0,H.jsx)("span",{className:"text-white text-lg font-bold",children:"\u2192"})}),(0,H.jsxs)("div",{children:[(0,H.jsxs)("h1",{className:"text-base font-display font-bold text-white tracking-tight flex items-center gap-2",children:["Pointer G\xF6rselle\u015Ftirici",(0,H.jsxs)("span",{className:"text-[10px] font-mono font-normal text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded px-1.5 py-0.5 cursor-help",title:Wg.slice(0,2).map($=>`v${$.v} (${$.d})
`+$.notes.map(ce=>"\u2022 "+ce).join(`
`)).join(`

`),children:["v",Fg]})]}),(0,H.jsx)("p",{className:"text-[10px] text-slate-500",children:"\u0130nteraktif C/C++ Pointer \xD6\u011Frenme Arac\u0131"})]})]}),b&&L.length>1&&(0,H.jsx)("div",{className:"flex-1 min-w-0 mx-6 max-w-[900px]",children:(0,H.jsx)(Hc,{steps:L,stepIdx:c,onSeek:$=>{E(!1),B($)}})}),(0,H.jsx)("div",{className:"flex items-center gap-2",children:(0,H.jsxs)("span",{className:"text-[10px] font-mono text-slate-600",children:[(Qi??[]).length," d\xFC\u011F\xFCm \u2022 ",(ri??[]).length," ba\u011Flant\u0131"]})})]}),(0,H.jsx)(wb,{onAddVariable:Be,onAddPointer:ye,onClear:lt,onZoomIn:Mn,onZoomOut:te,onReset:bt,onFit:wn}),(0,H.jsx)("div",{className:"flex items-center gap-2 px-4 py-1.5 bg-[#0d1117] border-b border-slate-800 flex-wrap",children:b?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{onClick:R,className:"flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-rose-600 hover:bg-rose-500 text-white transition-colors",title:"\xC7al\u0131\u015Fmay\u0131 durdur ve d\xFCzenlemeye d\xF6n",children:[(0,H.jsx)(uk,{className:"w-3.5 h-3.5"})," Durdur"]}),(0,H.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,H.jsx)("button",{onClick:()=>{E(!1),B(0)},className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Ba\u015Fa d\xF6n",children:(0,H.jsx)(qu,{className:"w-3.5 h-3.5"})}),(0,H.jsx)("button",{onClick:ge,disabled:c===0,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"\xD6nceki ad\u0131m",children:(0,H.jsx)(lk,{className:"w-3.5 h-3.5"})}),y?(0,H.jsx)("button",{onClick:()=>E(!1),className:"p-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white",title:"Duraklat",children:(0,H.jsx)(ak,{className:"w-3.5 h-3.5"})}):(0,H.jsx)("button",{onClick:()=>{c>=L.length-1&&B(0),E(!0)},className:"p-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white",title:"Oynat",children:(0,H.jsx)(Ia,{className:"w-3.5 h-3.5"})}),(0,H.jsx)("button",{onClick:F,disabled:c>=L.length-1,className:"p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40",title:"Sonraki ad\u0131m",children:(0,H.jsx)(rk,{className:"w-3.5 h-3.5"})}),(0,H.jsxs)("span",{className:"text-[11px] font-mono text-slate-400 ml-1",children:["Ad\u0131m ",c+1," / ",L.length]}),(0,H.jsx)("div",{className:"h-5 w-px bg-slate-700"}),(0,H.jsx)("span",{className:"text-[10px] text-slate-500",children:"H\u0131z:"}),nh.map(($,ce)=>(0,H.jsx)("button",{onClick:()=>x(ce),className:`px-1.5 py-0.5 text-[10px] rounded ${O===ce?"bg-cyan-600 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,children:$.label},ce))]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("button",{onClick:T,className:`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${di?"bg-emerald-600 hover:bg-emerald-500 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`,title:di?"Kodu ad\u0131m ad\u0131m \xE7al\u0131\u015Ft\u0131r":"main() i\xE7eren tam bir program gerekir",children:[(0,H.jsx)(Ia,{className:"w-3.5 h-3.5"})," Kodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r"]}),(0,H.jsx)("span",{className:"text-[11px] text-slate-500",children:di?"Ger\xE7ek d\xF6ng\xFCl\xFC kodu (while / for / do-while) \xE7al\u0131\u015Ft\u0131r\u0131p ad\u0131m ad\u0131m izleyin.":"Basit pointer \xF6rnekleri otomatik \xE7izilir \u2014 \xE7al\u0131\u015Ft\u0131rmak i\xE7in main() yaz\u0131n."}),(0,H.jsxs)("button",{onClick:wt,className:"ml-auto flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300",title:"Bu kodu i\xE7eren ba\u011Flant\u0131y\u0131 kopyala",children:[(0,H.jsx)(ck,{className:"w-3.5 h-3.5"})," Ba\u011Flant\u0131"]}),Je&&(0,H.jsx)("span",{className:"text-[11px] text-emerald-400",children:Je})]})}),D&&(0,H.jsxs)("div",{className:"flex items-start gap-2 px-4 py-1.5 bg-rose-950/40 border-b border-rose-900 text-xs text-rose-300",children:[(0,H.jsx)(Gu,{className:"w-3.5 h-3.5 mt-0.5 flex-shrink-0"}),(0,H.jsxs)("span",{children:[D.line?`Sat\u0131r ${D.line}: `:"",D.message]})]}),(0,H.jsxs)("div",{className:"flex flex-1 overflow-hidden relative",children:[(0,H.jsx)("div",{className:"flex-shrink-0",style:{width:Y},children:(0,H.jsx)(Nb,{code:e,onCodeChange:U,errors:r,highlightLine:pt?pt.line:void 0,callerLines:pt?.callerLines,callStack:pt?.callStack,closing:!!pt&&/fonksiyondan çıkılıyor/.test(pt.description),readOnly:b})}),(0,H.jsx)("div",{onMouseDown:re,className:"group relative w-2 flex-shrink-0 cursor-col-resize bg-slate-800 hover:bg-cyan-600 active:bg-cyan-500 transition-colors flex items-center justify-center",title:"Kod panelini geni\u015Fletmek/daraltmak i\xE7in s\xFCr\xFCkleyin",children:(0,H.jsx)("div",{className:"h-8 w-0.5 rounded bg-slate-600 group-hover:bg-white/80"})}),(0,H.jsxs)("div",{className:"flex-1 relative",children:[(0,H.jsx)(Tb,{nodes:Qi,edges:ri,onNodeMove:Z,onHover:o,hoveredInfo:s,resetSignal:N}),di&&!b&&(0,H.jsx)("div",{className:"absolute inset-0 flex items-center justify-center pointer-events-none px-4",children:(0,H.jsxs)("div",{className:"bg-[#0d1117]/92 border border-emerald-800/60 rounded-xl px-6 py-5 text-center max-w-sm shadow-xl",children:[(0,H.jsx)("p",{className:"text-emerald-400 text-3xl mb-2",children:"\u25B6"}),(0,H.jsx)("p",{className:"text-slate-100 text-sm font-semibold mb-1.5",children:"Bu kod \xE7al\u0131\u015Ft\u0131r\u0131labilir bir programd\u0131r"}),(0,H.jsxs)("p",{className:"text-slate-400 text-xs leading-relaxed",children:["Yukar\u0131daki ye\u015Fil ",(0,H.jsx)("span",{className:"text-emerald-400 font-semibold",children:"\u201CKodu Ad\u0131m Ad\u0131m \xC7al\u0131\u015Ft\u0131r\u201D"})," butonuna bas\u0131n. D\xFC\u011F\xFCmlerin olu\u015Fmas\u0131, pointer hareketleri ve her d\xFC\u011F\xFCm\xFCn HEAP / STACK b\xF6lgesi ad\u0131m ad\u0131m canland\u0131r\u0131lacak."]})]})}),(0,H.jsx)(Mb,{hoverInfo:s,nodes:Qi,edges:ri})]}),b?(0,H.jsx)("div",{className:"flex-shrink-0 w-80 lg:w-96",children:(0,H.jsx)(Zc,{current:pt,stepIdx:c,total:L.length,finished:c>=L.length-1,prev:L[c-1]??null,next:L[c+1]??null})}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)("div",{className:`flex-shrink-0 transition-all duration-300 ${d?"w-72 lg:w-80":"w-0"}`,children:(0,H.jsx)(th,{isOpen:d,onToggle:()=>k($=>!$),onLoadExample:Gt})}),!d&&(0,H.jsx)(th,{isOpen:!1,onToggle:()=>k(!0),onLoadExample:Gt})]})]})]})}var lh=Oe(nt());(0,ah.createRoot)(document.getElementById("root")).render((0,lh.jsx)(td,{}));})();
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
