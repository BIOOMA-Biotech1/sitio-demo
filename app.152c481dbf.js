/*!
 * GSAP 3.12.5
 * https://gsap.com
 * 
 * @license Copyright 2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).window=t.window||{})}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function P(t){return(i=yt(t,ot))&&ze}function Q(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function R(t,e){return!e&&console.warn(t)}function S(t,e){return t&&(ot[t]=e)&&i&&(i[t]=e)||ot}function T(){return 0}function ea(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=gt.length;r--&&!gt[r].targetTest(i););e=gt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Vt(t[r],e)))||t.splice(r,1);return t}function fa(t){return t._gsap||ea(Mt(t))[0]._gsap}function ga(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ha(t,e){return(t=t.split(",")).forEach(e)||t}function ia(t){return Math.round(1e5*t)/1e5||0}function ja(t){return Math.round(1e7*t)/1e7||0}function ka(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function la(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function ma(){var t,e,r=dt.length,i=dt.slice(0);for(ct={},t=dt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function na(t,e,r,i){dt.length&&!L&&ma(),t.render(e,r,i||L&&e<0&&(t._initted||t._startAt)),dt.length&&!L&&ma()}function oa(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(at).length<2?e:r(t)?t.trim():t}function pa(t){return t}function qa(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function ta(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?ta(t[r]||(t[r]={}),e[r]):e[r]);return t}function ua(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function va(t){var e=t.parent||I,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}(Z(t.keyframes)):qa;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function xa(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function ya(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function za(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Aa(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Ca(t,e,r,i){return t._startAt&&(L?t._startAt.revert(ht):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Ea(t){return t._repeat?Tt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ga(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ha(t){return t._end=ja(t._start+(t._tDur/Math.abs(t._ts||t._rts||X)||0))}function Ia(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=ja(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ha(t),r._dirty||Aa(r,t)),t}function Ja(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ga(t.rawTime(),e),(!e._dur||Ot(0,e.totalDuration(),r)-e._tTime>X)&&e.render(r,!0)),Aa(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-X}}function Ka(e,r,i,n){return r.parent&&za(r),r._start=ja((t(i)?i:i||e!==I?xt(e,i,r):e._time)+r._delay),r._end=ja(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),xa(e,r,"_first","_last",e._sort?"_start":0),bt(r)||(e._recent=r),n||Ja(e,r),e._ts<0&&Ia(e,e._tTime),e}function La(t,e){return(ot.ScrollTrigger||Q("scrollTrigger",e))&&ot.ScrollTrigger.create(e,t)}function Ma(t,e,r,i,n){return Qt(t,e,n),t._initted?!r&&t._pt&&!L&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==Rt.frame?(dt.push(t),t._lazy=[n,i],1):void 0:1}function Ra(t,e,r,i){var n=t._repeat,a=ja(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:ja(a*(n+1)+t._rDelay*n):a,0<s&&!i&&Ia(t,t._tTime=t._tDur*s),t.parent&&Ha(t),r||Aa(t.parent,t),t}function Sa(t){return t instanceof Xt?Aa(t):Ra(t,t._dur)}function Va(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new $t(r[0],u,r[1+o])}function Wa(t,e){return t||0===t?e(t):e}function Ya(t,e){return r(t)&&(e=st.exec(t))?e[1]:""}function _a(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function cb(r){return r=Mt(r)[0]||R("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Mt(t,e.querySelectorAll?e:e===r?R("Invalid scope")||a.createElement("div"):r)}}function db(t){return t.sort(function(){return.5-Math.random()})}function eb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=jt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,d=(r||p).length,c=y[d];if(!c){if(!(f="auto"===p.grid?0:(p.grid||[1,U])[1])){for(h=-U;h<(h=r[f++].getBoundingClientRect().left)&&f<d;);f<d&&f--}for(c=y[d]=[],i=T?Math.min(f,d)*w-.5:m%f,n=f===U?0:T?d*x/f-.5:m/f|0,l=U,u=h=0;u<d;u++)a=u%f-i,s=n-(u/f|0),c[u]=o=b?Math.abs("y"===b?s:a):K(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&db(c),c.max=h-l,c.min=l,c.v=d=(parseFloat(p.amount)||parseFloat(p.each)*(d<f?d-1:b?"y"===b?d/f:f:Math.max(f,d/f))||0)*("edges"===m?-1:1),c.b=d<0?g-d:g,c.u=Ya(p.amount||p.each)||0,_=_&&d<0?Yt(_):_}return d=(c[t]-c.min)/c.max||0,ja(c.b+(_?_(d):d)*c.v)+c.u}}function fb(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=ja(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:Ya(e))}}function gb(h,e){var l,f,r=Z(h);return!r&&v(h)&&(l=r=h.radius||U,h.values?(h=Mt(h.values),(f=!t(h[0]))&&(l*=l)):h=fb(h.increment)),Wa(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=U,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+Ya(e)}:fb(h))}function hb(t,e,r,i){return Wa(Z(t)?!e:!0===r?!!(r=0):!i,function(){return Z(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function lb(e,r,t){return Wa(t,function(t){return e[~~r(t)]})}function ob(t){for(var e,r,i,n,a=0,s="";~(e=t.indexOf("random(",a));)i=t.indexOf(")",e),n="["===t.charAt(e+7),r=t.substr(e+7,i-e-7).match(n?at:tt),s+=t.substr(a,e-a)+hb(n?r:+r[0],n?0:+r[1],+r[2]||1e-5),a=i+1;return s+t.substr(a,t.length-a)}function rb(t,e,r){var i,n,a,s=t.labels,o=U;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function tb(t){return za(t),t.scrollTrigger&&t.scrollTrigger.kill(!!L),t.progress()<1&&Ct(t,"onInterrupt"),t}function wb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:T,render:he,add:Wt,kill:ce,modifier:fe,rawVars:0},a={targetTest:0,get:0,getSetter:ne,aliases:{},register:0};if(Ft(),t!==i){if(pt[e])return;qa(i,qa(ua(t,n),a)),yt(i.prototype,yt(n,ua(t,a))),pt[i.prop=e]=i,t.targetTest&&(gt.push(i),ft[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}S(e,i),t.register&&t.register(ze,i,_e)}else At.push(t)}function zb(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*St+.5|0}function Ab(e,r,i){var n,a,s,o,u,h,l,f,d,c,p=e?t(e)?[e>>16,e>>8&St,e&St]:0:zt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),zt[e])p=zt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&St,p&St,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&St,e&St]}else if("hsl"===e.substr(0,3))if(p=c=e.match(tt),r){if(~e.indexOf("="))return p=e.match(et),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=zb(o+1/3,n,a),p[1]=zb(o,n,a),p[2]=zb(o-1/3,n,a);else p=e.match(tt)||zt.transparent;p=p.map(Number)}return r&&!c&&(n=p[0]/St,a=p[1]/St,s=p[2]/St,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(d=l-f,u=.5<h?d/(2-l-f):d/(l+f),o=l===n?(a-s)/d+(a<s?6:0):l===a?(s-n)/d+2:(n-a)/d+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Bb(t){var r=[],i=[],n=-1;return t.split(Et).forEach(function(t){var e=t.match(rt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Cb(t,e,r){var i,n,a,s,o="",u=(t+o).match(Et),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Ab(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Bb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(Et,"1").split(rt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(Et)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Fb(t){var e,r=t.join(" ");if(Et.lastIndex=0,Et.test(r))return e=Dt.test(r),t[1]=Cb(t[1],e),t[0]=Cb(t[0],e,Bb(t[1])),!0}function Ob(t){var e=(t+"").split("("),r=Lt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Bt,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(oa)):Lt._CE&&It.test(t)?Lt._CE("",t):r}function Qb(t,e){for(var r,i=t._first;i;)i instanceof Xt?Qb(i,e):!i.vars.yoyoEase||i._yoyo&&i._repeat||i._yoyo===e||(i.timeline?Qb(i.timeline,e):(r=i._ease,i._ease=i._yEase,i._yEase=r,i._yoyo=e)),i=i._next}function Sb(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ha(t,function(t){for(var e in Lt[t]=ot[t]=a,Lt[n=t.toLowerCase()]=r,a)Lt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Lt[t+"."+e]=a[e]}),a}function Tb(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Ub(r,t,e){function Jm(t){return 1===t?1:i*Math.pow(2,-10*t)*H((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/N*(Math.asin(1/i)||0),s="out"===r?Jm:"in"===r?function(t){return 1-Jm(1-t)}:Tb(Jm);return n=N/n,s.config=function(t,e){return Ub(r,t,e)},s}function Vb(e,r){function Rm(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Rm:"in"===e?function(t){return 1-Rm(1-t)}:Tb(Rm);return t.config=function(t){return Vb(e,t)},t}var F,L,l,I,h,n,a,i,o,f,d,c,p,_,m,g,b,O,k,M,C,A,z,E,D,B,Y,j,q={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},V={duration:.5,overwrite:!1,delay:0},U=1e8,X=1/U,N=2*Math.PI,G=N/4,W=0,K=Math.sqrt,J=Math.cos,H=Math.sin,$="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},Z=Array.isArray,tt=/(?:-?\.?\d|\.)+/gi,et=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,rt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,it=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,nt=/[+-]=-?[.\d]+/,at=/[^,'"\[\]\s]+/gi,st=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ot={},ut={suppressEvents:!0,isStart:!0,kill:!1},ht={suppressEvents:!0,kill:!1},lt={suppressEvents:!0},ft={},dt=[],ct={},pt={},_t={},mt=30,gt=[],vt="",yt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},Tt=function _animationCycle(t,e){var r=Math.floor(t/=e);return t&&r===t?r-1:r},bt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},wt={_start:0,endTime:T,totalDuration:T},xt=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||wt,h=t.duration()>=U?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*(Z(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Ot=function _clamp(t,e,r){return r<t?t:e<r?e:r},kt=[].slice,Mt=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&Ft()?Z(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||_a(t,1)?i.push.apply(i,Mt(t)):i.push(t)})||i}(t,i):_a(t)?kt.call(t,0):t?[t]:[]:kt.call((e||a).querySelectorAll(t),0)},Pt=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Wa(n,function(t){return r+((t-e)/a*s||0)})},Ct=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&dt.length&&ma(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},At=[],St=255,zt={aqua:[0,St,St],lime:[0,St,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,St],navy:[0,0,128],white:[St,St,St],olive:[128,128,0],yellow:[St,St,0],orange:[St,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[St,0,0],pink:[St,192,203],cyan:[0,St,St],transparent:[St,St,St,0]},Et=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in zt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Dt=/hsl[a]?\(/,Rt=(k=Date.now,M=500,C=33,A=k(),z=A,D=E=1e3/240,g={time:0,frame:0,tick:function tick(){yl(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ot.gsap=ze,(h.gsapVersions||(h.gsapVersions=[])).push(ze.version),P(i||h.GreenSockGlobals||!h.gsap&&h||{}),At.forEach(wb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,D-1e3*g.time+1|0)},c=1,yl(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),c=0,_=T},lagSmoothing:function lagSmoothing(t,e){M=t||1/0,C=Math.min(e||33,M)},fps:function fps(t){E=1e3/(t||240),D=1e3*g.time+E},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),B[e?"unshift":"push"](a),Ft(),a},remove:function remove(t,e){~(e=B.indexOf(t))&&B.splice(e,1)&&e<=O&&O--},_listeners:B=[]}),Ft=function _wake(){return!c&&Rt.wake()},Lt={},It=/^[\d.\-M][\d.\-,\s]/,Bt=/["']/g,Yt=function _invertEase(e){return function(t){return 1-e(1-t)}},jt=function _parseEase(t,e){return t&&(s(t)?t:Lt[t]||Ob(t))||e};function yl(t){var e,r,i,n,a=k()-z,s=!0===t;if((M<a||a<0)&&(A+=a-C),(0<(e=(i=(z+=a)-A)-D)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,D+=e+(E<=e?4:E-e),r=1),s||(p=_(yl)),r)for(O=0;O<B.length;O++)B[O](i,b,n,t)}function gn(t){return t<j?Y*t*t:t<.7272727272727273?Y*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?Y*(t-=2.25/2.75)*t+.9375:Y*Math.pow(t-2.625/2.75,2)+.984375}ha("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Sb(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Lt.Linear.easeNone=Lt.none=Lt.Linear.easeIn,Sb("Elastic",Ub("in"),Ub("out"),Ub()),Y=7.5625,j=1/2.75,Sb("Bounce",function(t){return 1-gn(1-t)},gn),Sb("Expo",function(t){return t?Math.pow(2,10*(t-1)):0}),Sb("Circ",function(t){return-(K(1-t*t)-1)}),Sb("Sine",function(t){return 1===t?1:1-J(t*G)}),Sb("Back",Vb("in"),Vb("out"),Vb()),Lt.SteppedEase=Lt.steps=ot.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Ot(0,.99999999,t)|0)+n)*r}}},V.ease=Lt["quad.out"],ha("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return vt+=t+","+t+"Params,"});var qt,Vt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ga,this.set=e?e.getSetter:ne},Ut=((qt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},qt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},qt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Ra(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},qt.totalTime=function totalTime(t,e){if(Ft(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Ia(this,t),!r._dp||r.parent||Ja(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&Ka(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===X||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),na(this,t,e)),this},qt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Ea(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},qt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<this.rawTime()?1:0},qt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Ea(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},qt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?Tt(this._tTime,r)+1:1},qt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-X?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ga(this.parent._time,this):this._tTime;return this._rts=+t||0,this._ts=this._ps||t===-X?0:this._rts,this.totalTime(Ot(-Math.abs(this._delay),this._tDur,r),!1!==e),Ha(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},qt.paused=function paused(t){return arguments.length?(this._ps!==t&&((this._ps=t)?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ft(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,1===this.progress()&&Math.abs(this._zTime)!==X&&(this._tTime-=X)))),this):this._ps},qt.startTime=function startTime(t){if(arguments.length){this._start=t;var e=this.parent||this._dp;return!e||!e._sort&&this.parent||Ka(e,this,t-this._delay),this}return this._start},qt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},qt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ga(e.rawTime(t),this):this._tTime:this._tTime},qt.revert=function revert(t){void 0===t&&(t=lt);var e=L;return L=t,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),L=e,this},qt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},qt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Sa(this)):-2===this._repeat?1/0:this._repeat},qt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Sa(this),e?this.time(e):this}return this._rDelay},qt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},qt.seek=function seek(t,e){return this.totalTime(xt(this,t),w(e))},qt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e))},qt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},qt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},qt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},qt.resume=function resume(){return this.paused(!1)},qt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-X:0)),this):this._rts<0},qt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-X,this},qt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-X))},qt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},qt.then=function then(t){var i=this;return new Promise(function(e){function Co(){var t=i.then;i.then=null,s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:pa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Co():i._prom=Co})},qt.kill=function kill(){tb(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ra(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),c||Rt.wake()}qa(Ut.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-X,_prom:0,_ps:!1,_rts:1});var Xt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),I&&Ka(t.parent||I,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&La(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Va(0,arguments,this),this},e.from=function from(t,e,r){return Va(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Va(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,va(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new $t(t,e,xt(this,r),1),this},e.call=function call(t,e,r){return Ka(this,$t.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new $t(t,r,xt(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,va(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,va(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,d,c,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:ja(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==I&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(c=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=ja(v%o),v===m?(s=this._repeat,i=g):((s=~~(v/o))&&s===v/o&&(i=g,s--),g<i&&(i=g)),d=Tt(this._tTime,o),!_&&this._tTime&&d!==s&&this._tTime-d*o-this._dur<=0&&(d=s),c&&1&s&&(i=g-i,p=1),s!==d&&!this._lock){var T=c&&1&d,b=T===(c&&1&s);if(s<d&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:ja(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&Ct(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this;Qb(this,p)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,ja(_),ja(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&i&&!e&&!s&&(Ct(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-X);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||L&&(n._initted||n._startAt)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-X:X);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-X)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ha(this),this.render(t,e,r);this._onUpdate&&!e&&Ct(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||za(this,1),e||t<0&&!_||!v&&!_&&m||(Ct(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=xt(this,i,e)),!(e instanceof Ut)){if(Z(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=$t.delayedCall(0,e)}return this!==e?Ka(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-U);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof $t?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(ya(this,t),t===this._recent&&(this._recent=this._last),Aa(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ja(Rt.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=xt(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=$t.delayedCall(0,e||T,r);return i.data="isPause",this._hasPause=1,Ka(this,i,xt(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=xt(this,t);e;)e._start===t&&"isPause"===e.data&&za(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Nt!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Mt(e),s=this._first,o=t(r);s;)s instanceof $t?la(s._targets,a)&&(o?(!Nt||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=xt(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=$t.to(i,qa({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||X,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Ra(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,qa({startAt:{time:xt(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),rb(this,xt(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),rb(this,xt(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+X)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);for(var i,n=this._first,a=this.labels;n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Aa(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Aa(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=U;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,Ka(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=r/a._ts,a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Ra(a,a===I&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(I._ts&&(na(I,Ga(t,I)),f=Rt.frame),Rt.frame>=mt){mt+=q.autoSleep||120;var e=I._first;if((!e||!e._ts)&&q.autoSleep&&Rt._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||Rt.sleep()}}},Timeline}(Ut);qa(Xt.prototype,{_lock:0,_hasPause:0,_forcing:0});function ac(t,e,i,n,a,o){var u,h,l,f;if(pt[t]&&!1!==(u=new pt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Kt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||Z(t)||$(t))return r(t)?Kt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Kt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new _e(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==d))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function gc(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if(Z(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Nt,Gt,Wt=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var d,c=t[e],p="get"!==i?i:s(c)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():c,_=s(c)?l?re:te:Zt;if(r(n)&&(~n.indexOf("random(")&&(n=ob(n)),"="===n.charAt(1)&&(!(d=ka(p,n)+(Ya(p)||0))&&0!==d||(n=d))),!f||p!==n||Gt)return isNaN(p*n)||""===n?(c||e in t||Q(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,d,c,p,_=new _e(this._pt,t,e,0,1,ue,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(c=~(i+="").indexOf("random("))&&(i=ob(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(it)||[];o=it.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(d=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:d,c:"="===l.charAt(1)?ka(d,l)-d:parseFloat(l)-d,m:h&&h<4?Math.round:0},m=it.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(nt.test(i)||c)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||q.stringFilter,l)):(d=new _e(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof c?se:ae,0,_),l&&(d.fp=l),u&&d.modifier(u,this,t),this._pt=d)},Qt=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,d,c,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,O=m.yoyoEase,k=m.keyframes,M=m.autoRevert,P=t._dur,C=t._startAt,A=t._targets,S=t.parent,z=S&&"nested"===S.data?S.vars.targets:A,E="auto"===t._overwrite&&!F,D=t.timeline;if(!D||k&&g||(g="none"),t._ease=jt(g,V.ease),t._yEase=O?Yt(jt(!0===O?g:O,V.ease)):0,O&&t._yoyo&&!t._repeat&&(O=t._yEase,t._yEase=t._ease,t._ease=O),t._from=!D&&!!m.runBackwards,!D||k&&!m.stagger){if(p=(l=A[0]?fa(A[0]).harness:0)&&m[l.prop],i=ua(m,ft),C&&(C._zTime<0&&C.progress(1),e<0&&x&&y&&!M?C.render(-1,!0):C.revert(x&&P?ht:ut),C._lazy=0),v){if(za(t._startAt=$t.set(A,qa({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!C&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return Ct(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L||!y&&!M)&&t._startAt.revert(ht),y&&P&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&P&&!C)if(e&&(y=!1),a=qa({overwrite:!1,data:"isFromStart",lazy:y&&!C&&w(T),immediateRender:y,stagger:0,parent:S},i),p&&(a[l.prop]=p),za(t._startAt=$t.set(A,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L?t._startAt.revert(ht):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,X,X);for(t._pt=t._ptCache=0,T=P&&w(T)||T&&!P,n=0;n<A.length;n++){if(h=(o=A[n])._gsap||ea(A)[n]._gsap,t._ptLookup[n]=d={},ct[h.id]&&dt.length&&ma(),c=z===A?n:z.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,c,z)&&(t._pt=s=new _e(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){d[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)pt[a]&&(f=ac(a,i,t,c,o,z))?f.priority&&(u=1):d[a]=s=Wt.call(t,o,a,"get",i[a],c,z,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),E&&t._pt&&(Nt=t,I.killTweensOf(o,d,t.globalTime(e)),_=!t.parent,Nt=0),t._pt&&T&&(ct[h.id]=1)}u&&pe(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,k&&e<=0&&D.render(U,!0,!0)},Kt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?ob(t):t},Jt=vt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ht={};ha(Jt+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Ht[t]=1});var $t=function(D){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,d,c,p=(a=D.call(this,n?r:va(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,T=p.stagger,b=p.overwrite,x=p.keyframes,O=p.defaults,k=p.scrollTrigger,M=p.yoyoEase,P=r.parent||I,C=(Z(e)||$(e)?t(e[0]):"length"in r)?[e]:Mt(e);if(a._targets=C.length?ea(C):R("GSAP target "+e+" not found. https://gsap.com",!q.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=b,x||T||y(_)||y(m)){if(r=a.vars,(s=a.timeline=new Xt({data:"nested",defaults:O||{},targets:P&&"nested"===P.data?P.vars.targets:C})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,T||y(_)||y(m)){if(h=C.length,d=T&&eb(T),v(T))for(l in T)~Jt.indexOf(l)&&((c=c||{})[l]=T[l]);for(o=0;o<h;o++)(u=ua(r,Ht)).stagger=0,M&&(u.yoyoEase=M),c&&yt(u,c),f=C[o],u.duration=+Kt(_,_assertThisInitialized(a),o,f,C),u.delay=(+Kt(m,_assertThisInitialized(a),o,f,C)||0)-a._delay,!T&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,d?d(o,f,C):0),s._ease=Lt.none;s.duration()?_=m=0:a.timeline=0}else if(x){va(qa(s.vars.defaults,{ease:"none"})),s._ease=jt(x.ease||r.ease||"none");var A,S,z,E=0;if(Z(x))x.forEach(function(t){return s.to(C,t,">")}),s.duration();else{for(l in u={},x)"ease"===l||"easeEach"===l||gc(l,x[l],u,x.easeEach);for(l in u)for(A=u[l].sort(function(t,e){return t.t-e.t}),o=E=0;o<A.length;o++)(z={ease:(S=A[o]).e,duration:(S.t-(o?A[o-1].t:0))/100*_})[l]=S.v,s.to(C,z,E),E+=z.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==b||F||(Nt=_assertThisInitialized(a),I.killTweensOf(C),Nt=0),Ka(P,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!x&&a._start===ja(P._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==P.data)&&(a._tTime=-X,a.render(Math.max(0,-m)||0)),k&&La(_assertThisInitialized(a),k),a}_inheritsLoose(Tween,D);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,d=this._time,c=this._tDur,p=this._dur,_=t<0,m=c-X<t&&!_?c:t<X?0:t;if(p){if(m!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=_){if(i=m,l=this.timeline,this._repeat){if(s=p+this._rDelay,this._repeat<-1&&_)return this.totalTime(100*s+t,e,r);if(i=ja(m%s),m===c?(a=this._repeat,i=p):((a=~~(m/s))&&a===ja(m/s)&&(i=p,a--),p<i&&(i=p)),(u=this._yoyo&&1&a)&&(f=this._yEase,i=p-i),o=Tt(this._tTime,s),i===d&&!r&&this._initted&&a===o)return this._tTime=m,this;a!==o&&(l&&this._yEase&&Qb(l,u),this.vars.repeatRefresh&&!u&&!this._lock&&this._time!==s&&this._initted&&(this._lock=r=1,this.render(ja(s*a),!0).invalidate()._lock=0))}if(!this._initted){if(Ma(this,_?t:i,r,e,m))return this._tTime=0,this;if(!(d===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(p!==this._dur)return this.render(t,e,r)}if(this._tTime=m,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=h=(f||this._ease)(i/p),this._from&&(this.ratio=h=1-h),i&&!d&&!e&&!a&&(Ct(this,"onStart"),this._tTime!==m))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(_&&Ca(this,t,0,r),Ct(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&Ct(this,"onRepeat"),m!==this._tDur&&m||this._tTime!==m||(_&&!this._onUpdate&&Ca(this,t,0,!0),!t&&p||!(m===this._tDur&&0<this._ts||!m&&this._ts<0)||za(this,1),e||_&&!d||!(m||d||u)||(Ct(this,m===c?"onComplete":"onReverseComplete",!0),!this._prom||m<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!bt(t))||(t._ts<0||t._dp._ts<0)&&!bt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Ot(0,t._tDur,e),a=Tt(l,h),t._yoyo&&1&a&&(u=1-u),a!==Tt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||L||i||t._zTime===X||!e&&t._zTime){if(!t._initted&&Ma(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?X:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Ca(t,e,0,!0),t._onUpdate&&!r&&Ct(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&Ct(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&za(t,1),r||L||(Ct(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),D.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){c||Rt.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||Qt(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,d=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!d)for(d=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Gt=1,t.vars[e]="+=0",Qt(t,s),Gt=0,o?R(e+" not eligible for reset"):1;d.push(u)}for(f=d.length;f--;)(u=(h=d[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ia(r)+Ya(h.e)),h.b&&(h.b=u.s+Ya(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(Ia(this,0),this.parent||xa(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?tb(this):this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Nt&&!0!==Nt.vars.overwrite)._first||tb(this),this.parent&&i!==this.timeline.totalDuration()&&Ra(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,d=t?Mt(t):f,c=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,d))return"all"===e&&(this._pt=0),tb(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ha(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?fa(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=yt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~d.indexOf(f[l]))for(u in a=c[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||ya(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&tb(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Va(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Va(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return I.killTweensOf(t,e,r)},Tween}(Ut);qa($t.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ha("staggerTo,staggerFrom,staggerFromTo",function(r){$t[r]=function(){var t=new Xt,e=kt.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function oc(t,e,r){return t.setAttribute(e,r)}function wc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var Zt=function _setterPlain(t,e,r){return t[e]=r},te=function _setterFunc(t,e,r){return t[e](r)},re=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ne=function _getSetter(t,e){return s(t[e])?te:u(t[e])&&t.setAttribute?oc:Zt},ae=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},se=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ue=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},he=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},fe=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},ce=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?ya(this,i,"_pt"):i.dep||(e=1),i=r;return!e},pe=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},_e=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=wc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||ae,this.d=s||this,this.set=o||Zt,this.pr=u||0,(this._next=t)&&(t._prev=this)}ha(vt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(t){return ft[t]=1}),ot.TweenMax=ot.TweenLite=$t,ot.TimelineLite=ot.TimelineMax=Xt,I=new Xt({sortChildren:!1,defaults:V,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),q.stringFilter=Fb;function Ec(t){return(ye[t]||Te).map(function(t){return t()})}function Fc(){var t=Date.now(),o=[];2<t-Oe&&(Ec("matchMediaInit"),ge.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Ec("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Oe=t,Ec("matchMedia"))}var me,ge=[],ye={},Te=[],Oe=0,Me=0,Pe=((me=Context.prototype).add=function add(t,i,n){function Gw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=cb(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Gw,t===s?Gw(a,function(t){return a.add(null,t)}):t?a[t]=Gw:Gw},me.ignore=function ignore(t){var e=l;l=null,t(this),l=e},me.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof $t&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},me.clear=function clear(){this._r.length=this.data.length=0},me.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Xt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof $t||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t)for(var e=ge.length;e--;)ge[e].id===this.id&&ge.splice(e,1)},me.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&cb(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Me++,t&&this.add(t)}var Ce,Ae=((Ce=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Pe(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(ge.indexOf(s)<0&&ge.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Fc):i.addEventListener("change",Fc));return a&&e(s,function(t){return s.add(null,t)}),this},Ce.revert=function revert(t){this.kill(t||{})},Ce.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var Se={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return wb(t)})},timeline:function timeline(t){return new Xt(t)},getTweensOf:function getTweensOf(t,e){return I.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Mt(i)[0]);var a=fa(i||{}).get,s=e?pa:oa;return"native"===e&&(e=""),i?t?s((pt[t]&&pt[t].get||a)(i,t,e,n)):function(t,e,r){return s((pt[t]&&pt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Mt(r)).length){var n=r.map(function(t){return ze.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=pt[e],o=fa(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;d._pt=0,e.init(r,i?t+i:t,d,0,[r]),e.render(1,e),d._pt&&he(1,d)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function $x(t,e,r){return n.resetTo(i,t,e,r)}var r,n=ze.to(t,yt(((r={})[i]="+=0.1",r.paused=!0,r),e||{}));return $x.tween=n,$x},isTweening:function isTweening(t){return 0<I.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=jt(t.ease,V.ease)),ta(V,t||{})},config:function config(t){return ta(q,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!pt[t]&&!ot[t]&&R(i+" effect requires "+t+" plugin.")}),_t[i]=function(t,e,r){return n(Mt(t),qa(e||{},a),r)},r&&(Xt.prototype[i]=function(t,e,r){return this.add(_t[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Lt[t]=jt(e)},parseEase:function parseEase(t,e){return arguments.length?jt(t,e):Lt},getById:function getById(t){return I.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Xt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),I.remove(n),n._dp=0,n._time=n._tTime=I._time,r=I._first;r;)i=r._next,!e&&!r._dur&&r instanceof $t&&r.vars.onComplete===r._targets[0]||Ka(n,r,r._start-r._delay),r=i;return Ka(I,n,0),n},context:function context(t,e){return t?new Pe(t,e):l},matchMedia:function matchMedia(t){return new Ae(t)},matchMediaRefresh:function matchMediaRefresh(){return ge.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Fc()},addEventListener:function addEventListener(t,e){var r=ye[t]||(ye[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=ye[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return Z(e)?lb(e,wrap(0,e.length),t):Wa(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return Z(e)?lb(e,wrapYoyo(0,e.length-1),t):Wa(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:eb,random:hb,snap:gb,normalize:function normalize(t,e,r){return Pt(t,e,0,1,r)},getUnit:Ya,clamp:function clamp(e,r,t){return Wa(t,function(t){return Ot(e,r,t)})},splitColor:Ab,toArray:Mt,selector:cb,mapRange:Pt,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||Ya(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),d={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if(Z(e)&&!Z(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=yt(Z(e)?[]:{},e));if(!u){for(s in i)Wt.call(d,e,s,"get",i[s]);a=function func(t){return he(t,d)||(f?e.p:e)}}}return Wa(t,a)},shuffle:db},install:P,effects:_t,ticker:Rt,updateRoot:Xt.updateRoot,plugins:pt,globalTimeline:I,core:{PropTween:_e,globals:S,Tween:$t,Timeline:Xt,Animation:Ut,getCache:fa,_removeLinkedListItem:ya,reverting:function reverting(){return L},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ha("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return Se[t]=$t[t]}),Rt.add(Xt.updateRoot),d=Se.to({},{duration:0});function Jc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Lc(t,a){return{name:t,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ha(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Jc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var ze=Se.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)L?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Lc("roundProps",fb),Lc("modifiers"),Lc("snap",gb))||Se;$t.version=Xt.version=ze.version="3.12.5",o=1,x()&&Ft();function vd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function wd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function xd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function yd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function zd(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Ad(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Bd(t,e,r){return t.style[e]=r}function Cd(t,e,r){return t.style.setProperty(e,r)}function Dd(t,e,r){return t._gsap[e]=r}function Ed(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Fd(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Gd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Jd(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in ar&&n){if(this.tfm=this.tfm||{},"transform"===t)return dr.transform.split(",").forEach(function(t){return Jd.call(r,t,e)});if(~(t=dr[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=yr(i,t)}):this.tfm[t]=a.x?a[t]:yr(i,t),t===pr&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(cr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(pr,e,"")),t=cr}(n||e)&&this.props.push(t,e,n[t])}function Kd(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Ld(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(hr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=Be())&&t.isStart||n[cr]||(Kd(n),a.zOrigin&&n[pr]&&(n[pr]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Md(t,e){var r={target:t,props:[],revert:Ld,save:Jd};return t._gsap||ze.core.getCache(t),e&&e.split(",").forEach(function(t){return r.save(t)}),r}function Od(t,e){var r=De.createElementNS?De.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):De.createElement(t);return r&&r.style?r:De.createElement(t)}function Pd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(hr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Pd(t,mr(e)||e,1)||""}function Sd(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Ee=window,De=Ee.document,Re=De.documentElement,Le=Od("div")||{style:{}},Od("div"),cr=mr(cr),pr=cr+"Origin",Le.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ye=!!mr("perspective"),Be=ze.core.reverting,Fe=1)}function Td(t){var e,r=Od("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=this.parentNode,n=this.nextSibling,a=this.style.cssText;if(Re.appendChild(r),r.appendChild(this),this.style.display="block",t)try{e=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=Td}catch(t){}else this._gsapBBox&&(e=this._gsapBBox());return i&&(n?i.insertBefore(this,n):i.appendChild(this)),Re.removeChild(r),this.style.cssText=a,e}function Ud(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Vd(e){var r;try{r=e.getBBox()}catch(t){r=Td.call(e,!0)}return r&&(r.width||r.height)||e.getBBox===Td||(r=Td.call(e,!0)),!r||r.width||r.x||r.y?r:{x:+Ud(e,["x","cx","x1"])||0,y:+Ud(e,["y","cy","y1"])||0,width:0,height:0}}function Wd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Vd(t))}function Xd(t,e){if(e){var r,i=t.style;e in ar&&e!==pr&&(e=cr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(hr,"-$1").toLowerCase())):i.removeAttribute(e)}}function Yd(t,e,r,i,n,a){var s=new _e(t._pt,e,r,0,1,a?Ad:zd);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function _d(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Le.style,f=lr.test(e),d="svg"===t.tagName.toLowerCase(),c=(d?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||gr[i]||gr[h])return u;if("px"===h||p||(u=_d(t,e,r,"px")),o=t.getCTM&&Wd(t),(_||"%"===h)&&(ar[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[c],ia(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a=~e.indexOf("adius")||"em"===i&&t.appendChild&&!d?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==De&&a.appendChild||(a=De.body),(s=a._gsap)&&_&&s.width&&f&&s.time===Rt.time&&!s.uncache)return ia(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||vr[Pd(a,"display")]||(l.position=Pd(t,"position")),a===t&&(l.position="static"),a.appendChild(Le),n=Le[c],a.removeChild(Le),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[c],m?t.style[e]=m:Xd(t,e)}return f&&_&&((s=fa(a)).time=Rt.time,s.width=a[c]),ia(p?n*u/100:n&&u?100/n*u:0)}function be(t,e,r,i){if(!r||"none"===r){var n=mr(e,t,1),a=n&&Pd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Pd(t,"borderTopColor"))}var s,o,u,h,l,f,d,c,p,_,m,g=new _e(this._pt,t.style,e,0,1,ue),v=0,y=0;if(g.b=r,g.e=i,r+="","auto"===(i+="")&&(f=t.style[e],t.style[e]=i,i=Pd(t,e)||i,f?t.style[e]=f:Xd(t,e)),Fb(s=[r,i]),i=s[1],u=(r=s[0]).match(rt)||[],(i.match(rt)||[]).length){for(;o=rt.exec(i);)d=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),d!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===d.charAt(1)&&(d=ka(h,d)+m),c=parseFloat(d),_=d.substr((c+"").length),v=rt.lastIndex-_.length,_||(_=_||q.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=_d(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:c-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Ad:zd;return nt.test(i)&&(g.e=0),this._pt=g}function de(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=Tr[r]||r,e[1]=Tr[i]||i,e.join(" ")}function ee(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],ar[r]&&(i=1,r="transformOrigin"===r?pr:cr),Xd(a,r);i&&(Xd(a,cr),u&&(u.svg&&a.removeAttribute("transform"),Or(a,1),u.uncache=1,Kd(s)))}}function ie(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function je(t){var e=Pd(t,cr);return ie(e)?wr:e.substr(7).match(et).map(ia)}function ke(t,e){var r,i,n,a,s=t._gsap||fa(t),o=t.style,u=je(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?wr:u:(u!==wr||t.offsetParent||t===Re||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&t.offsetParent||(a=1,i=t.nextElementSibling,Re.appendChild(t)),u=je(t),n?o.display=n:Xd(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Re.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function le(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||ke(t,!0),f=h.xOrigin||0,d=h.yOrigin||0,c=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==wr&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Vd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-d,h.xOffset=c+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[pr]="0px 0px",a&&(Yd(a,h,"xOrigin",f,w),Yd(a,h,"yOrigin",d,x),Yd(a,h,"xOffset",c,h.xOffset),Yd(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function oe(t,e,r){var i=Ya(e);return ia(parseFloat(e)+parseFloat(_d(t,"x",r+"px",i)))+i}function ve(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?sr:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new _e(t._pt,e,i,n,l,wd),o.e=f,o.u="deg",t._props.push(i),o}function we(t,e){for(var r in e)t[r]=e[r];return t}function xe(t,e,r){var i,n,a,s,o,u,h,l=we({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[cr]=e,i=Or(r,1),Xd(r,cr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[cr],f[cr]=e,i=Or(r,1),f[cr]=a),ar)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=Ya(a)!==(h=Ya(s))?_d(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new _e(t._pt,i,n,o,u-o,vd),t._pt.u=h||0,t._props.push(n));we(i,l)}var Ee,De,Re,Fe,Le,Ie,Be,Ye,qe=Lt.Power0,Ve=Lt.Power1,Ue=Lt.Power2,Xe=Lt.Power3,Ne=Lt.Power4,Ge=Lt.Linear,We=Lt.Quad,Qe=Lt.Cubic,Ke=Lt.Quart,Je=Lt.Quint,He=Lt.Strong,$e=Lt.Elastic,Ze=Lt.Back,tr=Lt.SteppedEase,er=Lt.Bounce,rr=Lt.Sine,ir=Lt.Expo,nr=Lt.Circ,ar={},sr=180/Math.PI,or=Math.PI/180,ur=Math.atan2,hr=/([A-Z])/g,lr=/(left|right|width|margin|padding|x)/i,fr=/[\s,\(]\S/,dr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},cr="transform",pr=cr+"Origin",_r="O,Moz,ms,Ms,Webkit".split(","),mr=function _checkPropPrefix(t,e,r){var i=(e||Le).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(_r[n]+t in i););return n<0?null:(3===n?"ms":0<=n?_r[n]:"")+t},gr={deg:1,rad:1,turn:1},vr={grid:1,flex:1},yr=function _get(t,e,r,i){var n;return Fe||Sd(),e in dr&&"transform"!==e&&~(e=dr[e]).indexOf(",")&&(e=e.split(",")[0]),ar[e]&&"transform"!==e?(n=Or(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:kr(Pd(t,pr))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=br[e]&&br[e](t,e,r)||Pd(t,e)||ga(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?_d(t,e,n,r)+r:n},Tr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},br={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new _e(t._pt,e,r,0,0,ee);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},wr=[1,0,0,1,0,0],xr={},Or=function _parseTransform(t,e){var r=t._gsap||new Vt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,d,c,p,_,m,g,v,y,T,b,w,x,O,k,M,P,C,A,S,z,E,D,R,F=t.style,L=r.scaleX<0,I="deg",B=getComputedStyle(t),Y=Pd(t,pr)||"0";return i=n=a=u=h=l=f=d=c=0,s=o=1,r.svg=!(!t.getCTM||!Wd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[cr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[cr]?B[cr]:"")),F.scale=F.rotate=F.translate="none"),m=ke(t,r.svg),r.svg&&(M=r.uncache?(P=t.getBBox(),Y=r.xOrigin-P.x+"px "+(r.yOrigin-P.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),le(t,M||Y,!!M||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==wr&&(T=m[0],b=m[1],w=m[2],x=m[3],i=O=m[4],n=k=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?ur(b,T)*sr:0,(f=w||x?ur(w,x)*sr+u:0)&&(o*=Math.abs(Math.cos(f*or))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(R=m[6],E=m[7],A=m[8],S=m[9],z=m[10],D=m[11],i=m[12],n=m[13],a=m[14],h=(g=ur(R,z))*sr,g&&(M=O*(v=Math.cos(-g))+A*(y=Math.sin(-g)),P=k*v+S*y,C=R*v+z*y,A=O*-y+A*v,S=k*-y+S*v,z=R*-y+z*v,D=E*-y+D*v,O=M,k=P,R=C),l=(g=ur(-w,z))*sr,g&&(v=Math.cos(-g),D=x*(y=Math.sin(-g))+D*v,T=M=T*v-A*y,b=P=b*v-S*y,w=C=w*v-z*y),u=(g=ur(b,T))*sr,g&&(M=T*(v=Math.cos(g))+b*(y=Math.sin(g)),P=O*v+k*y,b=b*v-T*y,k=k*v-O*y,T=M,O=P),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ia(Math.sqrt(T*T+b*b+w*w)),o=ia(Math.sqrt(k*k+R*R)),g=ur(O,k),f=2e-4<Math.abs(g)?g*sr:0,c=D?1/(D<0?-D:D):0),r.svg&&(M=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!ie(Pd(t,cr)),M&&t.setAttribute("transform",M))),90<Math.abs(f)&&Math.abs(f)<270&&(L?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ia(s),r.scaleY=ia(o),r.rotation=ia(u)+I,r.rotationX=ia(h)+I,r.rotationY=ia(l)+I,r.skewX=f+I,r.skewY=d+I,r.transformPerspective=c+"px",(r.zOrigin=parseFloat(Y.split(" ")[2])||!e&&r.zOrigin||0)&&(F[pr]=kr(Y)),r.xOffset=r.yOffset=0,r.force3D=q.force3D,r.renderTransform=r.svg?zr:Ye?Sr:Mr,r.uncache=0,r},kr=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Mr=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Sr(t,e)},Pr="0deg",Cr="0px",Ar=") ",Sr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,d=r.skewY,c=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Pr||h!==Pr)){var b,w=parseFloat(h)*or,x=Math.sin(w),O=Math.cos(w);w=parseFloat(l)*or,b=Math.cos(w),a=oe(g,a,x*b*-v),s=oe(g,s,-Math.sin(w)*-v),o=oe(g,o,O*b*-v+v)}_!==Cr&&(y+="perspective("+_+Ar),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Cr&&s===Cr&&o===Cr||(y+=o!==Cr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+Ar),u!==Pr&&(y+="rotate("+u+Ar),h!==Pr&&(y+="rotateY("+h+Ar),l!==Pr&&(y+="rotateX("+l+Ar),f===Pr&&d===Pr||(y+="skew("+f+", "+d+Ar),1===c&&1===p||(y+="scale("+c+", "+p+Ar),g.style[cr]=y||"translate(0, 0)"},zr=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,d=o.rotation,c=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),O=parseFloat(f);d=parseFloat(d),c=parseFloat(c),(p=parseFloat(p))&&(c+=p=parseFloat(p),d+=p),d||c?(d*=or,c*=or,r=Math.cos(d)*_,i=Math.sin(d)*_,n=Math.sin(d-c)*-m,a=Math.cos(d-c)*m,c&&(p*=or,s=Math.tan(c-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ia(r),i=ia(i),n=ia(n),a=ia(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||O&&!~(f+"").indexOf("px"))&&(x=_d(g,"x",l,"px"),O=_d(g,"y",f,"px")),(v||y||T||b)&&(x=ia(x+v-(v*r+y*n)+T),O=ia(O+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ia(x+u/100*s.width),O=ia(O+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+O+")",g.setAttribute("transform",s),w&&(g.style[cr]=s)};ha("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});br[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return yr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Er,Dr,Rr,Fr={name:"css",register:Sd,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,d,c,p,_,m,g,v,y,T,b,w=this._props,x=t.style,O=i.vars.startAt;for(d in Fe||Sd(),this.styles=this.styles||Md(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==d&&(o=e[d],!pt[d]||!ac(d,e,i,n,t,a)))if(l=typeof o,f=br[d],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=ob(o)),f)f(this,t,d,o,i)&&(T=1);else if("--"===d.substr(0,2))s=(getComputedStyle(t).getPropertyValue(d)+"").trim(),o+="",Et.lastIndex=0,Et.test(s)||(c=Ya(s),p=Ya(o)),p?c!==p&&(s=_d(t,d,s,p)+p):c&&(o+=c),this.add(x,"setProperty",s,o,n,a,0,0,d),w.push(d),b.push(d,0,x[d]);else if("undefined"!==l){if(O&&d in O?(s="function"==typeof O[d]?O[d].call(i,n,t,a):O[d],r(s)&&~s.indexOf("random(")&&(s=ob(s)),Ya(s+"")||"auto"===s||(s+=q.units[d]||Ya(yr(t,d))||""),"="===(s+"").charAt(1)&&(s=yr(t,d))):s=yr(t,d),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),d in dr&&("autoAlpha"===d&&(1===h&&"hidden"===yr(t,"visibility")&&u&&(h=0),b.push("visibility",0,x.visibility),Yd(this,x,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==d&&"transform"!==d&&~(d=dr[d]).indexOf(",")&&(d=d.split(",")[0])),m=d in ar)if(this.styles.save(d),g||((v=t._gsap).renderTransform&&!e.parseTransform||Or(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new _e(this._pt,x,cr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===d)this._pt=new _e(this._pt,v,"scaleY",v.scaleY,(_?ka(v.scaleY,_+u):u)-v.scaleY||0,vd),this._pt.u=0,w.push("scaleY",d),d+="X";else{if("transformOrigin"===d){b.push(pr,0,x[pr]),o=de(o),v.svg?le(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&Yd(this,v,"zOrigin",v.zOrigin,p),Yd(this,x,d,kr(s),kr(o)));continue}if("svgOrigin"===d){le(t,o,1,y,0,this);continue}if(d in xr){ve(this,v,d,h,_?ka(h,_+o):o);continue}if("smoothOrigin"===d){Yd(this,v,"smooth",v.smooth,o);continue}if("force3D"===d){v[d]=o;continue}if("transform"===d){xe(this,o,t);continue}}else d in x||(d=mr(d)||d);if(m||(u||0===u)&&(h||0===h)&&!fr.test(o)&&d in x)u=u||0,(c=(s+"").substr((h+"").length))!==(p=Ya(o)||(d in q.units?q.units[d]:c))&&(h=_d(t,d,s,p)),this._pt=new _e(this._pt,m?v:x,d,h,(_?ka(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==d||!1===e.autoRound?vd:yd),this._pt.u=p||0,c!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=xd);else if(d in x)be.call(this,t,d,s,_?_+o:o);else if(d in t)this.add(t,d,s||t[d],_?_+o:o,n,a);else if("parseTransform"!==d){Q(d,o);continue}m||(d in x?b.push(d,0,x[d]):b.push(d,1,s||t[d])),w.push(d)}T&&pe(this)},render:function render(t,e){if(e.tween._time||!Be())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:yr,aliases:dr,getSetter:function getSetter(t,e,r){var i=dr[e];return i&&i.indexOf(",")<0&&(e=i),e in ar&&e!==pr&&(t._gsap.x||yr(t,"x"))?r&&Ie===r?"scale"===e?Ed:Dd:(Ie=r||{})&&("scale"===e?Fd:Gd):t.style&&!u(t.style[e])?Bd:~e.indexOf("-")?Cd:ne(t,e)},core:{_removeProperty:Xd,_getMatrix:ke}};ze.utils.checkPrefix=mr,ze.core.getStyleSaver=Md,Rr=ha((Er="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Dr="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){ar[t]=1}),ha(Dr,function(t){q.units[t]="deg",xr[t]=1}),dr[Rr[13]]=Er+","+Dr,ha("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");dr[e[1]]=Rr[e[0]]}),ha("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){q.units[t]="px"}),ze.registerPlugin(Fr);var Lr=ze.registerPlugin(Fr)||ze,Ir=Lr.core.Tween;e.Back=Ze,e.Bounce=er,e.CSSPlugin=Fr,e.Circ=nr,e.Cubic=Qe,e.Elastic=$e,e.Expo=ir,e.Linear=Ge,e.Power0=qe,e.Power1=Ve,e.Power2=Ue,e.Power3=Xe,e.Power4=Ne,e.Quad=We,e.Quart=Ke,e.Quint=Je,e.Sine=rr,e.SteppedEase=tr,e.Strong=He,e.TimelineLite=Xt,e.TimelineMax=Xt,e.TweenLite=$t,e.TweenMax=Ir,e.default=Lr,e.gsap=Lr;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});


(function(){'use strict';
/* ===== 00-util.js ===== */
/* 00-util.js — utilidades sin estado. Todo el JS del sitio vive en UN solo IIFE (lo arma tools/build.mjs),
   así que los módulos comparten alcance y no hay variables globales. */

/* Modo web (tools/build-web.mjs): cada página tiene su dirección real (/productos/septic-s/) en vez de #/ruta, y las imágenes
   son archivos aparte. Sin window.BIOMA_WEB (el HTML único de build.mjs) nada de esto se activa. */
const WEB = window.BIOMA_WEB || null;
/** Idioma según la dirección: <base>en/… = inglés; lo demás, español. */
function webPathLang() {
  const p = location.pathname.startsWith(WEB.base) ? location.pathname.slice(WEB.base.length) : '';
  return p === 'en' || p.startsWith('en/') ? 'en' : 'es';
}

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* Movimiento reducido (§8.5). v7 §6.5: el interruptor del panel "Animaciones en este navegador" pone
   <html data-motion="force"> y entonces el sitio se comporta como si el sistema NO pidiera movimiento reducido.
   Todo el código usa isReduced(), nunca matchMedia directo; el CSS (90-motion.css) usa el mismo prefijo. */
const systemReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionForced = () => document.documentElement.getAttribute('data-motion') === 'force';
const isReduced = () => !motionForced() && systemReduced();
const isFine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
const EASE_OUT = 'cubic-bezier(.23,1,.32,1)';

/** Escapa HTML. Todo texto editable pasa por aquí o por textContent (§1.6). */
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ---- Filtro de URLs (§1.6) ---------------------------------------------------------------------
   Se aceptan solo: rutas internas (#/…), https:, https://wa.me/, tel: y mailto:. */
function safeHref(u) {
  if (typeof u !== 'string') return null;
  const v = u.trim();
  if (/^#\//.test(v)) return v;
  if (/^https:\/\/[^\s<>"']+$/i.test(v)) return v;
  if (/^tel:\+?[\d\s]+$/i.test(v)) return v;
  if (/^mailto:[^\s<>"'?]+$/i.test(v)) return v;
  return null;
}
/** URL de Instagram editable: debe empezar con https://www.instagram.com/ */
const IG_FEED_IMG = /^ig\/[0-9A-Za-z_-]{1,40}\.jpg$/;
// 2026-11-29: en la versión web cada página vive en su carpeta (/historias/): el feed se pide desde la raíz del sitio
const SITE_BASE = WEB ? WEB.base : '';
function safeInstagramUrl(u) {
  return typeof u === 'string' && /^https:\/\/www\.instagram\.com\/[^\s<>"']*$/i.test(u.trim()) ? u.trim() : null;
}
/** Imagen editable: asset:<clave> o data:image/(webp|png|jpeg);base64,… (§1.6) */
const DATA_IMG_RE = /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/;
function isImageRef(v) {
  return typeof v === 'string' && (/^asset:[\w.-]+$/.test(v) || DATA_IMG_RE.test(v));
}

/* ---- Constructor de DOM: los textos entran como nodos de texto, nunca como HTML ---------------- */
const SVG_NS = 'http://www.w3.org/2000/svg';
function appendKids(el, kids) {
  for (const k of kids) {
    if (k == null || k === false || k === true) continue;
    if (Array.isArray(k)) appendKids(el, k);
    else if (k instanceof Node) el.appendChild(k);
    else el.appendChild(document.createTextNode(String(k)));
  }
  return el;
}
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const k of Object.keys(props)) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') {
        if (typeof v === 'string') el.style.cssText = v;
        else for (const sk of Object.keys(v)) (sk.startsWith('--') ? el.style.setProperty(sk, v[sk]) : (el.style[sk] = v[sk]));
      } else if (k.length > 2 && k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'href') {
        const u = safeHref(v);
        if (u != null) el.setAttribute('href', u);
      } else if (k === 'src') {
        // 2026-11-27: también las portadas del feed de Instagram que baja la tarea diaria (ig/<id>.jpg, mismo sitio, nombre fijo)
        if (/^(blob:|data:image\/(webp|png|jpeg);base64,)/.test(v) || (WEB && v.startsWith(WEB.base + 'assets/')) || IG_FEED_IMG.test(SITE_BASE && v.startsWith(SITE_BASE) ? v.slice(SITE_BASE.length) : v)) el.setAttribute('src', v);
      } else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  return appendKids(el, kids);
}
/** Vacía `el` y le pone `kids` (descarta null/false; evita que `lista.length && nodo` pinte un "0"). */
function fill(el, ...kids) {
  el.replaceChildren();
  return appendKids(el, kids);
}
/** Íconos SVG constantes (nunca llevan datos del usuario). */
function svgIcon(markup, cls) {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  const el = t.content.firstChild;
  if (cls) el.setAttribute('class', cls);
  el.setAttribute('aria-hidden', 'true');
  el.setAttribute('focusable', 'false');
  return el;
}
/* Glifo de WhatsApp de FX.floatWA (shared/fx.js) */
const WA_GLYPH =
  '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 0 0-11 19.8L3 29l6.4-2A13 13 0 1 0 16 3zm0 2.4a10.6 10.6 0 1 1-5.5 19.7l-.4-.2-3.8 1.2 1.2-3.7-.3-.4A10.6 10.6 0 0 1 16 5.4zm-5.28 3.76c-.3 0-.7.1-1 .5-.4.4-1.300 1.300-1.300 3.100s1.300 3.600 1.500 3.800c.2.2 2.600 4.100 6.400 5.600 3.200 1.200 3.800 1 4.500.9.700-.1 2.200-.9 2.500-1.800.3-.9.3-1.600.2-1.800-.1-.2-.4-.3-.8-.5s-2.200-1.100-2.500-1.200c-.4-.1-.6-.2-.9.200-.3.400-1 1.200-1.200 1.400-.2.300-.4.300-.8.100-.4-.2-1.600-.6-3-1.900-1.100-1-1.900-2.200-2.100-2.600-.2-.4 0-.6.200-.8l.6-.7c.2-.2.200-.4.400-.6.100-.3.100-.5 0-.7l-1.100-2.700c-.3-.7-.6-.6-.8-.6z"/></svg>';

const fmtMoney = (n) => '$ ' + String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function debounce(fn, ms) {
  let id = 0;
  const d = (...a) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...a), ms);
  };
  d.cancel = () => clearTimeout(id);
  d.flush = (...a) => {
    clearTimeout(id);
    fn(...a);
  };
  return d;
}

/* ---- Bus de eventos mínimo ------------------------------------------------------------------- */
const Bus = (() => {
  const m = new Map();
  return {
    on(evt, fn) {
      if (!m.has(evt)) m.set(evt, new Set());
      m.get(evt).add(fn);
      return () => m.get(evt).delete(fn);
    },
    emit(evt, data) {
      (m.get(evt) || []).forEach((fn) => {
        try {
          fn(data);
        } catch (e) {
          setTimeout(() => {
            throw e;
          });
        }
      });
    },
  };
})();

/* ---- Scope: ciclo de vida de componentes (§1.5). Cada componente devuelve destroy(). ---------- */
function Scope() {
  const fns = [];
  const sc = {
    add(fn) {
      if (typeof fn === 'function') fns.push(fn);
      return fn;
    },
    /** Monta un componente `comp(container, props) → destroy` y registra su destroy. */
    mount(container, comp, props) {
      return sc.add(comp(container, props));
    },
    on(target, evt, fn, opts) {
      target.addEventListener(evt, fn, opts);
      sc.add(() => target.removeEventListener(evt, fn, opts));
    },
    bus(evt, fn) {
      sc.add(Bus.on(evt, fn));
    },
    timeout(fn, ms) {
      const id = setTimeout(fn, ms);
      sc.add(() => clearTimeout(id));
      return id;
    },
    destroy() {
      fns.splice(0).reverse().forEach((f) => {
        try {
          f();
        } catch (e) {
          setTimeout(() => {
            throw e;
          });
        }
      });
    },
  };
  return sc;
}

/** Avisa cuando un elemento está en pantalla y la pestaña visible (§1.5: pausar fuera de pantalla). */
function watchVisible(el, cb) {
  let inView = false;
  let last = null;
  const fire = () => {
    const v = inView && !document.hidden;
    if (v !== last) {
      last = v;
      cb(v);
    }
  };
  const io = new IntersectionObserver((es) => {
    inView = es[es.length - 1].isIntersecting;
    fire();
  });
  io.observe(el);
  document.addEventListener('visibilitychange', fire);
  return () => {
    io.disconnect();
    document.removeEventListener('visibilitychange', fire);
  };
}
/** Pausa las animaciones CSS continuas (aurora, marquesina…) fuera de pantalla. */
function pauseOffscreen(sc, el) {
  sc.add(watchVisible(el, (v) => el.classList.toggle('is-paused', !v)));
}

/* ---- Trampa de foco para diálogos ------------------------------------------------------------ */
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
function focusables(container) {
  return $$(FOCUSABLE, container).filter((e) => e.offsetWidth > 0 || e.offsetHeight > 0 || e.getClientRects().length);
}
function trapFocus(container, opts) {
  opts = opts || {};
  const prev = document.activeElement;
  const onKey = (e) => {
    if (e.key === 'Escape' && opts.onEscape) {
      e.stopPropagation();
      opts.onEscape();
    } else if (e.key === 'Tab') {
      const f = focusables(container);
      if (!f.length) return e.preventDefault();
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  document.addEventListener('keydown', onKey, true);
  return () => {
    document.removeEventListener('keydown', onKey, true);
    if (opts.restore !== false && prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true });
  };
}

/** Anima con WAAPI y respeta movimiento reducido: en reducido solo opacidad, 150 ms (§8.5). */
function animateEl(el, frames, opts) {
  if (!el || !el.animate) return null;
  if (isReduced()) {
    const op = frames.map((f) => (f.opacity != null ? { opacity: f.opacity } : null)).filter(Boolean);
    if (op.length < 2) return null;
    return el.animate(op, { duration: 150, easing: 'linear', fill: opts && opts.fill });
  }
  return el.animate(frames, opts);
}

/** Descarga un archivo de texto. El <a> va dentro del documento para que el clic llegue a `document`. */
function downloadFile(name, text, type) {
  const blob = new Blob([text], { type: type || 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/* ---- Años de trayectoria (v9 §0.3) -------------------------------------------------------------------
   Se calculan en el navegador con la fecha del día: nunca quedan desactualizados en el HTML compilado.
   yearsSince(1998) → 28 en 2026, 29 en 2027. `now` es opcional (las pruebas lo usan para simular otro año).
   El sitio usa companyYears() (10-text.js), que toma el año de fundación editable (empresa.desde, 1998 por defecto). */
const yearsSince = (fromYear, now) => (now || new Date()).getFullYear() - Number(fromYear);
const yearsSince1998 = (now) => yearsSince(1998, now);

const clone = (o) => JSON.parse(JSON.stringify(o));
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isBilingual = (v) => isObj(v) && typeof v.es === 'string' && typeof v.en === 'string';
const today = () => new Date().toISOString().slice(0, 10);


/* ===== 05-store.js ===== */
/* 05-store.js — contenido por defecto, estado, persistencia y validación de importaciones (§1.4, §1.6). */

const DEFAULTS = JSON.parse(document.getElementById('contenido-json').textContent);
const ASSET_DATA = JSON.parse(document.getElementById('assets-json').textContent);

/* Los assets internos se convierten una vez en URLs de blob: así los <img> llevan una URL corta en vez de
   cientos de KB de base64 en cada repintado. Si el navegador no puede, se usa el data: URI. */
const ASSET_URL = {};
(function buildAssetUrls() {
  for (const key of Object.keys(ASSET_DATA)) {
    const uri = ASSET_DATA[key];
    if (!uri.startsWith('data:')) {
      ASSET_URL[key] = uri; // modo web: ya es la dirección de un archivo
      continue;
    }
    try {
      const bin = atob(uri.slice(uri.indexOf(',') + 1));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      ASSET_URL[key] = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }));
    } catch (e) {
      ASSET_URL[key] = uri;
    }
  }
})();
/** "asset:<clave>" o data:image/… → URL lista para <img src>. Cualquier otra cosa → null. */
function imgSrc(ref) {
  if (typeof ref !== 'string') return null;
  if (ref.startsWith('asset:')) return ASSET_URL[ref.slice(6)] || null;
  return DATA_IMG_RE.test(ref) ? ref : null;
}

const KEYS = { config: 'biomaop_config_v1', cart: 'biomaop_carrito_v1', orders: 'biomaop_pedidos_v1', lang: 'biomaop_idioma', motion: 'biomaop_animaciones' };

/* ---- localStorage con try/catch en todo (§1.4) ------------------------------------------------ */
const Store = {
  blocked: false,
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      Store.blocked = true;
      return null;
    }
  },
  /** → 'ok' | 'quota' | 'blocked'. Un setItem que falla no toca lo guardado antes. */
  set(k, v) {
    try {
      localStorage.setItem(k, v);
      return 'ok';
    } catch (e) {
      const quota = e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014 || /quota/i.test(String(e.message || '')));
      if (!quota) Store.blocked = true;
      return quota ? 'quota' : 'blocked';
    }
  },
  del(k) {
    try {
      localStorage.removeItem(k);
    } catch (e) {
      Store.blocked = true;
    }
  },
  json(k, fallback) {
    const raw = Store.get(k);
    if (raw == null) return fallback;
    try {
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  },
  /** Caracteres usados por las claves biomaop_* (el tope de ~5 MB de los navegadores se mide en caracteres). */
  usedChars() {
    let n = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('biomaop_')) n += k.length + (localStorage.getItem(k) || '').length;
      }
    } catch (e) {
      /* sin acceso */
    }
    return n;
  },
};

/* ---- Estado ------------------------------------------------------------------------------------ */
const SEC_OBJ = ['empresa', 'contacto', 'imagenes', 'textos', 'ajustes', 'agente', 'ui', 'carpetas', 'calculadoras'];
const SEC_ARR = ['servicios', 'productos', 'casosKit', 'historias', 'instagram', 'clientes', 'sectores', 'faq', 'faqServicios'];
const SECCIONES = [...SEC_OBJ, ...SEC_ARR];
const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/;
const WA_NUM_RE = /^\d{10,15}$/;
const BIOOMY_POS = ['derecha', 'izquierda', 'arriba', 'oculto'];

let STATE = clone(DEFAULTS);
let saveStatus = 'saved'; // 'saved' | 'unsaved' | 'quota' | 'blocked'

function serializableState() {
  const o = clone(STATE);
  delete o.nuevos;
  delete o._nota;
  return o;
}
function setSaveStatus(s) {
  saveStatus = s;
  Bus.emit('savestatus', s);
}
function saveConfig() {
  const r = Store.set(KEYS.config, JSON.stringify(serializableState()));
  setSaveStatus(r === 'ok' ? 'saved' : r);
  return r;
}

/** Combina una sección validada con lo que ya hay: los objetos se mezclan clave a clave y las listas se reemplazan. */
function mergedSection(base, sec, incoming) {
  if (SEC_OBJ.includes(sec)) return Object.assign({}, base[sec], incoming);
  return incoming;
}

/* ---- Validación (§1.6) -------------------------------------------------------------------------
   → { ok, errors, warnings, clean }. Los errores de forma impiden aplicar nada. Las URLs e imágenes
   inválidas no son errores de forma: se descartan (quedan en null) y se avisa. */
function validateConfig(o) {
  const errors = [];
  const warnings = [];
  const clean = {};
  const bad = (p, m) => errors.push(`${p}: ${m}`);
  const warn = (p, m) => warnings.push(`${p}: ${m}`);
  if (!isObj(o)) return { ok: false, errors: ['El archivo no es un objeto JSON.'], warnings, clean };
  if (o.schema !== 1) return { ok: false, errors: [`schema debe ser 1 (llegó ${JSON.stringify(o.schema)}).`], warnings, clean };

  const bil = (v, p) => {
    if (!isBilingual(v)) {
      bad(p, 'debe ser {"es": texto, "en": texto}');
      return { es: '', en: '' };
    }
    return { es: v.es, en: v.en };
  };
  const bilOrNull = (v, p) => (v === null ? null : bil(v, p));
  const plainOrBil = (v, p) => {
    if (typeof v === 'string') return v;
    return bil(v, p);
  };
  const str = (v, p) => {
    if (typeof v !== 'string') {
      bad(p, 'debe ser texto');
      return '';
    }
    return v;
  };
  const num = (v, p, min) => {
    if (typeof v !== 'number' || !isFinite(v) || v < min) {
      bad(p, `debe ser un número ≥ ${min}`);
      return min;
    }
    return v;
  };
  const arr = (v, p) => {
    if (!Array.isArray(v)) {
      bad(p, 'debe ser una lista');
      return [];
    }
    return v;
  };
  const obj = (v, p) => {
    if (!isObj(v)) {
      bad(p, 'debe ser un objeto');
      return {};
    }
    return v;
  };
  const image = (v, p) => {
    if (v == null) return null;
    if (!isImageRef(v)) {
      warn(p, 'imagen no permitida (solo asset:<clave> o data:image/webp|png|jpeg;base64); se descartó');
      return null;
    }
    if (v.startsWith('asset:') && !(v.slice(6) in ASSET_URL)) {
      warn(p, `el asset "${v.slice(6)}" no existe en este archivo; se descartó`);
      return null;
    }
    return v;
  };
  const instaUrl = (v, p) => {
    if (v == null || v === '') return null;
    const u = safeInstagramUrl(v);
    if (!u) warn(p, 'la URL debe empezar con https://www.instagram.com/; se descartó');
    return u;
  };
  const uniqueIds = (list, p) => {
    const seen = new Set();
    list.forEach((it, i) => {
      if (!isObj(it) || typeof it.id !== 'string' || !it.id) return bad(`${p}[${i}]`, 'falta "id" (texto)');
      if (seen.has(it.id)) bad(`${p}[${i}]`, `id repetido: ${it.id}`);
      seen.add(it.id);
    });
  };

  // empresa
  if ('empresa' in o) {
    const e = obj(o.empresa, 'empresa');
    const c = {
      nombreEmpresa: plainOrBil(e.nombreEmpresa, 'empresa.nombreEmpresa'),
      nombreProductos: plainOrBil(e.nombreProductos, 'empresa.nombreProductos'),
      desde: num(e.desde, 'empresa.desde', 0),
      // v9: empresa.anos ya no existe (se calcula con companyYears()); si un JSON viejo lo trae, se ignora sin error
      razonSocial: bil(e.razonSocial, 'empresa.razonSocial'),
      nit: bil(e.nit, 'empresa.nit'),
      ciudad: bil(e.ciudad, 'empresa.ciudad'),
      instagram: str(e.instagram, 'empresa.instagram'),
      correos: arr(e.correos, 'empresa.correos').map((m, i) => {
        if (typeof m !== 'string' || !EMAIL_RE.test(m)) {
          bad(`empresa.correos[${i}]`, 'correo no válido');
          return '';
        }
        return m;
      }),
      eslogan: bil(e.eslogan, 'empresa.eslogan'),
    };
    if (!/^[\w.]{1,40}$/.test(c.instagram)) bad('empresa.instagram', 'usuario de Instagram no válido (letras, números, punto y guion bajo)');
    clean.empresa = c;
  }
  // contacto
  if ('contacto' in o) {
    const k = obj(o.contacto, 'contacto');
    const c = {
      whatsappPrincipal: str(k.whatsappPrincipal, 'contacto.whatsappPrincipal'),
      whatsappPrincipalTexto: str(k.whatsappPrincipalTexto, 'contacto.whatsappPrincipalTexto'),
      mensajeWA: bil(k.mensajeWA, 'contacto.mensajeWA'),
      gerentes: arr(k.gerentes, 'contacto.gerentes').map((g, i) => {
        const p = `contacto.gerentes[${i}]`;
        g = obj(g, p);
        const wa = str(g.wa, `${p}.wa`);
        if (wa !== '' && !WA_NUM_RE.test(wa)) bad(`${p}.wa`, 'el WhatsApp debe tener solo dígitos (10 a 15) o estar vacío');
        return { id: str(g.id, `${p}.id`), nombre: plainOrBil(g.nombre, `${p}.nombre`), cargo: bil(g.cargo, `${p}.cargo`), telefono: str(g.telefono, `${p}.telefono`), wa };
      }),
    };
    if (!WA_NUM_RE.test(c.whatsappPrincipal)) bad('contacto.whatsappPrincipal', 'debe tener solo dígitos (10 a 15)');
    if (c.gerentes.length > 4) bad('contacto.gerentes', 'máximo 4 gerentes');
    uniqueIds(c.gerentes, 'contacto.gerentes');
    clean.contacto = c;
  }
  // imagenes
  if ('imagenes' in o) {
    const im = obj(o.imagenes, 'imagenes');
    clean.imagenes = {};
    for (const k of Object.keys(im)) if (k in DEFAULTS.imagenes) clean.imagenes[k] = image(im[k], `imagenes.${k}`);
  }
  // textos, ui (valores {es,en}; las claves que no existen en el sitio se ignoran)
  for (const sec of ['textos', 'ui']) {
    if (!(sec in o)) continue;
    const t = obj(o[sec], sec);
    clean[sec] = {};
    for (const k of Object.keys(t)) if (k in DEFAULTS[sec]) clean[sec][k] = bil(t[k], `${sec}.${k}`);
  }
  // calculadoras: solo números ≥ 0 con la forma de los valores por defecto; lo que falte o no sirva conserva el valor por defecto
  if ('calculadoras' in o) {
    const nums = (d, x, p) => {
      const r = {};
      for (const k of Object.keys(d)) {
        const v = isObj(x) ? x[k] : undefined;
        if (isObj(d[k])) r[k] = nums(d[k], v, `${p}.${k}`);
        else if (typeof v === 'number' && Number.isFinite(v) && v >= 0) r[k] = v;
        else {
          if (v !== undefined) warn(`${p}.${k}`, 'debe ser un número ≥ 0; se dejó el valor por defecto');
          r[k] = d[k];
        }
      }
      return r;
    };
    clean.calculadoras = nums(DEFAULTS.calculadoras, obj(o.calculadoras, 'calculadoras'), 'calculadoras');
    // Hogar: los factores multiplican (bajo 1 reducirían el costo) y los umbrales de personas parten de 1
    const hg = clean.calculadoras.hogar, hd = DEFAULTS.calculadoras.hogar;
    for (const [k, p] of [['problemFactorFixed', hg], ['ageFactorMax', hg], ['refPeople', hg], ['includedPeople', hg.program]]) {
      if (p[k] < 1) {
        warn(`calculadoras.hogar.${k}`, 'debe ser 1 o más; se dejó el valor por defecto');
        p[k] = (k === 'includedPeople' ? hd.program : hd)[k];
      }
    }
  }
  // agente
  if ('agente' in o) {
    const a = obj(o.agente, 'agente');
    clean.agente = {};
    for (const k of Object.keys(a)) {
      if (!(k in DEFAULTS.agente)) continue;
      if (Array.isArray(DEFAULTS.agente[k])) clean.agente[k] = arr(a[k], `agente.${k}`).map((x, i) => str(x, `agente.${k}[${i}]`));
      else clean.agente[k] = bil(a[k], `agente.${k}`);
    }
  }
  // ajustes
  if ('ajustes' in o) {
    const a = obj(o.ajustes, 'ajustes');
    if (a.idiomaDefecto !== 'es' && a.idiomaDefecto !== 'en') bad('ajustes.idiomaDefecto', 'debe ser "es" o "en"');
    // v7 §6.6: ajustes.bioomyHero ∈ {derecha, izquierda, arriba, oculto}; si falta, el valor por defecto; si no es válido, aviso y por defecto
    let bioomyHero = DEFAULTS.ajustes.bioomyHero;
    if (a.bioomyHero !== undefined) {
      if (BIOOMY_POS.includes(a.bioomyHero)) bioomyHero = a.bioomyHero;
      else warn('ajustes.bioomyHero', `debe ser ${BIOOMY_POS.map((x) => '"' + x + '"').join(', ')}; se usó el valor por defecto`);
    }
    clean.ajustes = { idiomaDefecto: a.idiomaDefecto === 'en' ? 'en' : 'es', bioomyHero };
  }
  // listas
  const productIds = new Set();
  const serviceIds = new Set();
  if ('productos' in o) {
    const list = arr(o.productos, 'productos');
    uniqueIds(list, 'productos');
    clean.productos = list.map((p, i) => {
      const q = `productos[${i}]`;
      p = obj(p, q);
      if (p.linea !== null && !['hogar', 'industrial', 'ambas'].includes(p.linea)) bad(`${q}.linea`, 'debe ser "hogar", "industrial", "ambas" o null');
      if (typeof p.cartable !== 'boolean') bad(`${q}.cartable`, 'debe ser true o false');
      if (typeof p.visible !== 'boolean') bad(`${q}.visible`, 'debe ser true o false');
      if (p.visible === true && !['hogar', 'industrial', 'ambas'].includes(p.linea)) bad(`${q}.visible`, 'un producto visible debe tener línea');
      if (p.precio !== null && (typeof p.precio !== 'number' || !isFinite(p.precio) || p.precio < 0)) bad(`${q}.precio`, 'debe ser un número ≥ 0 o null');
      productIds.add(p.id);
      return {
        id: p.id,
        nombre: plainOrBil(p.nombre, `${q}.nombre`),
        linea: p.linea === undefined ? null : p.linea,
        img: image(p.img, `${q}.img`),
        cartable: p.cartable === true,
        visible: p.visible === true,
        precio: p.precio == null ? null : p.precio,
        tag: bil(p.tag, `${q}.tag`),
        corto: bil(p.corto, `${q}.corto`),
        descripcion: bil(p.descripcion, `${q}.descripcion`),
        presentacion: bil(p.presentacion, `${q}.presentacion`),
        aplicaciones: arr(p.aplicaciones, `${q}.aplicaciones`).map((x, j) => bil(x, `${q}.aplicaciones[${j}]`)),
        beneficios: arr(p.beneficios, `${q}.beneficios`).map((x, j) => bil(x, `${q}.beneficios[${j}]`)),
      };
    });
  }
  if ('servicios' in o) {
    const list = arr(o.servicios, 'servicios');
    uniqueIds(list, 'servicios');
    list.forEach((s) => isObj(s) && serviceIds.add(s.id));
    clean.servicios = list.map((s, i) => {
      const q = `servicios[${i}]`;
      s = obj(s, q);
      // v7 §6.6: icono = "svg:<clave conocida>"; si falta, el del servicio por defecto con el mismo id y, si no hay, "svg:gota",
      // SIN aviso (las configuraciones guardadas antes de v7 no lo traen y no deben perder los vectores). Si viene pero no es válido: aviso.
      let icono = null;
      if (s.icono === undefined || s.icono === null) icono = null;
      else if (svcIconKeyOf(s.icono)) icono = s.icono;
      else warn(`${q}.icono`, 'debe ser "svg:<clave>" con una clave conocida; se usó el vector por defecto');
      if (!icono) {
        const dflt = (DEFAULTS.servicios || []).find((x) => x.id === s.id);
        icono = dflt && svcIconKeyOf(dflt.icono) ? dflt.icono : 'svg:gota';
      }
      return {
        id: s.id,
        icono,
        iconoImg: image(s.iconoImg === undefined ? null : s.iconoImg, `${q}.iconoImg`),
        nombre: bil(s.nombre, `${q}.nombre`),
        gancho: bil(s.gancho, `${q}.gancho`),
        resumen: bil(s.resumen, `${q}.resumen`),
        incluye: arr(s.incluye, `${q}.incluye`).map((x, j) => bil(x, `${q}.incluye[${j}]`)),
        productos: arr(s.productos, `${q}.productos`).filter((id) => typeof id === 'string'),
        mensajeWA: bil(s.mensajeWA, `${q}.mensajeWA`),
      };
    });
  }
  if ('casosKit' in o) {
    const list = arr(o.casosKit, 'casosKit');
    uniqueIds(list, 'casosKit');
    clean.casosKit = list.map((c, i) => {
      const q = `casosKit[${i}]`;
      c = obj(c, q);
      // v8: icono = "svg:<clave conocida>". Los emojis de las configuraciones guardadas antes de v8 (o un valor inválido) pasan SIN aviso
      // al vector por defecto del caso con el mismo id y, si no hay, a "svg:gota": el selector ya no muestra emojis.
      let icono = svcIconKeyOf(c.icono) ? c.icono : null;
      if (!icono) {
        const dflt = (DEFAULTS.casosKit || []).find((x) => x.id === c.id);
        icono = dflt && svcIconKeyOf(dflt.icono) ? dflt.icono : 'svg:gota';
      }
      const r = {
        id: c.id,
        icono,
        label: bil(c.label, `${q}.label`),
        titulo: bil(c.titulo, `${q}.titulo`),
        texto: bil(c.texto, `${q}.texto`),
        servicio: c.servicio == null ? null : str(c.servicio, `${q}.servicio`),
        productos: arr(c.productos, `${q}.productos`).filter((id) => typeof id === 'string'),
        claves: arr(c.claves, `${q}.claves`).filter((x) => typeof x === 'string'),
      };
      if (c.servicioTexto != null) r.servicioTexto = bil(c.servicioTexto, `${q}.servicioTexto`);
      if (r.productos.length > 3) bad(`${q}.productos`, 'máximo 3 productos por caso');
      return r;
    });
  }
  if ('historias' in o) {
    const list = arr(o.historias, 'historias');
    uniqueIds(list, 'historias');
    clean.historias = list.map((x, i) => {
      const q = `historias[${i}]`;
      x = obj(x, q);
      if (x.anio !== null && (typeof x.anio !== 'number' || !isFinite(x.anio))) bad(`${q}.anio`, 'debe ser un número o null');
      let enlace = null;
      if (x.enlace != null) {
        if (isBilingual(x.enlace)) enlace = { es: x.enlace.es, en: x.enlace.en };
        else if (typeof x.enlace === 'string' && /^https:\/\//i.test(x.enlace) && safeHref(x.enlace)) enlace = x.enlace.trim();
        else warn(`${q}.enlace`, 'solo se aceptan URLs https:// o un marcador {es,en}; se descartó');
      }
      return {
        id: x.id,
        anio: x.anio == null ? null : x.anio,
        lugar: bil(x.lugar, `${q}.lugar`),
        titulo: bil(x.titulo, `${q}.titulo`),
        relato: bil(x.relato, `${q}.relato`),
        cita: bilOrNull(x.cita === undefined ? null : x.cita, `${q}.cita`),
        antes: image(x.antes, `${q}.antes`),
        despues: image(x.despues, `${q}.despues`),
        accion: image(x.accion, `${q}.accion`),
        enlace,
      };
    });
  }
  if ('instagram' in o) {
    const list = arr(o.instagram, 'instagram');
    uniqueIds(list, 'instagram');
    if (list.length > 8) bad('instagram', 'máximo 8 publicaciones');
    clean.instagram = list.map((x, i) => {
      const q = `instagram[${i}]`;
      x = obj(x, q);
      if (x.tipo !== null && x.tipo !== 'REEL' && x.tipo !== 'CARRUSEL') bad(`${q}.tipo`, 'debe ser "REEL", "CARRUSEL" o null');
      return {
        id: x.id,
        titulo: bil(x.titulo, `${q}.titulo`),
        url: instaUrl(x.url, `${q}.url`),
        img: image(x.img, `${q}.img`),
        tipo: x.tipo === 'REEL' || x.tipo === 'CARRUSEL' ? x.tipo : null,
        portadaReal: x.portadaReal === true,
      };
    });
  }
  if ('clientes' in o) {
    const list = arr(o.clientes, 'clientes');
    uniqueIds(list, 'clientes');
    clean.clientes = list.map((c, i) => {
      const q = `clientes[${i}]`;
      c = obj(c, q);
      return { id: c.id, nombre: plainOrBil(c.nombre, `${q}.nombre`), img: image(c.img, `${q}.img`) };
    });
  }
  if ('sectores' in o) clean.sectores = arr(o.sectores, 'sectores').map((x, i) => bil(x, `sectores[${i}]`));
  for (const sec of ['faq', 'faqServicios']) {
    if (!(sec in o)) continue;
    clean[sec] = arr(o[sec], sec).map((x, i) => {
      x = obj(x, `${sec}[${i}]`);
      return { p: bil(x.p, `${sec}[${i}].p`), r: bil(x.r, `${sec}[${i}].r`) };
    });
  }

  // v7 §6.6 · carpetas: servicios y productos, listas de textos de máximo 4 cada una
  if ('carpetas' in o) {
    const c = obj(o.carpetas, 'carpetas');
    clean.carpetas = {};
    for (const k of ['servicios', 'productos']) {
      const list = arr(c[k], `carpetas.${k}`).filter((x, i) => (typeof x === 'string' ? true : (bad(`carpetas.${k}[${i}]`, 'debe ser texto'), false)));
      if (list.length > 4) bad(`carpetas.${k}`, 'máximo 4 elementos por carpeta');
      clean.carpetas[k] = list;
    }
  }

  // Referencias cruzadas (con las listas nuevas o, si no vienen, las actuales)
  const prodIdsFinal = clean.productos ? new Set(clean.productos.map((p) => p.id)) : new Set(STATE.productos.map((p) => p.id));
  const servIdsFinal = clean.servicios ? new Set(clean.servicios.map((s) => s.id)) : new Set(STATE.servicios.map((s) => s.id));
  if (clean.carpetas) {
    for (const [k, ids] of [['servicios', servIdsFinal], ['productos', prodIdsFinal]]) {
      const antes = clean.carpetas[k].length;
      clean.carpetas[k] = clean.carpetas[k].filter((id) => ids.has(id));
      if (clean.carpetas[k].length !== antes) warn(`carpetas.${k}`, 'se quitaron ids que no existen');
    }
  }
  (clean.servicios || []).forEach((s, i) => {
    const antes = s.productos.length;
    s.productos = s.productos.filter((id) => prodIdsFinal.has(id));
    if (s.productos.length !== antes) warn(`servicios[${i}].productos`, 'se quitaron ids de productos que no existen');
  });
  (clean.casosKit || []).forEach((c, i) => {
    const antes = c.productos.length;
    c.productos = c.productos.filter((id) => prodIdsFinal.has(id));
    if (c.productos.length !== antes) warn(`casosKit[${i}].productos`, 'se quitaron ids de productos que no existen');
    if (c.servicio != null && !servIdsFinal.has(c.servicio)) {
      warn(`casosKit[${i}].servicio`, 'el servicio no existe; se dejó en vacío');
      c.servicio = null;
    }
  });
  return { ok: errors.length === 0, errors, warnings, clean };
}

/** Secciones cuyo contenido cambiaría al aplicar `clean`. */
function changedSections(clean) {
  return Object.keys(clean).filter((sec) => JSON.stringify(mergedSection(STATE, sec, clean[sec])) !== JSON.stringify(STATE[sec]));
}
function applyConfig(clean) {
  for (const sec of Object.keys(clean)) STATE[sec] = mergedSection(STATE, sec, clean[sec]);
}
function loadState() {
  STATE = clone(DEFAULTS);
  const saved = Store.json(KEYS.config, null);
  if (saved) {
    const v = validateConfig(saved);
    if (v.ok) applyConfig(v.clean);
  }
}
function resetConfig() {
  STATE = clone(DEFAULTS);
  Store.del(KEYS.config);
  setSaveStatus('saved');
}

/* ---- Animaciones en este navegador (v7 §6.5, D11) --------------------------------------------------------------
   'siempre' (POR DEFECTO desde el 2026-10-21, decisión de Simon): <html data-motion="force"> → isReduced() = false y el
   CSS de 90-motion.css (prefijo :root:not([data-motion='force'])) no se aplica. Es de cada navegador, como el idioma:
   vive en su propia clave y NO entra en la configuración exportable. */
// 'sistema': se respeta prefers-reduced-motion; solo si la persona lo eligió en el panel.
const getMotionPref = () => (Store.get(KEYS.motion) === 'sistema' ? 'sistema' : 'siempre');
function applyMotionPref() {
  if (getMotionPref() === 'siempre') document.documentElement.setAttribute('data-motion', 'force');
  else document.documentElement.removeAttribute('data-motion');
}
function setMotionPref(v) {
  Store.set(KEYS.motion, v === 'siempre' ? 'siempre' : 'sistema');
  applyMotionPref();
  Bus.emit('motion');
}


/* ===== 10-text.js ===== */
/* 10-text.js — idioma, lectura de textos y renderText/plainText (§4.20, §10). */

let LANG = 'es';

/** t(x): texto → tal cual; {es,en} → idioma actual con respaldo en español. Nunca devuelve undefined/null. */
function t(x) {
  if (x == null) return '';
  if (typeof x === 'string') return x;
  if (typeof x === 'number') return String(x);
  if (typeof x === 'object') return x[LANG] || x.es || '';
  return '';
}
function setLang(l) {
  LANG = l === 'en' ? 'en' : 'es';
  document.documentElement.lang = LANG;
}
function initLang() {
  if (WEB) return setLang(webPathLang()); // modo web: el idioma lo decide la dirección (/en/…), no lo guardado
  const saved = Store.get(KEYS.lang);
  setLang(saved === 'es' || saved === 'en' ? saved : STATE.ajustes.idiomaDefecto);
}

/* Lectura de claves: textos{}, ui{}, agente{}. Si falta en STATE se usa el valor por defecto. */
const kv = (sec, key) => (STATE[sec] && STATE[sec][key] !== undefined ? STATE[sec][key] : DEFAULTS[sec][key]);
const K = (key) => t(kv('textos', key)); // texto plano de textos[key]
const U = (key) => t(kv('ui', key));
const AG = (key) => t(kv('agente', key));

/* ---- renderText (§4.20) --------------------------------------------------------------------------
   (1) escapa HTML; (2) sustituye tokens; (3) *x* → <em>; (4) marcadores → chip (§2.7). */
const MARKER_RE = /\[(Pendiente|Pending|Demo):[^\]]*\]/g;
const TOKEN_RE = /\{(desde|anos|cantidad|paso|titulo|producto|label|texto)\}/g;

/** {anos}: años desde la fundación, calculados hoy (v9 §0.3). Ya no se guardan: antes era empresa.anos = 28 fijo. */
const companyYears = () => yearsSince(STATE.empresa.desde);

function tokenValue(name, vars) {
  if (vars && vars[name] != null) return String(vars[name]);
  if (name === 'desde') return String(STATE.empresa.desde);
  if (name === 'anos') return String(companyYears());
  return null; // sin valor: el token se deja como está
}
function renderText(x, vars) {
  let s = esc(t(x));
  s = s.replace(TOKEN_RE, (m, name) => {
    const v = tokenValue(name, vars);
    return v == null ? m : esc(v);
  });
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  s = s.replace(MARKER_RE, (m, kind) => `<span class="pend${kind === 'Demo' ? ' pend--demo' : ''}">${m}</span>`);
  return s;
}
/** Para mensajes de WhatsApp, <title> y atributos: solo sustituye tokens y quita los `*`. */
function plainText(x, vars) {
  return t(x)
    .replace(/\*/g, '')
    .replace(TOKEN_RE, (m, name) => {
      const v = tokenValue(name, vars);
      return v == null ? m : v;
    });
}
/** renderText → DocumentFragment (el HTML solo contiene texto escapado, <em> y chips propios). */
function R(x, vars) {
  const tpl = document.createElement('template');
  tpl.innerHTML = renderText(x, vars);
  return tpl.content;
}
const RK = (key, vars) => R(kv('textos', key), vars); // fragmento de textos[key]
const RU = (key, vars) => R(kv('ui', key), vars);
const RA = (key, vars) => R(kv('agente', key), vars);
const PK = (key, vars) => plainText(kv('textos', key), vars);
const PU = (key, vars) => plainText(kv('ui', key), vars);

/* ---- Nombres propios (§10): texto plano o {es,en}; vacío → marcador de nuevos{} ---------------- */
function nameOr(x, marker) {
  const s = t(x);
  return s.trim() ? s : t(marker);
}
const productName = (p) => nameOr(p && p.nombre, DEFAULTS.nuevos.producto.nombre);
/** En las tarjetas de producto va solo el nombre, sin la marca (2026-11-25, Simon): «BioOMA® Septic S» → «Septic S».
 *  La ficha, el carrito, los pedidos y el texto alternativo de la foto siguen con el nombre completo. */
const cardName = (p) => productName(p).replace(/^\s*bio\s*oma\s*®?\s*/i, '') || productName(p);
const managerName = (g) => nameOr(g && g.nombre, DEFAULTS.nuevos.gerente.nombre);
const clientName = (c) => nameOr(c && c.nombre, DEFAULTS.nuevos.cliente.nombre);
/** Versión en español (para guardar copias en pedidos y mostrarlas en el panel). */
const esName = (x, marker) => {
  const s = typeof x === 'string' ? x : (x && x.es) || '';
  return s.trim() ? s : marker.es;
};

/** Tokens válidos que el panel muestra bajo los campos de texto. */
const TOKENS_AYUDA = '{desde} {anos} {cantidad} {paso} {titulo} {producto} {label} {texto}';


/* ===== 12-domain.js ===== */
/* 12-domain.js — consultas sobre STATE, enlaces de WhatsApp, carrito, pedidos y el ciclo "editar → guardar → repintar". */

const visibleProducts = () => STATE.productos.filter((p) => p.visible === true);
const productById = (id) => STATE.productos.find((p) => p.id === id) || null;
const visibleProductById = (id) => {
  const p = productById(id);
  return p && p.visible === true ? p : null;
};
const serviceById = (id) => STATE.servicios.find((s) => s.id === id) || null;
const caseById = (id) => STATE.casosKit.find((c) => c.id === id) || null;
/** Kits del catálogo (2026-11-25, Simon): se venden como una unidad; el precio es la suma de sus productos (sin descuento).
 *  El nombre se edita en el panel (textos «productos.kits.*»). En el carrito se agrupan igual que los kits del selector. */
const KIT_CATALOG = [
  { id: 'kit-compostaje', key: 'productos.kits.compostaje', ids: ['ag', 'compost'] },
  { id: 'kit-trampa', key: 'productos.kits.trampa', ids: ['ag', 'tg'] },
  { id: 'kit-pozo', key: 'productos.kits.pozo', ids: ['ag', 'septic-l'] },
];
const catalogKitById = (id) => {
  const k = KIT_CATALOG.find((x) => x.id === id);
  if (!k) return null;
  // en el carrito la línea ya dice «Kit: …»: sin repetir «Kit» del nombre («Kit trampa de grasa» → «Kit: Trampa de grasa»)
  const bare = (x) => String(x || '').replace(/^kit\s+/i, '').replace(/\s+kit$/i, '').replace(/^./, (c) => c.toUpperCase());
  const v = kv('textos', k.key);
  return { id: k.id, label: v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([l, x]) => [l, bare(x)])) : bare(v) };
};
const productHref = (id) => '#/productos/' + encodeURIComponent(id);
const serviceHref = (id) => '#/servicios/' + encodeURIComponent(id);
/** Productos de una lista de ids que existen y son visibles, en el orden pedido. */
const productsOf = (ids) => (ids || []).map(visibleProductById).filter(Boolean);
const lineLabelKey = (linea) => (linea === 'hogar' ? K('productos.filtro.hogar') : linea === 'industrial' ? K('productos.filtro.industrial') : U('lineaAmbas'));

/* ---- Estado completo de un elemento "incompleto" (§6.4) ---------------------------------------- */
const igComplete = (x) => !!(x && x.img && imgSrc(x.img) && x.url && safeInstagramUrl(x.url) && (x.tipo === 'REEL' || x.tipo === 'CARRUSEL'));
const clientComplete = (c) => !!(c && c.img && imgSrc(c.img));

/* ---- WhatsApp (§7.2): wa.me/<número>?text=<mensaje codificado>. Nada se envía sin que la persona toque "Enviar". ---- */
function waHref(number, message) {
  const n = String(number == null ? '' : number).replace(/\s+/g, '');
  if (!WA_NUM_RE.test(n)) return null;
  return 'https://wa.me/' + n + (message ? '?text=' + encodeURIComponent(message).replace(/'/g, '%27') : ''); // encodeURIComponent deja pasar «'»: safeHref() lo rechaza y los mensajes en inglés («I'd like…») quedaban sin enlace
}
const generalMsg = () => plainText(STATE.contacto.mensajeWA);
const mainWaHref = (msg) => waHref(STATE.contacto.whatsappPrincipal, msg == null ? generalMsg() : msg);
const kitMessage = (c) => plainText(kv('ui', 'mensajeKit'), { titulo: t(c.titulo) });
const quoteMessage = (p) => plainText(kv('ui', 'mensajeCotizar'), { producto: productName(p) });

/* ---- Totales (§4.14) ---------------------------------------------------------------------------- */
function totalInfo(items) {
  let sum = 0;
  let priced = 0;
  let unpriced = 0;
  for (const it of items) {
    if (typeof it.precio === 'number') {
      sum += it.precio * it.cantidad;
      priced++;
    } else unpriced++;
  }
  return { sum, priced, unpriced };
}
/** Suma si todos tienen precio; "Por definir" si ninguno; "suma + Por definir" si hay mezcla. */
function totalText(info, lang) {
  const porDefinir = lang ? t2(kv('ui', 'porDefinir'), lang) : U('porDefinir');
  if (info.priced === 0) return porDefinir;
  if (info.unpriced === 0) return fmtMoney(info.sum);
  return fmtMoney(info.sum) + ' + ' + porDefinir;
}
const t2 = (x, lang) => (x == null ? '' : typeof x === 'string' ? x : x[lang] || x.es || '');

/* ---- Carrito: biomaop_carrito_v1 = [{id, qty, kit?, tipo}] (v10: kit = id del caso del selector con que se agregó; 2026-11-21: tipo =
   'hogar' | 'industrial'. Una línea = producto + kit: el mismo producto suelto y dentro de un kit son líneas distintas) ---------------- */
const TIPOS = ['hogar', 'industrial'];
/** Tipo de la línea: el del producto si es de una sola línea; si es «ambas», el que diga el contexto (filtro, kit); si no, hogar. */
const tipoDe = (p, ctx) => (p && TIPOS.includes(p.linea) ? p.linea : TIPOS.includes(ctx) ? ctx : 'hogar');
const lineKey = (i) => i.id + '|' + (i.kit || '');
const Cart = {
  _items: [],
  load() {
    const raw = Store.json(KEYS.cart, []);
    Cart._items = Array.isArray(raw)
      ? raw
          .filter((i) => i && typeof i.id === 'string' && Number.isInteger(i.qty) && i.qty >= 1)
          .map((i) => Object.assign({ id: i.id, qty: Math.min(99, i.qty), tipo: tipoDe(productById(i.id), i.tipo) }, typeof i.kit === 'string' ? { kit: i.kit } : {}))
      : [];
    Cart.prune(true);
  },
  _save(silent) {
    Store.set(KEYS.cart, JSON.stringify(Cart._items));
    if (!silent) Bus.emit('cart');
  },
  items: () => Cart._items.slice(),
  count: () => Cart._items.reduce((a, i) => a + i.qty, 0),
  qty: (id) => Cart._items.filter((i) => i.id === id).reduce((a, i) => a + i.qty, 0),
  canBuy(p) {
    return !!(p && p.cartable === true);
  },
  /** tipo: contexto para productos de las dos líneas (el filtro del catálogo o el kit). */
  add(id, n, kit, tipo) {
    const p = productById(id);
    if (!Cart.canBuy(p)) return false;
    const key = lineKey({ id, kit });
    const it = Cart._items.find((i) => lineKey(i) === key);
    if (it) it.qty = Math.min(99, it.qty + (n || 1));
    else Cart._items.push(Object.assign({ id, qty: Math.min(99, n || 1), tipo: tipoDe(p, tipo) }, kit ? { kit } : {}));
    Cart._save();
    return true;
  },
  /** key = lineKey (producto|kit); acepta también el id solo para la línea suelta. */
  set(key, q) {
    if (!key.includes('|')) key += '|';
    q = Math.min(99, Math.floor(q));
    if (q <= 0) Cart._items = Cart._items.filter((i) => lineKey(i) !== key);
    else Cart._items = Cart._items.map((i) => (lineKey(i) === key ? Object.assign({}, i, { qty: q }) : i));
    Cart._save();
  },
  /** Todas las líneas de un kit a la vez (el kit se compra y se cambia como una unidad). */
  setKit(kit, q) {
    q = Math.min(99, Math.floor(q));
    Cart._items = q <= 0 ? Cart._items.filter((i) => i.kit !== kit) : Cart._items.map((i) => (i.kit === kit ? Object.assign({}, i, { qty: q }) : i));
    Cart._save();
  },
  setTipo(key, tipo) {
    if (!TIPOS.includes(tipo)) return;
    Cart._items = Cart._items.map((i) => (lineKey(i) === key ? Object.assign({}, i, { tipo }) : i));
    Cart._save();
  },
  clear() {
    Cart._items = [];
    Cart._save();
  },
  /** Quita las líneas de productos que ya no existen o dejaron de ser cartable. → cantidad de líneas quitadas. */
  prune(silent) {
    const antes = Cart._items.length;
    Cart._items = Cart._items.filter((i) => Cart.canBuy(productById(i.id)));
    const n = antes - Cart._items.length;
    if (n) Cart._save(silent);
    return n;
  },
  /** Líneas resueltas contra STATE (el precio siempre se lee del producto actual). */
  lines() {
    return Cart._items
      .map((i) => {
        const p = productById(i.id);
        return p ? { id: i.id, key: lineKey(i), p, qty: i.qty, tipo: i.tipo, precio: typeof p.precio === 'number' ? p.precio : null, kit: i.kit ? caseById(i.kit) || catalogKitById(i.kit) : null } : null;
      })
      .filter(Boolean);
  },
  total() {
    return totalInfo(Cart.lines().map((l) => ({ precio: l.precio, cantidad: l.qty })));
  },
};

/* ---- Pedidos: biomaop_pedidos_v1 (cada pedido guarda COPIA de nombre y precio, §4.15) ------------- */
const Orders = {
  list() {
    const raw = Store.json(KEYS.orders, []);
    return Array.isArray(raw) ? raw : [];
  },
  add(o) {
    const l = Orders.list();
    l.unshift(o);
    return Store.set(KEYS.orders, JSON.stringify(l));
  },
  clear() {
    Store.set(KEYS.orders, '[]');
  },
};

/* ---- Editar → guardar (300 ms) → repintar (§1.4, §7.5) ------------------------------------------- */
const Commit = {
  timer: 0,
  /** El panel llama a esto después de cada edición. */
  edit() {
    setSaveStatus('unsaved');
    clearTimeout(Commit.timer);
    Commit.timer = setTimeout(Commit.flush, 300);
  },
  flush() {
    clearTimeout(Commit.timer);
    Commit.timer = 0;
    const quitadas = Cart.prune();
    saveConfig();
    Bus.emit('repaint');
    if (quitadas) Bus.emit('cartpruned', quitadas);
  },
};


/* ===== 20-fx.js ===== */
/* 20-fx.js — efectos pequeños: aviso (Toast, §4.16), entrada de secciones (§8.1-7), texto dividido, contador, imágenes. */

/* ---- Imágenes con marcador cuando faltan (§6.4: nunca relleno falso) ------------------------------- */
function pendBox(cls, key) {
  return h('div', { class: 'img-pend' + (cls ? ' ' + cls : '') }, h('span', null, RU(key || 'pendienteImagen')));
}
/** <img> si la referencia es válida; si no, la caja con el marcador `ui.pendienteImagen`. */
function imgEl(ref, alt, cls, pendKey) {
  const src = imgSrc(ref);
  return src ? h('img', { src, alt: alt || '', class: cls || '', decoding: 'async', loading: WEB ? 'lazy' : null }) : pendBox(cls, pendKey);
}
/** Foto de producto: si falta, la caja dice «Actualizar foto» (2026-11-25, Simon) en vez de «[Pendiente: imagen]». */
const prodImg = (ref, alt) => imgEl(ref, alt, '', 'actualizarFoto');

/* ---- Entrada de secciones: opacidad + translateY(20px), umbral 0,12 (§8.1-7) -------------------- */
/** Props para un bloque que entra con el scroll; en cuadrículas, 50 ms de desfase entre elementos (máximo 6). */
const rv = (i) => ({ 'data-reveal': '', style: { '--d': Math.min(i || 0, 5) * 50 + 'ms' } });
function revealAll(sc, root) {
  const els = $$('[data-reveal]', root);
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((e) => e.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  els.forEach((e) => io.observe(e));
  sc.add(() => io.disconnect());
}

/* ---- Texto dividido por palabras: solo el <h1> del Inicio (§8.1-7) -------------------------------- */
function splitWords(root) {
  let i = 0;
  (function walk(node) {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tk) => {
          if (!tk) return;
          if (/^\s+$/.test(tk)) return frag.appendChild(document.createTextNode(' '));
          const inner = h('span', { style: { '--i': String(i++) } }, tk);
          frag.appendChild(h('span', { class: 'w' }, inner));
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  })(root);
}
/** Anima las palabras al montar. En reducido aparece completo, sin animación (§8.5). */
function playSplit(sc, el) {
  if (isReduced()) return el.classList.add('split-in');
  let r1 = requestAnimationFrame(() => {
    r1 = requestAnimationFrame(() => el.classList.add('split-in'));
  });
  sc.add(() => cancelAnimationFrame(r1));
}

/* ---- Contador 0 → n en 1,4 s con salida cúbica, una vez (§8.2) ------------------------------------- */
/** props: {to, dataK, delay (ms antes de empezar, v7 §5.1), instant (muestra el valor final: repintado por una edición del panel)} */
function Counter(container, props) {
  const to = Number(props.to) || 0;
  const still = isReduced() || props.instant;
  const el = h('span', { class: 'counter', 'data-k': props.dataK || null }, still ? String(to) : '0');
  container.appendChild(el);
  if (still) return () => {};
  let raf = 0;
  let timer = 0;
  const io = new IntersectionObserver(
    (es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const run = () => {
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / 1400);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      };
      if (props.delay) timer = setTimeout(run, props.delay);
      else run();
    },
    { threshold: 0.5 }
  );
  io.observe(el);
  return () => {
    io.disconnect();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
  };
}

/* ---- Fila de una sola línea que se desplaza (v7 §3.3, §4.2): máscara de desvanecido en los bordes SOLO cuando hay más contenido ---- */
function scrollFade(el) {
  const upd = () => {
    const max = el.scrollWidth - el.clientWidth;
    el.classList.toggle('has-left', el.scrollLeft > 2);
    el.classList.toggle('has-right', el.scrollLeft < max - 2);
  };
  el.addEventListener('scroll', upd, { passive: true });
  const ro = new ResizeObserver(upd);
  ro.observe(el);
  Array.from(el.children).forEach((c) => ro.observe(c));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(upd);
  upd();
  return () => {
    el.removeEventListener('scroll', upd);
    ro.disconnect();
  };
}

/* ---- v10 · Fila con asomo (ley 1): contador «1 / 3 →» que sigue al desplazamiento. Mientras la lista de verdad se desplaza
   (en móvil) se puede enfocar para moverla con el teclado; en escritorio es cuadrícula y no suma una parada de Tab.
   sc.mount(lista, PeekCount, { label }) → destroy ---- */
function PeekCount(list, props) {
  const out = h('p', { class: 'peek-count', 'aria-hidden': 'true', hidden: '' });
  list.after(out);
  const upd = () => {
    const rows = list.scrollWidth > list.clientWidth + 1;
    out.hidden = !rows;
    if (!rows) return void (list.removeAttribute('tabindex'), list.removeAttribute('aria-label'));
    list.tabIndex = 0;
    list.setAttribute('aria-label', props.label);
    const box = list.getBoundingClientRect();
    const kids = Array.from(list.children);
    const seen = kids
      .map((k, i) => {
        const r = k.getBoundingClientRect();
        return Math.min(r.right, box.right) - Math.max(r.left, box.left) >= r.width * 0.6 ? i + 1 : 0;
      })
      .filter(Boolean);
    const a = seen[0] || 1;
    const b = seen[seen.length - 1] || a;
    const end = list.scrollLeft >= list.scrollWidth - list.clientWidth - 2;
    out.textContent = (a === b ? a : a + '–' + b) + ' / ' + kids.length + (end ? '' : '  →');
  };
  list.addEventListener('scroll', upd, { passive: true });
  const ro = new ResizeObserver(upd);
  ro.observe(list);
  upd();
  return () => {
    list.removeEventListener('scroll', upd);
    ro.disconnect();
    out.remove();
  };
}

/* ---- Luz que sigue al puntero (la usa la ContactCard, §4.3/§4.13). Sin tilt. (v7: el componente SpotlightCard dejó de usarse y se quitó) ------ */
function attachSpot(el) {
  const move = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', e.clientX - r.left + 'px');
    el.style.setProperty('--my', e.clientY - r.top + 'px');
  };
  el.addEventListener('pointermove', move);
  return () => el.removeEventListener('pointermove', move);
}
/* ---- Aviso (Toast, §4.16): abajo al centro, 2,5 s, se pausa con el mouse y con la pestaña oculta ---- */
const Toast = (() => {
  let cur = null;
  function remove() {
    if (!cur) return;
    clearTimeout(cur.timer);
    document.removeEventListener('visibilitychange', cur.onVis);
    cur.el.remove();
    cur = null;
  }
  function show(msg) {
    remove();
    const root = $('#toast-root');
    const el = h('div', { class: 'toast', role: 'status' }, msg);
    const st = { el, left: 2500, started: 0, timer: 0, paused: false };
    const run = () => {
      st.started = performance.now();
      st.timer = setTimeout(() => {
        el.classList.add('toast--out');
        setTimeout(() => cur && cur.el === el && remove(), 200);
      }, st.left);
    };
    const pause = () => {
      if (st.paused) return;
      st.paused = true;
      clearTimeout(st.timer);
      st.left = Math.max(300, st.left - (performance.now() - st.started));
    };
    const resume = () => {
      if (!st.paused) return;
      st.paused = false;
      run();
    };
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', () => !document.hidden && resume());
    st.onVis = () => (document.hidden ? pause() : resume());
    document.addEventListener('visibilitychange', st.onVis);
    cur = st;
    root.appendChild(el);
    if (document.hidden) st.paused = true;
    else run();
  }
  return { show, remove };
})();

/** Desplaza hasta un elemento y lo resalta 1,2 s con contorno teal discontinuo (§6.1). */
function highlightEl(el) {
  if (!el) return;
  el.scrollIntoView({ block: 'center', behavior: 'auto' });
  el.classList.remove('hl-pulse');
  void el.offsetWidth;
  el.classList.add('hl-pulse');
  setTimeout(() => el.classList.remove('hl-pulse'), 1200);
}


/* ===== 24-shared-fx.js ===== */
/* 24-shared-fx.js — piezas compartidas v9 (§0). Componentes con la firma del sitio: `Comp(container, props) → destroy`
   (se montan con sc.mount(host, Comp, props) y se limpian solos al cambiar de ruta). CSS en 15-shared-fx.css.
   · Bubbles       burbujas que suben dentro de una sección           (Productos; parte 2: Historias)
   · LiquidText    texto que se llena de líquido de arriba hacia abajo, como la píldora (los dígitos de «1998» en Nosotros)
   · ScrollLiquid  indicador de avance de lectura con líquido           (lo monta Floats en 40-chrome.js)
   · La píldora con líquido es solo CSS: clase .liquid (ver 15-shared-fx.css). Llena la píldora entera, sin ola.
   · Años de trayectoria: yearsSince / yearsSince1998 (00-util.js) y companyYears() (10-text.js).
   Movimiento reducido: el criterio de todo el sitio, isReduced() (respeta el interruptor «Animaciones» del panel). */

/* ---- Bubbles (§0.1) ----------------------------------------------------------------------------------------------
   sc.mount(seccion, Bubbles, { count, intensity, className, size, seed })
   - count      cuántas burbujas (por defecto 17: las 12 que tenía Productos en v8 + 5)
   - intensity  0..1 → opacidad máxima y brillo del borde (por defecto 0.8)
   - className  clases extra del contenedor; 'bubbles--dark' para fondos oscuros
   - size       [mín, máx] del diámetro en px (por defecto [8, 26]; v8 era 5–16)
   - seed       semilla: misma semilla = misma distribución (nada salta al repintar)
   Se inserta como PRIMER hijo de `container` (que debe ser position: relative): absoluto, inset 0, overflow hidden,
   pointer-events none. El contenido de la sección va en z-index ≥ 1. Se pausa fuera de pantalla.
   Movimiento reducido: burbujas quietas repartidas en el alto (90-motion.css). */
function Bubbles(container, props) {
  const sc = Scope();
  const o = Object.assign({ count: 17, intensity: 0.8, className: '', size: [8, 26], seed: 7 }, props);
  let s = o.seed >>> 0 || 1;
  const rnd = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296; // LCG: determinista
  const n = Math.max(0, Math.round(o.count));
  const k = clamp(Number(o.intensity), 0, 1);
  const [lo, hi] = o.size;
  const kids = [];
  for (let i = 0; i < n; i++) {
    const x = clamp(((i + 0.5) / n) * 100 + (rnd() - 0.5) * (80 / n), 2, 98); // repartidas a lo ancho, con algo de azar
    const size = lo + Math.pow(rnd(), 1.5) * (hi - lo); // más pequeñas que grandes
    const dur = 15 + rnd() * 13 - (size - lo) * 0.15; // las grandes suben un poco más rápido
    kids.push(
      h('i', {
        class: 'bubbles__b',
        style: {
          '--x': x.toFixed(2) + '%',
          '--s': size.toFixed(1) + 'px',
          '--d': dur.toFixed(2) + 's',
          '--dl': (-rnd() * dur).toFixed(2) + 's', // ya en vuelo al cargar
          '--sway': ((i % 2 ? -1 : 1) * (6 + rnd() * 12)).toFixed(1) + 'px',
          '--y': (6 + rnd() * 82).toFixed(1) + '%', // posición fija con movimiento reducido
        },
      })
    );
  }
  const el = h('div', { class: 'bubbles' + (o.className ? ' ' + o.className : ''), 'aria-hidden': 'true', style: { '--bub-o': (0.45 + 0.5 * k).toFixed(3), '--bub-rim': (0.45 + 0.5 * k).toFixed(3) } }, kids);
  container.prepend(el);
  pauseOffscreen(sc, el);
  return () => {
    sc.destroy();
    el.remove();
  };
}

/* ---- LiquidText (§0.2, variante de texto) ------------------------------------------------------------------------
   sc.mount(host, LiquidText, { text, trigger, className, delay, instant, dir, from })
   - text      texto, nodo (se clona) o función que devuelve un nodo nuevo cada vez
   - trigger   'hover' (por defecto: puntero; al tocar en táctil) · 'view' (se llena UNA vez al entrar en pantalla) ·
               'none' (el llamador pone/quita .is-full; también destroy.fill(true|false))
   - delay     con 'view': ms de espera tras entrar en pantalla (p. ej. para dejar terminar otra entrada)
   - instant   true: aparece ya lleno, sin animación (repintados del panel/idioma y movimiento reducido)
   - dir       1 | -1: hacia qué lado se inclina el líquido al entrar (vecinos alternados = no se ven en espejo)
   - from      'top' (por defecto: entra desde arriba y baja, como la píldora) | 'bottom' (sube desde abajo, como un vaso)
   - className clases extra; 'lq-text--glass' pinta el líquido con un degradado (background-clip: text) como agua en vidrio
   Mismo líquido que la píldora .liquid (v9 parte 2): menisco asimétrico que entra inclinado, se balancea y se asienta.
   Tres copias del texto: la base (la que leen los lectores de pantalla; conserva su propio estilo, p. ej. el contorno del año),
   la del líquido y la del filo brillante de la superficie (las dos aria-hidden), dentro de una capa que avanza; las copias se
   mueven y se inclinan al revés que la capa, así el texto queda quieto y solo avanza el líquido con su filo. Solo `translate` y
   `transform`. Colores: --lq-color (líquido) y --lq-rim-color (filo).
   Devuelve destroy, con destroy.el (el .lq-text) y destroy.fill(on). */
function LiquidText(container, props) {
  const o = Object.assign({ text: '', trigger: 'hover', className: '', delay: 0, instant: false, dir: 1, from: 'top' }, props);
  const mk = () => (typeof o.text === 'function' ? o.text() : o.text instanceof Node ? o.text.cloneNode(true) : document.createTextNode(String(o.text)));
  const el = h(
    'span',
    {
      class:
        'lq-text' +
        (o.trigger === 'hover' ? ' lq-text--hover' : '') +
        (o.instant ? ' is-full lq-text--instant' : '') +
        (o.from === 'bottom' ? ' lq-text--up' : '') +
        (o.dir === -1 ? ' lq-text--mirror' : '') +
        (o.className ? ' ' + o.className : ''),
      style: o.dir === -1 ? { '--lq-dir': '-1' } : null,
    },
    h('span', { class: 'lq-text__base' }, mk()),
    h('span', { class: 'lq-text__fill', 'aria-hidden': 'true' }, h('span', { class: 'lq-text__ink' }, mk()), h('span', { class: 'lq-text__rim' }, h('span', { class: 'lq-text__rim-ink' }, mk())))
  );
  container.appendChild(el);
  let io = null;
  let timer = 0;
  if (o.trigger === 'view' && !o.instant) {
    io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        timer = setTimeout(() => el.classList.add('is-full'), Math.max(0, o.delay));
      },
      { threshold: 0.5 }
    );
    io.observe(el);
  }
  const destroy = () => {
    if (io) io.disconnect();
    clearTimeout(timer);
    el.remove();
  };
  destroy.el = el;
  destroy.fill = (on) => el.classList.toggle('is-full', on !== false);
  return destroy;
}

/* ---- ScrollLiquid (§1.3) -----------------------------------------------------------------------------------------
   Indicador de avance de lectura: empieza LLENO y el nivel baja al bajar por la página (nivel = 1 − avance).
   ≥ 1024 px tubo vertical a la izquierda; < 1024 px barra arriba que se vacía de derecha a izquierda (CSS).
   Scroll pasivo → objetivo; un solo requestAnimationFrame lleva el nivel hacia el objetivo con un resorte subamortiguado
   (inercia: se pasa un poco y se asienta) y se detiene al llegar (no hay bucle en reposo). La superficie es irregular y se mueve
   mientras hay movimiento y 2 s después. Movimiento reducido: el nivel sigue al scroll sin resorte y la superficie queda quieta. */
function ScrollLiquid(container) {
  const sc = Scope();
  const liquid = h('span', { class: 'sliquid__liquid' }, h('span', { class: 'sliquid__wave' }));
  const root = h('div', { class: 'sliquid is-calm', 'aria-hidden': 'true' }, h('span', { class: 'sliquid__tube' }, liquid));
  container.appendChild(root);
  const desk = matchMedia('(min-width: 1024px)');
  let target = 1;
  let level = 1;
  let raf = 0;
  let last = 0;
  let calm = 0;
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    return max > 1 ? clamp(scrollY / max, 0, 1) : 0;
  };
  const paint = () => {
    const empty = ((1 - clamp(level, -0.05, 1.05)) * 100).toFixed(3);
    liquid.style.translate = desk.matches ? `0 ${empty}%` : `-${empty}% 0`;
  };
  // Resorte subamortiguado (ζ ≈ 0,5): el nivel tiene inercia, se pasa un poco y se asienta, como un líquido de verdad
  const K = 140;
  const C = 2 * 0.5 * Math.sqrt(K);
  let vel = 0;
  const tick = (now) => {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    if (isReduced()) {
      level = target;
      vel = 0;
    } else {
      const steps = Math.ceil(dt / (1 / 240));
      const hh = dt / steps;
      for (let i = 0; i < steps; i++) {
        vel += (-K * (level - target) - C * vel) * hh;
        level += vel * hh;
      }
    }
    if (Math.abs(target - level) < 0.0005 && Math.abs(vel) < 0.002) {
      level = target;
      vel = 0;
    }
    paint();
    if (level !== target) raf = requestAnimationFrame(tick);
  };
  const update = () => {
    target = 1 - progress();
    if (target === level) return;
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
    if (!isReduced()) {
      root.classList.remove('is-calm');
      clearTimeout(calm);
      calm = setTimeout(() => root.classList.add('is-calm'), 2000);
    }
  };
  sc.on(window, 'scroll', update, { passive: true });
  sc.on(window, 'resize', update, { passive: true });
  sc.on(desk, 'change', paint);
  sc.bus('route', update);
  // El alto de la página cambia al cargar imágenes, abrir carpetas o repintar: el avance se recalcula
  const ro = new ResizeObserver(update);
  ro.observe($('#main'));
  // Estado inicial sin animación
  level = target = 1 - progress();
  paint();
  return () => {
    sc.destroy();
    ro.disconnect();
    cancelAnimationFrame(raf);
    clearTimeout(calm);
    root.remove();
  };
}


/* ===== 30-comps.js ===== */
/* 30-comps.js — componentes pequeños. Todos siguen la forma `Nombre(container, props) → destroy` (§4). */

/* ---- ProductCard (§4.4) ------------------------------------------------------------------------- */
function waLinkEl(href, cls, label) {
  return href ? h('a', { class: cls, href, target: '_blank', rel: 'noopener' }, label) : null;
}
/** props: {p, mini, index}. Botones como en D: cartable → Agregar + Preguntar; si no → Cotizar. Sin tilt ni magnet. */
function ProductCard(container, props) {
  const p = props.p;
  const name = productName(p);
  const quote = mainWaHref(quoteMessage(p));
  const actions = props.addOnly
    ? h(
        'div',
        { class: 'pcard__actions pcard__actions--center' },
        Cart.canBuy(p)
          ? h('button', { class: 'btn btn-teal btn-sm liquid', type: 'button', 'data-act': 'add', onClick: () => CartUI.addProduct(p.id, 1) }, RU('agregar'))
          : waLinkEl(quote, 'btn btn-teal btn-sm liquid', RU('cotizar'))
      )
    : h(
    'div',
    { class: 'pcard__actions' },
    Cart.canBuy(p)
      ? [
          h('button', { class: 'btn ' + (props.mini ? 'btn-outline' : 'btn-navy') + ' btn-sm', type: 'button', 'data-act': 'add', onClick: () => CartUI.addProduct(p.id, 1) }, RU('agregar')),
          waLinkEl(quote, 'btn btn-soft btn-sm', RU('preguntar')),
        ]
      : waLinkEl(quote, 'btn btn-soft btn-sm', RU('cotizar'))
  );
  const card = h(
    'article',
    Object.assign({ class: 'pcard' + (props.mini ? ' pcard--mini' : ''), 'data-id': p.id, 'data-k': 'productos.' + p.id }, props.mini ? {} : rv(props.index)),
    h('div', { class: 'pcard__img' }, prodImg(p.img, name)),
    h(
      'div',
      { class: 'pcard__body' },
      !props.mini && h('div', { class: 'pcard__tag' }, R(p.tag)),
      h('h3', { class: 'pcard__name' }, h('a', { class: 'pcard__link', href: productHref(p.id) }, R(cardName(p)))),
      !props.mini && h('p', { class: 'pcard__short' }, R(p.corto)),
      props.sub && h('p', { class: 'pcard__sub' }, props.sub),
      typeof p.precio === 'number' && h('div', { class: 'pcard__price' }, fmtMoney(p.precio)),
      actions
    )
  );
  container.appendChild(card);
  return () => {};
}

/* ---- RelatedCard (Fase 1, 2026-11-17) ------------------------------------------------------------------
   Producto relacionado en el detalle de un servicio: nombre, imagen, «Cotizar kit» (primaria: llena, con líquido, abre WhatsApp con el
   producto en el mensaje) y «Ver productos» (secundaria: contorno, lleva al detalle del producto). ProductCard sigue siendo el de Productos. */
function RelatedCard(container, props) {
  const p = props.p;
  const name = productName(p);
  const quote = mainWaHref(quoteMessage(p));
  const card = h(
    'article',
    Object.assign({ class: 'rcard', 'data-id': p.id, 'data-k': 'productos.' + p.id }, rv(props.index)),
    h('h3', { class: 'rcard__name' }, R(cardName(p))),
    h('div', { class: 'rcard__img' }, prodImg(p.img, name)),
    h(
      'div',
      { class: 'rcard__actions' },
      // 2026-11-21: fuera de los servicios con kit la acción principal es «Comprar» (agrega al carrito); si no se vende en línea, «Cotizar»
      Cart.canBuy(p)
        ? h('button', { class: 'btn btn-teal btn-sm liquid rcard__quote', type: 'button', 'data-act': 'add', onClick: () => CartUI.addProduct(p.id, 1) }, RU('comprar'))
        : waLinkEl(quote, 'btn btn-teal btn-sm liquid rcard__quote', RU('cotizar')),
      h('a', { class: 'btn btn-outline btn-sm rcard__more', href: productHref(p.id) }, RU('verProductos'))
    )
  );
  container.appendChild(card);
  return () => {};
}

/* ---- KitCard (2026-11-21) ---------------------------------------------------------------------------------
   Servicios con kit (pozos, trampas, PTAR): UNA tarjeta con las imágenes de los productos en una fila, «Comprar kit» (píldora larga, la de
   más jerarquía; agrega el kit al carrito; antes del 2026-11-30 era «Cotizar kit» por WhatsApp) y debajo «Ver productos» (abre ese kit en Productos). */
const KIT_SERVICES = ['pozos', 'trampas', 'ptar'];
function KitCard(container, props) {
  const c = STATE.casosKit.find((k) => k.servicio === props.s.id) || null;
  const quote = mainWaHref(c ? kitMessage(c) : plainText(props.s.mensajeWA));
  const buyIds = props.products.filter(Cart.canBuy).map((p) => p.id);
  const card = h(
    'article',
    Object.assign({ class: 'rcard rcard--kit', 'data-k': 'servicios.' + props.s.id }, rv(0)),
    h(
      'div',
      { class: 'rcard__imgs' },
      props.products.map((p) => h('figure', { class: 'rcard__img' }, prodImg(p.img, productName(p)), h('figcaption', null, R(cardName(p)))))
    ),
    h(
      'div',
      { class: 'rcard__actions' },
      // 2026-11-30 (Simon): «Comprar kit» mete el kit en el carrito; solo si ningún producto se vende en línea vuelve a «Cotizar kit»
      buyIds.length
        ? h('button', { class: 'btn btn-teal btn-lg liquid rcard__quote', type: 'button', 'data-act': 'add', onClick: () => CartUI.addKit(buyIds, c ? c.id : props.s.id, c && c.linea) }, RU('comprarKit'))
        : waLinkEl(quote, 'btn btn-teal btn-lg liquid rcard__quote', RU('cotizarKit')),
      h('a', { class: 'btn btn-outline rcard__more', href: c ? '#/productos?caso=' + encodeURIComponent(c.id) : '#/productos' }, RU('verProductos'))
    )
  );
  container.appendChild(card);
  return () => {};
}

/* ---- Chips (§4.5) --------------------------------------------------------------------------------
   role=radiogroup con flechas (selector de kits). v7 §4.2: `scrollRow` = las opciones van en UNA sola fila que se desplaza donde no cabe;
   con las flechas, la opción elegida se lleva a la vista con scrollIntoView({inline:'nearest', block:'nearest'}). */
function Chips(container, props) {
  const items = props.items;
  const wrap = h('div', { class: 'chips' + (props.className ? ' ' + props.className : '') + (props.scrollRow ? ' scrollrow' : ''), 'data-k': props.dataK || null });
  let current = props.value == null ? null : props.value;
  const btns = [];
  wrap.setAttribute('role', 'radiogroup');
  if (props.label) wrap.setAttribute('aria-label', props.label);
  const paint = () =>
    btns.forEach((b, i) => {
      const on = items[i].id === current;
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.classList.toggle('on', on);
      b.tabIndex = on || (current == null && i === 0) ? 0 : -1;
    });
  const choose = (id, focus) => {
    current = id;
    paint();
    if (focus) {
      const b = btns[items.findIndex((x) => x.id === id)];
      b.focus();
      b.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }
    props.onSelect && props.onSelect(id);
  };
  items.forEach((it, i) => {
    const b = h(
      'button',
      {
        class: 'chip',
        type: 'button',
        role: 'radio',
        'aria-checked': 'false',
        'data-id': it.id,
        onClick: () => choose(it.id),
        onKeydown: (e) => {
          const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (move) {
            e.preventDefault();
            choose(items[(i + move + items.length) % items.length].id, true);
          }
        },
      },
      h('i', { 'aria-hidden': 'true' }, it.icon), // texto o nodo (v8: el selector pasa un vector SVG)
      h('span', null, R(it.label))
    );
    btns.push(b);
    wrap.append(b);
  });
  paint();
  container.appendChild(wrap);
  props.onReady && props.onReady({ select: (id) => ((current = id), paint()) });
  const off = props.scrollRow ? scrollFade(wrap) : null;
  return () => off && off();
}

/* ---- Faq (§4.19): <details> nativos; el "+" gira 45° en 200 ms (CSS) ----------------------------- */
function Faq(container, props) {
  const wrap = h('div', { class: 'faq', 'data-k': props.dataK || null });
  props.items.forEach((it, i) =>
    wrap.append(
      h(
        'details',
        Object.assign({ class: 'faq__item', 'data-k': (props.dataK || 'faq') + '.' + i }, rv(i)),
        h('summary', null, h('span', { class: 'faq__q' }, R(it.p)), h('span', { class: 'faq__plus', 'aria-hidden': 'true' })),
        h('div', { class: 'faq__a' }, h('p', null, R(it.r)))
      )
    )
  );
  container.appendChild(wrap);
  return () => {};
}

/* ---- CompareSlider (§4.7): arrastre con el puntero + teclado (flechas ±5 %, Inicio, Fin) -------------- */
function CompareSlider(container, props) {
  if (!imgSrc(props.antes) || !imgSrc(props.despues)) {
    container.appendChild(pendBox('compare-pend'));
    return () => {};
  }
  const label = props.alt || '';
  const el = h(
    'div',
    {
      class: 'compare',
      role: 'slider',
      tabindex: '0',
      'aria-label': label,
      'aria-orientation': 'horizontal',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': '50',
      'aria-valuetext': U('antes') + ' / ' + U('despues'),
    },
    imgEl(props.antes, label + ' — ' + U('antes')),
    h('div', { class: 'compare__after' }, imgEl(props.despues, label + ' — ' + U('despues'))),
    h('span', { class: 'compare__tag compare__tag--l' }, RU('antes')),
    h('span', { class: 'compare__tag compare__tag--r' }, RU('despues')),
    h('div', { class: 'compare__bar' })
  );
  let pos = 50;
  let drag = false;
  const set = (v) => {
    pos = clamp(v, 0, 100);
    el.style.setProperty('--pos', pos + '%');
    el.setAttribute('aria-valuenow', String(Math.round(pos)));
  };
  const fromX = (x) => {
    const r = el.getBoundingClientRect();
    set(((x - r.left) / r.width) * 100);
  };
  const down = (e) => {
    drag = true;
    try {
      el.setPointerCapture(e.pointerId);
    } catch (err) {
      /* sin captura */
    }
    fromX(e.clientX);
  };
  const move = (e) => drag && fromX(e.clientX);
  const up = () => (drag = false);
  const key = (e) => {
    const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
    if (step) set(pos + step);
    else if (e.key === 'Home') set(0);
    else if (e.key === 'End') set(100);
    else return;
    e.preventDefault();
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', key);
  container.appendChild(el);
  set(50);
  return () => {
    el.removeEventListener('pointerdown', down);
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', up);
    el.removeEventListener('pointercancel', up);
    el.removeEventListener('keydown', key);
  };
}

/* ---- Marquee (§4.8): pista duplicada, 50 s por vuelta, pausa con el mouse, fuera de pantalla y pestaña oculta ---- */
function Marquee(container, props) {
  const list = props.clientes.filter(clientComplete);
  if (!list.length) return () => {};
  // data-c = id del cliente: permite ajustar un logo puntual (p. ej. Derilac en la franja blanca del Inicio, 30-pages.css)
  const mk = (c, dup) => h('div', Object.assign({ class: 'marq__item' + (dup ? ' marq__dup' : ''), 'data-c': c.id }, dup ? { 'aria-hidden': 'true' } : {}), imgEl(c.img, dup ? '' : clientName(c)));
  const track = h('div', { class: 'marq__track' }, list.map((c) => mk(c, false)), list.map((c) => mk(c, true)));
  // Con movimiento reducido la fila se desplaza a mano (90-motion.css): también con el teclado, así que recibe el foco
  const el = h('div', Object.assign({ class: 'marq', 'data-k': 'clientes' }, isReduced() ? { tabindex: '0', role: 'region', 'aria-label': plainText(kv('textos', 'inicio.clientes.k')) } : {}), track);
  container.appendChild(el);
  return watchVisible(el, (v) => track.classList.toggle('is-paused', !v));
}

/* ---- CompareColumns (§4.11) — «La diferencia»; v8: vive en Servicios (servicios.tapar.*) ------------------- */
function CompareColumns(container) {
  const col = (side) =>
    h(
      'div',
      Object.assign({ class: 'cols__col cols__col--' + side }, rv(side === 'a' ? 0 : 1)),
      h('div', { class: 'cols__k', 'data-k': `servicios.tapar.${side}.k` }, RK(`servicios.tapar.${side}.k`)),
      h('h3', { class: 'cols__t', 'data-k': `servicios.tapar.${side}.t` }, RK(`servicios.tapar.${side}.t`)),
      h(
        'ul',
        { class: 'cols__list' },
        [1, 2, 3].map((n) => h('li', null, h('span', { class: 'cols__mark', 'aria-hidden': 'true' }, side === 'a' ? '✕' : '✓'), h('span', { 'data-k': `servicios.tapar.${side}.${n}` }, RK(`servicios.tapar.${side}.${n}`))))
      )
    );
  container.appendChild(h('div', { class: 'cols' }, col('a'), col('b')));
  return () => {};
}

/* ---- ContactBlock + ContactCard (§4.13) -------------------------------------------------------------- */
function ContactCard(container, props) {
  const g = props.g;
  const num = String(g.wa || '').replace(/\s+/g, '');
  const valid = WA_NUM_RE.test(num);
  const phone = String(g.telefono || '').trim();
  const card = h(
    'article',
    Object.assign({ class: 'ccard spot', 'data-spot': '', 'data-id': g.id, 'data-k': 'contacto.gerentes.' + g.id }, rv(props.index)),
    h('span', { class: 'ccard__chip' }, R(STATE.empresa.nombreEmpresa)),
    h('h3', { class: 'ccard__name' }, R(managerName(g))),
    h('p', { class: 'ccard__role' }, R(g.cargo)),
    h('hr', { class: 'ccard__rule' }),
    h('div', { class: 'ccard__label' }, RU('whatsapp')),
    h('div', { class: 'ccard__phone' }, phone ? phone : RU('pendienteTelefono')),
    valid &&
      h(
        'div',
        { class: 'ccard__btns' },
        h('a', { class: 'btn btn-wa', href: waHref(num, generalMsg()), target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), RU('whatsapp')),
        h('a', { class: 'btn btn-outline-light', href: 'tel:+' + num }, RU('llamar'))
      )
  );
  container.appendChild(card);
  return attachSpot(card);
}
/** `showEmails`: debajo de la cuadrícula, la etiqueta contacto.correos y cada correo como mailto: (solo en I9 y N6). */
function ContactBlock(container, props) {
  const sc = Scope();
  const grid = h('div', { class: 'contact__grid' });
  const block = h('div', { class: 'contact', 'data-contact': '' }, grid);
  STATE.contacto.gerentes.forEach((g, i) => sc.mount(grid, ContactCard, { g, index: i }));
  if (props.showEmails) {
    block.append(
      h(
        'div',
        Object.assign({ class: 'contact__mails' }, rv(0)),
        h('span', { class: 'contact__mails-k' }, RK('contacto.correos')),
        STATE.empresa.correos.filter((m) => EMAIL_RE.test(m)).map((m) => h('a', { class: 'contact__mail', href: 'mailto:' + m }, m))
      )
    );
  }
  container.appendChild(block);
  return () => sc.destroy();
}


/* ===== 32-lens.js ===== */
/* 32-lens.js — Lens (§4.10, de la opción C).
   La lente PORTA el canvas #mic de landing-c-laboratorio.html (FX.canvas, modo "microbes") y le suma lo que pide §4.10.
   v7 §2: la narrativa agua turbia → limpia (TurbidNarrative, makeParticles, drawParticles) se eliminó del Inicio y de este módulo. */

/* ========================= Lens ========================= */
function Lens(container) {
  const sc = Scope();
  const cv = h('canvas', { 'aria-hidden': 'true' });
  const lens = h('div', { class: 'lens', role: 'img', 'aria-label': plainText(kv('textos', 'inicio.como.lente')) }, cv);
  const cap = h('p', { class: 'lens__cap', 'data-k': 'inicio.como.lente' }, RK('inicio.como.lente'));
  container.appendChild(h('div', { class: 'lens-wrap' }, lens, cap));

  const ctx = cv.getContext('2d');
  let W = 0;
  let H = 0;
  const mouse = { x: -999, y: -999 };
  const MAX_MICROBES = innerWidth < 700 ? 10 : 14; // máximo 14 microbios
  const MAX_MOTES = 24; // máximo 24 motas
  let microbes = [];
  let motes = [];
  // Mismo generador que FX.canvas (modo "microbes") de C; las motas nacen en el borde del círculo
  const mkMicrobe = () => ({ x: Math.random() * W, y: Math.random() * H, r: 2 + Math.random() * 4, s: 0.2 + Math.random() * 0.7, a: Math.random() * 6.28, w: Math.random() * 6.28, ox: 0, oy: 0, vx: 0, vy: 0 });
  const edgePoint = () => {
    const ang = Math.random() * 6.283;
    const rad = (Math.min(W, H) / 2) * (0.86 + Math.random() * 0.1);
    return { x: W / 2 + Math.cos(ang) * rad, y: H / 2 + Math.sin(ang) * rad };
  };
  const mkMote = (inside) => {
    const pt = inside ? { x: W * (0.15 + Math.random() * 0.7), y: H * (0.15 + Math.random() * 0.7) } : edgePoint();
    return { x: pt.x, y: pt.y, r0: 3 + Math.random() * 4, k: 1, dying: 0, vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2 };
  };
  const size = () => {
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width;
    H = r.height;
    cv.width = Math.max(1, W * dpr);
    cv.height = Math.max(1, H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    microbes = Array.from({ length: MAX_MICROBES }, mkMicrobe);
    motes = Array.from({ length: MAX_MOTES }, () => mkMote(true));
  };
  size();
  const ro = new ResizeObserver(() => size());
  ro.observe(cv);
  sc.add(() => ro.disconnect());

  const onMove = (e) => {
    const r = cv.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  };
  const onLeave = () => {
    mouse.x = mouse.y = -999;
  };
  if (isFine()) {
    sc.on(lens, 'pointermove', onMove);
    sc.on(lens, 'pointerleave', onLeave);
  }

  function drawMicrobe(p) {
    ctx.save();
    ctx.translate(p.x + p.ox, p.y + p.oy);
    ctx.rotate(p.a);
    ctx.beginPath();
    ctx.ellipse(0, 0, p.r * 2.2, p.r, 0, 0, 6.28);
    ctx.fillStyle = 'rgba(43,46,130,.55)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.r * 0.9, 0, p.r * 0.35, 0, 6.28);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fill();
    ctx.restore();
  }
  function drawMote(m) {
    if (m.k <= 0.02) return;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r0 * m.k, 0, 6.28);
    ctx.fillStyle = 'rgba(139,110,66,.7)';
    ctx.fill();
  }
  let last = 0;
  function step(now, animate) {
    const dt = animate ? Math.min(50, now - (last || now)) : 0;
    last = now;
    ctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      if (m.dying) {
        m.dying += dt;
        m.k = 1 - m.dying / 1200; // la mota se encoge hasta desaparecer en 1,2 s…
        if (m.dying >= 1200) Object.assign(m, mkMote(false)); // …y vuelve a nacer en el borde
      } else {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < 0 || m.x > W) m.vx *= -1;
        if (m.y < 0 || m.y > H) m.vy *= -1;
      }
      drawMote(m);
    }
    for (const p of microbes) {
      if (animate) {
        p.w += 0.02;
        p.a += Math.sin(p.w) * 0.03;
        p.x += Math.cos(p.a) * p.s;
        p.y += Math.sin(p.a) * p.s;
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20;
        if (p.y > H + 20) p.y = -20;
        // Se apartan del cursor 40 px, con resorte
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 40 && d > 0.01) {
          p.vx += (dx / d) * ((40 - d) / 40) * 1.6;
          p.vy += (dy / d) * ((40 - d) / 40) * 1.6;
        }
        p.vx += -p.ox * 0.08;
        p.vy += -p.oy * 0.08;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.ox += p.vx;
        p.oy += p.vy;
        // Si un microbio toca una mota, la mota empieza a encogerse
        for (const m of motes) if (!m.dying && Math.hypot(p.x - m.x, p.y - m.y) < p.r * 1.8 + m.r0) m.dying = 1;
      }
      drawMicrobe(p);
    }
  }
  let raf = 0;
  const loop = (now) => {
    step(now, true);
    raf = requestAnimationFrame(loop);
  };
  if (isReduced()) step(0, false); // §8.5: estático (se pinta un solo cuadro)
  else
    sc.add(
      watchVisible(lens, (v) => {
        cancelAnimationFrame(raf);
        raf = 0;
        if (v) {
          last = 0;
          raf = requestAnimationFrame(loop);
        }
      })
    );
  sc.add(() => cancelAnimationFrame(raf));
  return () => sc.destroy();
}


/* ===== 33-lens-glass.js ===== */
/* 33-lens-glass.js — Microscopio «liquid glass» de «Cómo trabajamos» (aprobado por Simon el 2026-11-21, vista previa opciones-como/dist/lente.html).
   LiquidLens(container) → destroy, con destroy.set(etapa): 0 = agua turbia, 1 = microbios trabajando, 2 = agua limpia.
   · Bisel de vidrio esmerilado + lente con refracción en el borde (filtro SVG) + filo iridiscente + brillos que siguen al cursor.
   · Partículas = meta balls (mismo campo que 49-metaballs.js) de DOS grupos: microbios (navy, «el morado» que eligió Simon) y materia
     orgánica (café). Los microbios van hacia la mota café más cercana y donde se tocan el color se mezcla. El cursor las aparta.
   · Al cambiar de etapa las bolas crecen o se encogen (no se remonta el WebGL). Movimiento reducido (isReduced()): sin deriva ni cursor.
   · Sin WebGL no pinta partículas: queda el agua en CSS. Nunca tumba la página. */
const LB_MAX = 72;
const LB_FRAG = `precision highp float;
uniform vec2 uRes;uniform vec3 uB[${LB_MAX}];uniform float uG[${LB_MAX}];uniform int uN;
uniform vec3 uA1,uA2,uB1,uB2;
void main(){
  float px=1./min(uRes.x,uRes.y);
  vec2 p=(gl_FragCoord.xy-.5*uRes)*px;
  float f=0.,fb=0.;vec2 g=vec2(0.);
  for(int i=0;i<${LB_MAX};i++){
    if(i>=uN)break;
    vec2 d=p-uB[i].xy;float r2=uB[i].z*uB[i].z;float q=dot(d,d)+1e-6;
    float c=r2/q;f+=c;fb+=c*uG[i];g-=2.*r2*d/(q*q);
  }
  float gm=length(g)+1e-5;
  float a=clamp((f-1.)/(gm*px*1.5)+.5,0.,1.);
  float t=clamp((f-1.)/.9,0.,1.);
  vec3 n=normalize(vec3(-g/gm*(1.-t),.25+t));
  float spec=pow(max(dot(n,normalize(vec3(-.35,.55,.75))),0.),24.);
  float w=clamp(fb/max(f,1e-4),0.,1.);
  vec3 col=mix(mix(uA1,uA2,t),mix(uB1,uB2,t),w)+vec3(1.)*spec*.55;
  gl_FragColor=vec4(col*a,a);
}`;
/** Cuántos microbios y cuánta materia orgánica se ven en cada etapa (de un máximo de 30 + 38). */
const LENS_STAGES = [
  { teal: 8, brown: 38 },
  { teal: 24, brown: 22 },
  { teal: 30, brown: 4 },
];

function LensBalls(container, o) {
  const canvas = h('canvas', { class: 'glens__balls', 'aria-hidden': 'true' });
  container.prepend(canvas);
  const noop = () => canvas.remove();
  noop.set = () => {};
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return noop;
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : (console.error('LensBalls: ' + gl.getShaderInfoLog(s)), null);
  };
  const vs = sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  const fs = sh(gl.FRAGMENT_SHADER, LB_FRAG);
  if (!vs || !fs) return noop;
  const pr = gl.createProgram();
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(pr, n);
  gl.uniform3fv(u('uA1'), [0.42, 0.45, 0.85]); // microbio: filo
  gl.uniform3fv(u('uA2'), [0.17, 0.18, 0.51]); // microbio: cuerpo navy (#2b2e82)
  gl.uniform3fv(u('uB1'), [0.72, 0.6, 0.38]); // materia orgánica: filo café claro
  gl.uniform3fv(u('uB2'), [0.43, 0.31, 0.15]); // materia orgánica: cuerpo café

  const R = Math.random;
  const TAU = Math.PI * 2;
  const H = 0.4; // medio recorrido: el agua es un círculo de radio 0,5
  const SIZE = 0.017;
  const mk = (grp, idx) => ({ grp, idx, a: R() * TAU, ph: R() * TAU, s: 0.12 + R() * 0.3, r: SIZE * (0.6 + R() * 0.9), hx: R() * 2 - 1, hy: R() * 2 - 1, ox: 0, oy: 0, vx: 0, vy: 0, x: 0, y: 0, k: 0 });
  const balls = [...Array.from({ length: 30 }, (_, i) => mk(0, i)), ...Array.from({ length: 38 }, (_, i) => mk(1, i))];
  const data = new Float32Array(LB_MAX * 3);
  const grp = new Float32Array(LB_MAX);
  balls.forEach((b, i) => (grp[i] = b.grp));
  gl.uniform1fv(u('uG'), grp);
  let want = LENS_STAGES[1];
  const on = (b) => b.idx < (b.grp === 0 ? want.teal : want.brown);

  const ptr = { x: 0, y: 0, on: false };
  const move = (e) => Object.assign(ptr, { x: e.clientX, y: e.clientY, on: true });
  const leave = () => (ptr.on = false);
  container.addEventListener('pointermove', move);
  container.addEventListener('pointerleave', leave);
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  const dpr = Math.min(devicePixelRatio || 1, 2);
  let raf = 0;
  let last = 0;
  let cx = 0;
  let cy = 0;
  const frame = (ms) => {
    raf = requestAnimationFrame(frame);
    if (!visible) return (last = 0);
    const w = Math.round(canvas.clientWidth * dpr);
    const hgt = Math.round(canvas.clientHeight * dpr);
    if (!w || !hgt) return;
    if (canvas.width !== w || canvas.height !== hgt) {
      canvas.width = w;
      canvas.height = hgt;
      gl.viewport(0, 0, w, hgt);
    }
    const still = isReduced();
    const k = Math.min(3, last ? (ms - last) / 16.7 : 1); // pasos por tiempo, no por cuadro
    last = ms;
    const t = still ? 40 : (ms / 1000) * 0.8;
    const m = Math.min(canvas.clientWidth, canvas.clientHeight);
    let px = 9;
    let py = 9;
    if (ptr.on && !still) {
      const r = canvas.getBoundingClientRect();
      px = (ptr.x - r.left - r.width / 2) / m;
      py = -(ptr.y - r.top - r.height / 2) / m;
    }
    cx += ((ptr.on ? px : 0) - cx) * 0.14;
    cy += ((ptr.on ? py : 0) - cy) * 0.14;
    for (const b of balls) {
      const q = t * b.s * 0.45;
      b.dx = H * (b.hx * 0.8 + 0.3 * Math.sin(q + b.a) + 0.18 * Math.sin(q * 1.9 + b.ph));
      b.dy = H * (b.hy * 0.8 + 0.3 * Math.sin(q * 1.3 + b.ph) + 0.18 * Math.cos(q * 2.3 + b.a));
      b.x = b.dx + b.ox;
      b.y = b.dy + b.oy;
      b.k += ((on(b) ? 1 : 0) - b.k) * Math.min(1, 0.05 * k); // al cambiar de etapa crecen o se encogen, no aparecen de golpe
    }
    if (!still)
      for (const b of balls) {
        if (b.k < 0.02) continue;
        let fx = 0;
        let fy = 0;
        if (b.grp === 0) {
          // el microbio va hacia la materia orgánica más cercana
          let best = null;
          let bd = 0.18;
          for (const c of balls) {
            if (c.grp !== 1 || c.k < 0.3) continue;
            const d = Math.hypot(c.x - b.x, c.y - b.y);
            if (d < bd) (bd = d), (best = c);
          }
          if (best && bd > 0.005) {
            fx += ((best.x - b.x) / bd) * 0.0004 * (1 - bd / 0.18);
            fy += ((best.y - b.y) / bd) * 0.0004 * (1 - bd / 0.18);
          }
        }
        if (ptr.on) {
          // el cursor las aparta
          const dx = b.x - px;
          const dy = b.y - py;
          const d = Math.hypot(dx, dy);
          if (d < 0.12 && d > 1e-3) {
            fx += (dx / d) * 0.004 * (1 - d / 0.12);
            fy += (dy / d) * 0.004 * (1 - d / 0.12);
          }
        }
        b.vx = (b.vx + (fx - b.ox * 0.0012) * k) * Math.pow(0.93, k);
        b.vy = (b.vy + (fy - b.oy * 0.0012) * k) * Math.pow(0.93, k);
        b.ox += b.vx * k;
        b.oy += b.vy * k;
        const rr = Math.hypot(b.dx + b.ox, b.dy + b.oy);
        if (rr > 0.46) {
          const s = 0.46 / rr;
          b.ox = (b.dx + b.ox) * s - b.dx;
          b.oy = (b.dy + b.oy) * s - b.dy;
        }
      }
    balls.forEach((b, i) => data.set([b.dx + b.ox, b.dy + b.oy, b.r * b.k * (1 + 0.1 * Math.sin(t * 0.9 + b.ph))], i * 3));
    data.set([cx, cy, ptr.on && !still ? 0.028 : 0.0001], balls.length * 3); // gota del cursor (grupo microbio)
    gl.uniform2f(u('uRes'), w, hgt);
    gl.uniform3fv(u('uB'), data);
    gl.uniform1i(u('uN'), balls.length + 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  raf = requestAnimationFrame(frame);
  const destroy = () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    container.removeEventListener('pointermove', move);
    container.removeEventListener('pointerleave', leave);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove();
  };
  destroy.set = (stage) => (want = LENS_STAGES[stage] || LENS_STAGES[1]);
  return destroy;
}

/** Mapa de refracción del borde (una vez por página): hacia el borde la imagen se toma de más adentro (r^4), como en un vidrio grueso. */
function lensRefractionFilter() {
  if (document.getElementById('glens-refract')) return;
  const N = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const cx = cv.getContext('2d');
  const img = cx.createImageData(N, N);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const dx = ((x + 0.5) / N) * 2 - 1;
      const dy = ((y + 0.5) / N) * 2 - 1;
      const r = Math.hypot(dx, dy);
      const k = r < 1 ? Math.pow(r, 4) : 0;
      const i = (y * N + x) * 4;
      img.data[i] = 128 - (dx / (r || 1)) * k * 127;
      img.data[i + 1] = 128 - (dy / (r || 1)) * k * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  cx.putImageData(img, 0, 0);
  const t = document.createElement('template');
  t.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="glens-refract" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage result="map" preserveAspectRatio="none" x="0" y="0" width="300" height="300"/><feDisplacementMap in="SourceGraphic" in2="map" scale="40" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
  const svg = t.content.firstChild;
  svg.querySelector('feImage').setAttribute('href', cv.toDataURL());
  document.body.appendChild(svg);
}

function LiquidLens(container) {
  const sc = Scope();
  lensRefractionFilter();
  const fluid = h('div', { class: 'glens__fluid' });
  const el = h(
    'div',
    { class: 'glens', role: 'img', 'aria-label': plainText(kv('textos', 'inicio.como.lente')) },
    h('div', { class: 'glens__bezel' }),
    h('div', { class: 'glens__well' }, fluid),
    h('div', { class: 'glens__rim' }),
    h('div', { class: 'glens__spec' })
  );
  container.appendChild(el);
  // el mapa de refracción se ajusta al tamaño real del agua
  const ro = new ResizeObserver(() => {
    const s = fluid.clientWidth;
    const f = document.getElementById('glens-refract');
    if (!s || !f) return;
    f.querySelector('feImage').setAttribute('width', s);
    f.querySelector('feImage').setAttribute('height', s);
    f.querySelector('feDisplacementMap').setAttribute('scale', Math.round(s * 0.14));
  });
  ro.observe(fluid);
  sc.add(() => ro.disconnect());
  const balls = sc.mount(fluid, LensBalls, {});
  // brillos que siguen al cursor con un resorte sin rebote
  if (!isReduced() && isFine()) {
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.setProperty('--lx', x.toFixed(3));
      el.style.setProperty('--ly', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => raf || (raf = requestAnimationFrame(tick));
    sc.on(el, 'pointermove', (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      kick();
    });
    sc.on(el, 'pointerleave', () => ((tx = ty = 0), kick()));
    sc.add(() => cancelAnimationFrame(raf));
  }
  const destroy = () => {
    sc.destroy();
    el.remove();
  };
  destroy.set = (stage) => balls.set(stage);
  return destroy;
}


/* ===== 34-gallery.js ===== */
/* 34-gallery.js — AccordionGallery (§4.12, §5.1).

   Porte a JavaScript sin React de ReactBits "Accordion Gallery" (vendor/reactbits/AccordionGallery.jsx).
   Copyright (c) 2026 David Haz — MIT + Commons Clause. Se usa como parte de un sitio web; el porte NO se
   redistribuye por separado (ver vendor/reactbits/LICENSE.md y PLAN.md §5).

   Se portan tal cual: applyLayout, la timeline de GSAP, el parallax, la barra y la etiqueta.
   Solo cambian useState/useRef por variables y llamadas directas.
   Lo único que se agrega: el chip `tipo` (REEL o CARRUSEL) arriba a la izquierda de cada panel (como en A). */

function AccordionGallery(container, opts) {
  const reduced = isReduced();
  const o = Object.assign(
    { items: [], defaultIndex: 0, accentColor: '#6FC0C8', overlayColor: '#070A1F', textColor: '#FFFFFF', height: 460, gap: 10, radius: 22, expandRatio: 0.52, duration: 0.6, ease: 'power3.out', parallax: 0.5, tilt: 8, stagger: 0.06, showLabels: true },
    opts
  );
  // §8.5: con movimiento reducido, duration/parallax/tilt valen 0
  if (reduced) Object.assign(o, { duration: 0, parallax: 0, tilt: 0 });
  const items = o.items;
  const count = items.length;
  const hasGsap = typeof window.gsap !== 'undefined';
  const gsap = window.gsap;

  let orientation = innerWidth >= 720 ? 'horizontal' : 'vertical'; // §5.1
  const trigger = isFine() ? 'hover' : 'click'; // 'hover' con puntero fino, 'click' con táctil
  let active = clamp(o.defaultIndex, 0, count - 1);
  let tl = null;
  let firstRun = true;
  let mediaSize = 320;
  let root = null;
  let ro = null;
  let panels = [];
  let medias = [];
  let bars = [];
  let texts = [];
  const sc = Scope();

  function applyLayout(animate) {
    if (!panels.length) return;
    const vertical = orientation === 'vertical';
    const r = Math.min(Math.max(o.expandRatio, 0.2), 0.9);
    const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
    if (tl) tl.kill();
    const dur = animate && !reduced ? o.duration : 0;

    if (!hasGsap) {
      // Sin GSAP: flex-grow con CSS (300 ms, --ease-out) y sin parallax
      panels.forEach((panel, i) => {
        const isActive = i === active;
        panel.style.flexGrow = String(isActive ? grow : 1);
        medias[i].style.setProperty('--ag-dim', String(isActive ? 0 : 0.35));
        if (bars[i]) {
          bars[i].style.opacity = isActive ? '1' : '0';
          texts[i].style.opacity = isActive ? '1' : '0';
        }
      });
      return;
    }

    tl = gsap.timeline();
    panels.forEach((panel, i) => {
      const isActive = i === active;
      const media = medias[i];
      const bar = bars[i];
      const text = texts[i];
      const rot = isActive ? 0 : i < active ? o.tilt : -o.tilt;
      const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };
      tl.to(panel, Object.assign({ flexGrow: isActive ? grow : 1, duration: dur, ease: o.ease }, rotProp), 0);
      if (media) {
        const drift = Math.max(-1.5, Math.min(1.5, active - i));
        const shift = drift * o.parallax * mediaSize * 0.06;
        tl.to(
          media,
          {
            xPercent: -50,
            yPercent: -50,
            x: vertical ? 0 : isActive ? 0 : shift,
            y: vertical ? (isActive ? 0 : shift) : 0,
            '--ag-dim': isActive ? 0 : 0.35,
            duration: dur,
            ease: o.ease,
          },
          0
        );
      }
      if (o.showLabels && bar && text) {
        if (isActive) tl.to([bar, text], { opacity: 1, x: 0, duration: dur, ease: o.ease, stagger: reduced ? 0 : o.stagger }, 0);
        else tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease: o.ease }, 0);
      }
    });
    if (dur === 0) tl.progress(1, true); // el estado final se aplica de inmediato (sin parpadeo del primer cuadro)
  }

  function setActive(i) {
    if (i === active) return;
    active = i;
    panels.forEach((p, k) => {
      p.classList.toggle('ag-panel--active', k === active);
      if (k === active) p.setAttribute('aria-current', 'true');
      else p.removeAttribute('aria-current');
    });
    applyLayout(true);
  }

  function measure() {
    const vertical = orientation === 'vertical';
    const rect = root.getBoundingClientRect();
    const total = vertical ? rect.height : rect.width;
    const usable = Math.max(total - o.gap * (count - 1), 120);
    const size = Math.max(140, usable * Math.min(Math.max(o.expandRatio, 0.2), 0.9) * 1.22);
    mediaSize = size;
    root.style.setProperty('--ag-media-size', size + 'px');
    applyLayout(!firstRun);
  }

  function build() {
    const vertical = orientation === 'vertical';
    if (tl) tl.kill();
    if (ro) ro.disconnect();
    if (root) root.remove();
    root = h('div', {
      class: 'accordion-gallery' + (vertical ? ' accordion-gallery--vertical' : '') + (hasGsap ? '' : ' accordion-gallery--nogsap'),
      role: 'list',
      'aria-label': o.ariaLabel || '',
      'data-k': 'instagram',
      style: { '--ag-accent': o.accentColor, '--ag-overlay': o.overlayColor, '--ag-text': o.textColor, '--ag-gap': o.gap + 'px', '--ag-radius': o.radius + 'px', height: (vertical ? Math.round(o.height * 1.6) : o.height) + 'px' },
    });
    panels = [];
    medias = [];
    bars = [];
    texts = [];
    items.forEach((item, i) => {
      const isActive = i === active;
      const media = h('span', { class: 'ag-panel__media' }, h('img', { src: item.image, alt: item.alt || item.label || '', draggable: 'false' }));
      const bar = h('span', { class: 'ag-panel__bar' });
      const text = h('span', { class: 'ag-panel__text' }, item.label);
      const panel = h(
        'a',
        {
          class: 'ag-panel' + (isActive ? ' ag-panel--active' : ''),
          style: { borderRadius: o.radius + 'px' },
          href: item.link,
          target: '_blank',
          rel: 'noopener',
          role: 'listitem',
          tabindex: '0',
          'aria-current': isActive ? 'true' : null,
          'aria-label': item.label,
          'data-id': item.id || null,
        },
        h('span', { class: 'ag-panel__frame' }, media, h('span', { class: 'ag-panel__overlay', 'aria-hidden': 'true' })),
        item.tipo && h('span', { class: 'ag-panel__chip' }, item.tipo),
        o.showLabels && h('span', { class: 'ag-panel__label', 'aria-hidden': 'true' }, bar, text)
      );
      // Lógica del original: hover (puntero fino) expande; el primer toque en un panel inactivo lo expande y el segundo abre el enlace
      panel.addEventListener('mouseenter', () => trigger === 'hover' && setActive(i));
      panel.addEventListener('click', (e) => {
        if (i !== active) {
          e.preventDefault();
          setActive(i);
        }
      });
      panel.addEventListener('focus', () => setActive(i));
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          panels[(i + 1) % count].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          panels[(i - 1 + count) % count].focus();
        }
      });
      panels.push(panel);
      medias.push(media);
      bars.push(bar);
      texts.push(text);
      root.appendChild(panel);
    });
    container.appendChild(root);
    ro = new ResizeObserver(measure);
    ro.observe(root);
    firstRun = true;
    measure();
    firstRun = false;
  }

  build();
  // §5.1: la orientación se recalcula al cambiar el tamaño, con 150 ms de espera
  const onResize = debounce(() => {
    const next = innerWidth >= 720 ? 'horizontal' : 'vertical';
    if (next !== orientation) {
      orientation = next;
      build();
    }
  }, 150);
  sc.on(window, 'resize', onResize);
  sc.add(() => onResize.cancel());

  // destroy(): tl.kill() y quitar los listeners (§5.1)
  return () => {
    sc.destroy();
    if (tl) tl.kill();
    if (ro) ro.disconnect();
    if (root) root.remove();
  };
}


/* ===== 36-kit.js ===== */
/* 36-kit.js — KitSelector (§4.6): el selector de kits de la opción D, con los cambios declarados (a)–(g).
   (a) el rótulo "Te recomendamos" va FUERA de la cuadrícula y la columna usa align-content:start (sin hueco);
   (b) entre un caso y otro el panel no se vacía: crossfade (§8.1-1) y altura mínima = la del caso más alto;
   (c) botón "Agregar el kit al carrito" cuando hay 2 o más productos cartable (propuesta del planeador, aprobada);
   (f) {titulo} se inserta tal cual, entre comillas (ui.mensajeKit); (g) caso sin productos → sin columna derecha. */

let kitSelected = null; // sobrevive a los repintados del panel de administrador; el enrutador lo reinicia al cambiar de ruta

function KitSelector(container, props) {
  const sc = Scope();
  const cases = STATE.casosKit;

  const panel = h('div', { class: 'kit-panel', 'data-k': 'casosKit' });
  const ghost = h('div', { class: 'kit-ghost', 'aria-hidden': 'true', inert: '' });

  /** Contenido del panel para un caso (o el estado vacío). */
  function bodyFor(c, scope) {
    // v11 (Simon, opción 2): BIOOMY se asoma del agua. El texto va en el estilo de los títulos.
    if (!c) {
      const wait = h(
        'div',
        { class: 'kit-wait' },
        h('p', { class: 'kit-empty', 'data-k': 'productos.kit.vacio' }, RK('productos.kit.vacio')),
        h('div', { class: 'kit-wait__b', 'aria-hidden': 'true' }, imgEl(STATE.imagenes.bioomy, '')),
        h('div', { class: 'kit-wait__w', 'aria-hidden': 'true' }, h('i'))
      );
      pauseOffscreen(scope, wait);
      return h('div', { class: 'kit-body kit-body--empty' }, wait);
    }
    const products = productsOf(c.productos);
    const svc = c.servicio ? serviceById(c.servicio) : null;
    const svcNode = svc
      ? h('a', { class: 'kit-svc', href: serviceHref(svc.id) }, R(svc.nombre))
      : c.servicioTexto
        ? h('span', { class: 'kit-svc kit-svc--text' }, R(c.servicioTexto))
        : null;
    const cartables = products.filter(Cart.canBuy);
    const send = mainWaHref(kitMessage(c));
    const left = h(
      'div',
      { class: 'kit-left' },
      h('div', { class: 'kit-k' }, K('productos.kit.tuCaso') + ': ', R(c.label)),
      h('h3', { class: 'kit-title' }, R(c.titulo)),
      h('p', { class: 'kit-text' }, R(c.texto)),
      !products.length && svcNode, // 2026-11-22 (Simon): con productos, el servicio va debajo de ellos (columna derecha)
      // 2026-11-21 (Simon): dos píldoras grandes abajo a la izquierda: «Agregar kit» (la de más jerarquía) y debajo «Preguntar por WhatsApp»
      h(
        'div',
        { class: 'kit-actions' },
        cartables.length > 0 && h('button', { class: 'btn btn-navy btn-lg kit-addkit', type: 'button', onClick: () => CartUI.addKit(cartables.map((p) => p.id), c.id, c.linea) /* 2026-11-30: «linea» del caso (PTAR = industrial); sin ella, hogar */ }, RU('agregarKit')),
        send && h('a', { class: 'btn btn-wa-soft btn-lg kit-send', href: send, target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), RU('preguntarWA'))
      ),
      calcLink(CALC_BY_CASE[c.id], 'link.save')
    );
    const body = h('div', { class: 'kit-body' + (products.length ? '' : ' kit-body--solo'), 'data-case': c.id }, left);
    if (products.length) {
      const grid = h('div', { class: 'kit-rec-grid' });
      products.forEach((p) => scope.mount(grid, ProductCard, { p, mini: true, addOnly: true, sub: p.aplicaciones && p.aplicaciones[0] ? R(p.aplicaciones[0]) : null }));
      if (svcNode) svcNode.classList.add('kit-svc--under');
      body.append(h('div', { class: 'kit-right' }, h('div', { class: 'kit-rec-title' }, RK('productos.kit.recomendamos')), grid, svcNode));
    }
    return body;
  }

  // Fantasma invisible con todos los casos: su altura máxima fija la altura mínima del panel (que no salte)
  cases.forEach((c) => ghost.append(bodyFor(c, sc)));
  panel.append(ghost);
  // 2026-11-22 (Simon): ya no se reserva el alto del caso más alto (antes solo en escritorio): la tarjeta termina en la línea de los
  // enlaces de abajo y cambia un poco de alto entre casos
  const measure = () => (panel.style.minHeight = '');
  const ro = new ResizeObserver(measure);
  ro.observe(ghost);
  sc.add(() => ro.disconnect());

  let current = null;
  let outTimer = 0;
  const liveBodies = () => Array.from(panel.children).filter((e) => e.classList.contains('kit-body'));

  /** Crossfade (§8.1-1): lo anterior → opacity 0 + blur(2px) en 150 ms; lo nuevo entra desde opacity 0 + translateY(6px) en 220 ms. */
  function swap(next, animate) {
    clearTimeout(outTimer);
    liveBodies().filter((b) => b.classList.contains('kit-body--out')).forEach((b) => b.remove());
    const old = liveBodies()[0];
    if (old && animate) {
      old.classList.add('kit-body--out');
      old.setAttribute('aria-hidden', 'true');
      animateEl(old, [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(2px)' }], { duration: 150, easing: EASE_OUT, fill: 'forwards' });
      outTimer = setTimeout(() => old.remove(), 160);
    } else if (old) old.remove();
    panel.append(next);
    if (animate) animateEl(next, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: EASE_OUT });
  }

  const chips = [];
  function select(id, animate) {
    const c = id ? caseById(id) : null;
    current = c ? c.id : null;
    kitSelected = current;
    swap(bodyFor(c, sc), animate);
    chips.forEach((api) => api.select(current));
    props.onCase && props.onCase(c);
    if (c) {
      try {
        history.replaceState(null, '', WEB ? webUrl('#/productos?caso=' + encodeURIComponent(c.id)) : '#/productos?caso=' + encodeURIComponent(c.id));
      } catch (e) {
        /* file:// restringido: no pasa nada */
      }
    }
  }

  const initial = props.initial && caseById(props.initial) ? props.initial : null;
  // v8: en móvil (< 600 px) las opciones van en DOS filas sin desplazamiento; la de arriba lleva la mitad redondeada hacia arriba
  const chipHost = h('div', { class: 'kit-chips', style: { '--kit-per-row': String(Math.max(1, Math.ceil(cases.length / 2))) } });
  sc.mount(chipHost, Chips, {
    mode: 'radio',
    className: 'chips--kit',
    scrollRow: true, // v7 §4.2: una sola fila; donde no cabe, se desplaza (en móvil, v8: dos filas, ver 20-components.css)
    label: K('productos.kit.t'),
    items: cases.map((c) => ({ id: c.id, icon: kitIconEl(c), label: c.label })),
    value: initial,
    onSelect: (id) => {
      select(id, true);
      props.onPick && props.onPick(id); // v9 parte 2: solo elecciones de la persona (clic o teclado), nunca la inicial
    },
    onReady: (api) => chips.push(api),
  });
  container.append(chipHost, panel);
  current = initial;
  kitSelected = initial;
  panel.append(bodyFor(initial ? caseById(initial) : null, sc));
  props.onCase && props.onCase(initial ? caseById(initial) : null);

  return () => {
    clearTimeout(outTimer);
    props.onCase && props.onCase(null);
    sc.destroy();
  };
}

/* ---- KitWater (v11, opción 3 de Simon): fondo de «Encuentra tu kit» -----------------------------------------------
   Agua TURBIA que se mueve como agua: manchas de sedimento que giran despacio, una red de luz tenue y partículas en suspensión.
   La PRIMERA vez que la persona elige una opción se purifica: un frente de borde irregular sube desde abajo con hileras de
   células que van rompiendo el sedimento (~5 s). Ya purificada, queda agua clara con la misma luz y no se repite.
   El agua se pinta en un lienzo pequeño (~26.000 px) que el CSS estira: sale suave y cuesta poco. Solo corre en pantalla, a ~30 cuadros.
   Las partículas son CSS; las hileras van en un lienzo nítido que solo existe mientras sube el frente.
   El estado vive en `kitPurified` (memoria de la página, no localStorage): el enrutador lo reinicia al salir de la ruta y
   sobrevive a los repintados (idioma, panel). Movimiento reducido: un cuadro quieto y el cambio es un fundido de 600 ms (90-motion.css).
   sc.mount(seccion, KitWater, { pure }) → destroy, con destroy.purify() (devuelve false si ya no estaba turbia). */
let kitPurified = false;

/* Red de luz: pocas teselas que se recorren de ida y vuelta (no se repite ni salta). Se calculan una por cuadro en la primera visita y
   quedan en memoria: calcularlas todas de una bloquearía el hilo al entrar a Productos. */
const KW_TILE = 96;
const KW_FRAMES = 10;
const kwRipples = [];
function kwAddRipple() {
  const f = kwRipples.length;
  const c = document.createElement('canvas');
  c.width = c.height = KW_TILE;
  const x = c.getContext('2d');
  const im = x.createImageData(KW_TILE, KW_TILE);
  const time = 23 + f * 0.48;
  for (let j = 0; j < KW_TILE; j++) {
    for (let i = 0; i < KW_TILE; i++) {
      const px = (i / KW_TILE) * 6.28318 - 250;
      const py = (j / KW_TILE) * 6.28318 - 250;
      let ix = px;
      let iy = py;
      let cc = 1;
      for (let n = 0; n < 4; n++) {
        const t = time * (1 - 3.5 / (n + 1));
        const nx = px + Math.cos(t - ix) + Math.sin(t + iy);
        const ny = py + Math.sin(t - iy) + Math.cos(t + ix);
        ix = nx;
        iy = ny;
        cc += 1 / Math.hypot(px / (Math.sin(ix + t) / 0.005), py / (Math.cos(iy + t) / 0.005));
      }
      cc = 1.17 - Math.pow(cc / 4, 1.4);
      const o = (j * KW_TILE + i) * 4;
      im.data[o] = im.data[o + 1] = im.data[o + 2] = 255;
      im.data[o + 3] = clamp(Math.pow(Math.abs(cc), 8.5), 0, 1) * 255; // exponente alto = pocas líneas y delgadas (Simon: menos ondas)
    }
  }
  x.putImageData(im, 0, 0);
  const warm = document.createElement('canvas');
  warm.width = warm.height = KW_TILE;
  const w = warm.getContext('2d');
  w.drawImage(c, 0, 0);
  w.globalCompositeOperation = 'source-in';
  w.fillStyle = 'rgb(214,190,128)';
  w.fillRect(0, 0, KW_TILE, KW_TILE);
  kwRipples.push({ clean: c, dirty: warm });
}
/* Agua turbia «tinta / pizarra» (Simon, 2026-11-22, entre navy, petróleo y tinta): el café-oliva de antes rompía la paleta.
   dirty = degradado del agua; sprites = remolinos de sedimento. El fondo de la sección y las partículas están en 30-pages.css. */
const KW_PAL = { dirty: ['#232838', '#2b3142', '#262a3a'], sprites: ['10,12,20', '66,70,90', '48,56,76'] };
let kwSprites = null;
function kwGetSprites() {
  if (kwSprites) return kwSprites;
  const pal = KW_PAL;
  const soft = (rgb, a) => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${rgb},${a})`);
    g.addColorStop(0.55, `rgba(${rgb},${a * 0.55})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return c;
  };
  kwSprites = { dark: soft(pal.sprites[0], 0.9), mud: soft(pal.sprites[1], 0.75), olive: soft(pal.sprites[2], 0.7), erase: soft('0,0,0', 1) };
  return kwSprites;
}

function KitWater(container, props) {
  const sc = Scope();
  let seed = 3;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const motes = Array.from({ length: 28 }, () => {
    const y = rnd() * 100;
    return h('i', {
      class: 'kw__mote',
      style: {
        '--x': (rnd() * 100).toFixed(1) + '%',
        '--y': y.toFixed(1) + '%',
        '--yn': y.toFixed(1),
        '--s': (1.6 + rnd() * 3.4).toFixed(1) + 'px',
        '--d': (12 + rnd() * 16).toFixed(1) + 's',
        '--dl': (-rnd() * 20).toFixed(1) + 's',
        '--dx': ((rnd() - 0.5) * 70).toFixed(0) + 'px',
        '--dy': ((rnd() - 0.5) * 50).toFixed(0) + 'px',
        '--o': (0.3 + rnd() * 0.45).toFixed(2),
      },
    });
  });
  const lo = h('canvas', { class: 'kw__lo' });
  const hi = h('canvas', { class: 'kw__hi' });
  const moteBox = h('div', { class: 'kw__motes' }, motes);
  const el = h('div', { class: 'kw', 'aria-hidden': 'true' }, h('div', { class: 'kw__clean' }), lo, moteBox, hi);
  container.prepend(el);
  pauseOffscreen(sc, el);
  const still = isReduced();
  const L = lo.getContext('2d');
  const off = document.createElement('canvas');
  const D = off.getContext('2d');
  const S = kwGetSprites();
  const swirls = Array.from({ length: 13 }, (_, i) => ({ sp: [S.dark, S.mud, S.olive][i % 3], x: rnd(), y: rnd(), s: 0.3 + rnd() * 0.45, a: rnd() * 6.28, w: 0.08 + rnd() * 0.16, r: 0.05 + rnd() * 0.11 }));
  const strands = Array.from({ length: 15 }, (_, i) => ({ x: (i + 0.5) / 15 + (rnd() - 0.5) * 0.04, n: 5 + Math.floor(rnd() * 4), ph: rnd() * 6.28, h: 0.75 + rnd() * 0.5 }));
  let W = 0;
  let H = 0;
  let LW = 0;
  let LH = 0;
  let tile = 0;
  let gClean = null;
  let gDirty = null;
  let state = props && props.pure ? 'clear' : 'dirty';
  let prog = 0;
  let tS = 0;
  if (state === 'clear') container.classList.add('is-pure', 'is-pure-instant');

  const frontY = (xn, t) => {
    const base = 1.12 - prog * prog * (3 - 2 * prog) * 1.34;
    return base + 0.05 * Math.sin(xn * 7 + t * 1.3) + 0.025 * Math.sin(xn * 17 - t * 2.1) + 0.012 * Math.sin(xn * 31 + t * 3);
  };
  function ripples(ctx, kind, t, alpha) {
    const n = kwRipples.length;
    if (n < 2) return;
    const span = 2 * n - 2;
    const u = (t * 0.7) % span;
    const idx = u < n ? u : span - u;
    const a = Math.floor(idx);
    const b = Math.min(n - 1, a + 1);
    const m = idx - a;
    [
      [a, 1 - m],
      [b, m],
    ].forEach(([f, w]) => {
      ctx.globalAlpha = alpha * w;
      for (let y = 0; y < LH; y += tile) for (let x = 0; x < LW; x += tile) ctx.drawImage(kwRipples[f][kind], x, y, tile + 0.5, tile + 0.5);
    });
    ctx.globalAlpha = 1;
  }
  function paint(t) {
    if (!LW) return;
    L.globalAlpha = 1;
    L.fillStyle = gClean;
    L.fillRect(0, 0, LW, LH);
    ripples(L, 'clean', t, 0.5);
    if (state === 'clear') return;
    D.globalCompositeOperation = 'source-over';
    D.globalAlpha = 1;
    D.fillStyle = gDirty;
    D.fillRect(0, 0, LW, LH);
    swirls.forEach((s) => {
      const size = s.s * Math.max(LW, LH);
      const x = (s.x + Math.sin(t * s.w + s.a) * s.r) * LW;
      const y = (s.y + Math.cos(t * s.w * 0.8 + s.a) * s.r) * LH;
      D.drawImage(s.sp, x - size / 2, y - size / 2, size, size);
    });
    ripples(D, 'clean', t * 0.8 + 3, 0.1); // 2026-11-22 (Simon): menos brillo sobre el agua turbia (antes 0,26 y teñido cálido)
    if (state === 'work') {
      D.globalCompositeOperation = 'destination-out';
      D.fillStyle = '#000';
      D.beginPath();
      D.moveTo(-2, LH + 2);
      for (let x = -2; x <= LW + 2; x += 2) D.lineTo(x, frontY(x / LW, t) * LH + 5);
      D.lineTo(LW + 2, LH + 2);
      D.closePath();
      D.fill();
      for (let x = -4; x <= LW + 4; x += 5) D.drawImage(S.erase, x - 13, frontY(x / LW, t) * LH - 11, 26, 26);
      D.globalCompositeOperation = 'source-over';
    }
    L.drawImage(off, 0, 0);
  }
  /* hileras de células en el borde del frente */
  function paintStrands(t) {
    const c = hi.getContext('2d');
    c.setTransform(hi.width / W, 0, 0, hi.height / H, 0, 0);
    c.clearRect(0, 0, W, H);
    const every = W < 600 ? 2 : 1;
    strands.forEach((f, k) => {
      if (k % every) return;
      const yb = frontY(f.x, t) * H;
      for (let i = 0; i < f.n; i++) {
        const q = i / f.n;
        const x = f.x * W + Math.sin(t * 1.6 + f.ph + i * 0.7) * (3 + i * 2.2);
        const y = yb + 12 - i * 6.2 * f.h;
        c.globalAlpha = 0.95 - q * 0.55;
        c.fillStyle = '#8fe0e6';
        c.beginPath();
        c.arc(x, y, 3 - q * 1.5, 0, 6.29);
        c.fill();
        c.fillStyle = 'rgba(255,255,255,.75)';
        c.beginPath();
        c.arc(x - 0.8, y - 0.9, 0.8, 0, 6.29);
        c.fill();
      }
    });
    c.globalAlpha = 1;
  }
  function size() {
    W = el.clientWidth;
    H = el.clientHeight;
    if (!W || !H) return;
    const k = Math.sqrt(26000 / (W * H));
    LW = Math.max(60, Math.round(W * k));
    LH = Math.max(60, Math.round(H * k));
    lo.width = off.width = LW;
    lo.height = off.height = LH;
    tile = Math.max(LW, LH) * 0.62; // tesela grande: menos ondas a la vista
    gClean = L.createLinearGradient(0, 0, LW * 0.4, LH);
    gClean.addColorStop(0, '#ecf9fb');
    gClean.addColorStop(0.5, '#ccedf3');
    gClean.addColorStop(1, '#a4dde8');
    gDirty = D.createLinearGradient(0, 0, LW, LH);
    const pd = KW_PAL.dirty;
    gDirty.addColorStop(0, pd[0]);
    gDirty.addColorStop(0.5, pd[1]);
    gDirty.addColorStop(1, pd[2]);
    if (state === 'work') sizeHi();
    paint(performance.now() / 1000);
  }
  function sizeHi() {
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    hi.width = W * dpr;
    hi.height = H * dpr;
  }
  const ro = new ResizeObserver(size);
  ro.observe(el);
  sc.add(() => ro.disconnect());

  let raf = 0;
  let visible = false;
  let last = 0;
  let drawn = 0;
  function frame(now) {
    raf = 0;
    if (!visible) return;
    const t = now / 1000;
    const dt = Math.min(0.05, t - last);
    last = t;
    if (kwRipples.length < KW_FRAMES) kwAddRipple();
    if (state === 'work') {
      tS += dt;
      prog = clamp(tS / 2, 0, 1); // 2026-11-22 (Simon): 2 s (antes 5,2 s y luego 3 s)
      if (prog > 0.56) container.classList.add('is-pure'); // el texto cambia cuando el frente llega a él
      if (prog >= 1) {
        state = 'clear';
        hi.width = 0;
      }
    }
    if (t - drawn >= 1 / 31) {
      drawn = t;
      paint(t);
      if (state === 'work') paintStrands(t);
    }
    raf = requestAnimationFrame(frame);
  }
  if (!still) {
    sc.add(
      watchVisible(el, (v) => {
        visible = v;
        if (v && !raf) {
          last = performance.now() / 1000;
          raf = requestAnimationFrame(frame);
        }
      })
    );
  }
  const destroy = () => {
    cancelAnimationFrame(raf);
    visible = false;
    sc.destroy();
    el.remove();
  };
  destroy.purify = () => {
    if (state !== 'dirty') return false;
    container.classList.remove('is-pure-instant');
    if (still) {
      state = 'clear';
      container.classList.add('is-pure');
      return true;
    }
    state = 'work';
    tS = 0;
    prog = 0;
    sizeHi();
    moteBox.classList.add('is-going');
    return true;
  };
  return destroy;
}


/* ===== 37-icons.js ===== */
/* 37-icons.js — vectores de los servicios (PLAN-v7-CAMBIOS §3.1). Adición del planeador, sin aprobar.
   Nueve íconos de línea propios: viewBox 0 0 48 48, stroke currentColor de 2 px, extremos y uniones redondeados, sin relleno
   salvo detalles de un solo elemento (puntos de grasa). Todo el marcado es CONSTANTE (nunca lleva datos del usuario). */

const SVC_ICON_OPEN = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
const SVC_ICONS = {
  // dos tubos en "T" con una unión y una gota saliendo
  redes: SVC_ICON_OPEN + '<rect x="4" y="5" width="40" height="9" rx="2"/><path d="M19 14v14M29 14v14"/><rect x="16" y="28" width="16" height="4" rx="1"/><path d="M24 36s-4 5-4 7.5a4 4 0 0 0 8 0C28 41 24 36 24 36z"/></svg>',
  // corte de un tanque enterrado: línea de suelo, tanque redondeado, tapa arriba, nivel de agua ondulado
  pozos: SVC_ICON_OPEN + '<path d="M2 12h16M30 12h16"/><rect x="18" y="7" width="12" height="5" rx="1"/><path d="M21 12v4M27 12v4"/><rect x="7" y="16" width="34" height="26" rx="7"/><path d="M11 29q3.5-3 7 0t7 0 7 0 7 0"/></svg>',
  // caja con tabique interior, capa superior de puntos (grasa) y flecha de salida
  trampas: SVC_ICON_OPEN + '<rect x="4" y="12" width="36" height="28" rx="3"/><path d="M22 12v20"/><circle cx="10" cy="18" r="1.1" fill="currentColor"/><circle cx="15" cy="18" r="1.1" fill="currentColor"/><circle cx="20" cy="18" r="1.1" fill="currentColor"/><path d="M40 31h6M43 28l3 3-3 3"/></svg>',
  // dos tanques circulares vistos desde arriba unidos por un tubo, con ondas
  ptar: SVC_ICON_OPEN + '<circle cx="13" cy="24" r="9"/><circle cx="35" cy="24" r="9"/><path d="M22 22.5h4M22 25.5h4"/><path d="M8.5 24q2.25-2.5 4.5 0t4.5 0M30.5 24q2.25-2.5 4.5 0t4.5 0"/></svg>',
  // engranaje de 8 dientes con una gota en el centro
  componentes: SVC_ICON_OPEN + '<path d="M36.93 18.64L37.73 21.27L42.94 22.51L42.94 25.49L37.73 26.73L36.93 29.36L35.64 31.78L38.45 36.34L36.34 38.45L31.78 35.64L29.36 36.93L26.73 37.73L25.49 42.94L22.51 42.94L21.27 37.73L18.64 36.93L16.22 35.64L11.66 38.45L9.55 36.34L12.36 31.78L11.07 29.36L10.27 26.73L5.06 25.49L5.06 22.51L10.27 21.27L11.07 18.64L12.36 16.22L9.55 11.66L11.66 9.55L16.22 12.36L18.64 11.07L21.27 10.27L22.51 5.06L25.49 5.06L26.73 10.27L29.36 11.07L31.78 12.36L36.34 9.55L38.45 11.66L35.64 16.22Z"/><path d="M24 18s-5 5.5-5 9a5 5 0 0 0 10 0c0-3.500-5-9-5-9z"/></svg>',
  // grifo con una gota
  potable: SVC_ICON_OPEN + '<rect x="4" y="12" width="12" height="7" rx="1.500"/><path d="M10 12V7M6 7h8M16 15.500h12a7 7 0 0 1 7 7V25"/><rect x="31" y="25" width="8" height="4" rx="1"/><path d="M35 33s-3.500 4.500-3.500 7a3.500 3.500 0 0 0 7 0C38.500 37.500 35 33 35 33z"/></svg>',
  // tubo de ensayo inclinado con nivel de líquido y dos burbujas
  caracterizacion: SVC_ICON_OPEN + '<g transform="rotate(35 24 24)"><path d="M19 5h10M21 5v28a3 3 0 0 0 6 0V5"/><path d="M21 22h6"/><circle cx="23.500" cy="27" r="1.200"/><circle cx="25.500" cy="31" r="0.900"/></g></svg>',
  // documento con esquina doblada y un visto bueno
  asesoria: SVC_ICON_OPEN + '<path d="M12 4h17l8 8v32H12z"/><path d="M29 4v8h8"/><path d="M18 29l4.500 4.500L31 24"/></svg>',
  // hidrante de red contra incendios: tapa, collar, cuerpo con dos bocas laterales y tuerca, base (2026-11-25, servicio 9)
  incendios: SVC_ICON_OPEN + '<path d="M24 4v3M17 14a7 7 0 0 1 14 0"/><rect x="15" y="14" width="18" height="4" rx="1"/><path d="M17 18v20M31 18v20"/><rect x="9" y="23" width="8" height="7" rx="1.500"/><rect x="31" y="23" width="8" height="7" rx="1.500"/><circle cx="24" cy="27" r="3"/><rect x="13" y="38" width="22" height="5" rx="1.500"/></svg>',
  // gota con una hoja (servicio nuevo, genérico)
  gota: SVC_ICON_OPEN + '<path d="M24 4s-14 15.500-14 25a14 14 0 0 0 28 0C38 19.500 24 4 24 4z"/><path d="M24 39c-5 0-8-3.500-8-8 5 0 8 3.500 8 8zM24 39l-5-5"/></svg>',
  /* v8 (2026-10-22): vectores del selector de kits en el mismo trazo; reemplazan los emojis. Adición del planeador, sin aprobar. */
  // rejilla de desagüe con tres líneas onduladas de olor subiendo
  olor: SVC_ICON_OPEN + '<rect x="7" y="35" width="34" height="8" rx="2"/><path d="M15 35v8M24 35v8M33 35v8"/><path d="M15 29q-3-3.500 0-7t0-7t0-7M24 29q-3-3.500 0-7t0-7t0-7M33 29q-3-3.500 0-7t0-7t0-7"/></svg>',
  // laguna vista de lado con ondas y juncos en la orilla
  laguna: SVC_ICON_OPEN + '<ellipse cx="22" cy="33" rx="18" ry="9"/><path d="M11 33q2.750-2.500 5.500 0t5.500 0 5.500 0 5.500 0"/><path d="M41 32V12M45 33V18M37 26v-8"/><path d="M41 12c-2 2-2 5 0 7"/></svg>',
  // brote de dos hojas saliendo de un montículo de tierra
  compost: SVC_ICON_OPEN + '<path d="M4 42h40"/><path d="M8 42q16-14 32 0"/><path d="M24 33V17"/><path d="M24 24c-6.500 0-10-4-10-10 6.500 0 10 4 10 10z"/><path d="M24 20c5.500 0 8.500-3.500 8.500-8.500-5.500 0-8.500 3.500-8.500 8.500z"/></svg>',
  // barril con aros y una gota de aceite cayendo a un charco
  hidrocarburos: SVC_ICON_OPEN + '<rect x="5" y="8" width="22" height="32" rx="4"/><path d="M5 17h22M5 31h22"/><path d="M38 18s-5.500 6.500-5.500 10a5.500 5.500 0 0 0 11 0c0-3.500-5.500-10-5.500-10z"/><path d="M31 43h14"/></svg>',
};
/** Nombres en español para el panel (el panel va solo en español, v6 §0.2-5). */
const SVC_ICON_NAMES = {
  redes: 'Redes hidrosanitarias',
  pozos: 'Pozos sépticos',
  trampas: 'Trampas de grasa',
  ptar: 'PTAR',
  componentes: 'Componentes de plantas',
  potable: 'Agua potable',
  caracterizacion: 'Caracterización de aguas',
  asesoria: 'Asesoría ambiental',
  incendios: 'Contra incendios (hidrante)',
  gota: 'Gota (genérico)',
  olor: 'Malos olores',
  laguna: 'Laguna',
  compost: 'Compostaje',
  hidrocarburos: 'Hidrocarburos',
};
const SVC_ICON_KEYS = Object.keys(SVC_ICONS);
/** "svg:<clave>" → clave conocida o null. */
const svcIconKeyOf = (v) => {
  const m = typeof v === 'string' ? v.match(/^svg:([a-z]+)$/) : null;
  return m && SVC_ICONS[m[1]] ? m[1] : null;
};

/** Ícono de un servicio: su imagen propia (`iconoImg`) reemplaza al vector; si no, el vector `icono` (por defecto la gota). */
function svcIconEl(s, cls) {
  const src = s && s.iconoImg ? imgSrc(s.iconoImg) : null;
  if (src) return h('img', { class: (cls ? cls + ' ' : '') + 'svc-ico svc-ico--img', src, alt: '', decoding: 'async' });
  return svgIcon(SVC_ICONS[svcIconKeyOf(s && s.icono) || 'gota'], (cls ? cls + ' ' : '') + 'svc-ico');
}
/** Ícono de un caso del selector de kits (v8): el vector `icono` ("svg:<clave>"); si no es válido, la gota. */
const kitIconEl = (c, cls) => svgIcon(SVC_ICONS[svcIconKeyOf(c && c.icono) || 'gota'], (cls ? cls + ' ' : '') + 'svc-ico kit-ico');


/* ===== 38-folder.js ===== */
/* 38-folder.js — Folder (PLAN-v7-CAMBIOS §1.1, §2.3).

   Porte a JavaScript sin React de ReactBits "Folder" (vendor/reactbits/Folder.jsx).
   Copyright (c) 2026 David Haz — MIT + Commons Clause. Se usa como parte de un sitio web; el porte NO se
   redistribuye por separado (ver vendor/reactbits/LICENSE.md y PLAN.md §5).

   SOLO el subconjunto flap/solid que pide el plan:
   - se portan: geometría (measureFolder, backPath), matrices (multiply, chain, move, stretch, turnX/Y/Z, toCss), resortes (integrate),
     placeFlap, fases rest / peek / open, inclinación con el puntero (tilt), "imán" del papel bajo el puntero, intro (los papeles caen
     en la carpeta cuando entra en pantalla, umbral 0,2), closeOnOutsideClick, Escape y la etiqueta (label) en la pestaña.
   - NO se portan: WebGL (createGlass, VERTEX, PAINT, SCREEN, BLUR, GLASS, rasterize, paintBack, refreshContent, el <canvas>), arrastrar y
     soltar (out, receive, onItemDrop), zoomOnClick, mode 'book' ni la fase 'receive'.

   Cambio de accesibilidad respecto al original (que anida botones dentro de un botón):
   - el escenario (.folder-stage) es un <button aria-expanded aria-controls> que cubre la carpeta;
   - cada papel es un <a href> HERMANO del botón, en la misma capa 3D. Cerrada: tabindex=-1, aria-hidden, inert y sin eventos de puntero
     (un clic sobre ella llega al botón y abre). Abierta: enfocable, en orden. Al abrir con teclado el foco pasa al primer papel y
     Escape cierra y devuelve el foco al botón.
   - movimiento reducido (isReduced()): sin intro, sin inclinación, sin imán, sin "peek"; abrir y cerrar cambian de estado al instante
     con un fundido de opacidad de 150 ms en los papeles. */

const FolderMath = (() => {
  const TAU = Math.PI * 2;
  const STEP = 1 / 240;
  // Tablas del original (modo flap)
  const FLAP_REST = [
    { x: 0.16, rise: 0, r: 3 },
    { x: -0.17, rise: 0.05, r: -3.5 },
    { x: 0, rise: 0.1, r: 0.5 },
    { x: 0.25, rise: 0.08, r: 5 },
    { x: -0.25, rise: 0.09, r: -5.5 },
    { x: 0.08, rise: 0.12, r: 1.5 },
  ];
  const SPREAD_TURN = [4, -5, 3, -6, 5, -3];
  const SPREAD_DROP = [0.03, -0.04, 0.05, -0.02, 0.04, -0.05];
  const FLAP_ANGLES = { open: -64, peek: -15, rest: 0 };

  const parseColor = (() => {
    let context = null;
    const cache = new Map();
    return (value) => {
      const key = String(value);
      if (cache.has(key)) return cache.get(key);
      let rgb = [111, 192, 200];
      context = context || document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      if (context) {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = '#6fc0c8';
        context.fillStyle = key;
        context.fillRect(0, 0, 1, 1);
        rgb = Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3));
      }
      cache.set(key, rgb);
      return rgb;
    };
  })();
  const mixRgb = (rgb, target, amount) => rgb.map((channel, i) => Math.round(channel + (target[i] - channel) * amount));
  const rgbString = (rgb) => `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

  const multiply = (a, b) => {
    const out = new Array(16);
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 4; row++) {
        out[col * 4 + row] = a[row] * b[col * 4] + a[4 + row] * b[col * 4 + 1] + a[8 + row] * b[col * 4 + 2] + a[12 + row] * b[col * 4 + 3];
      }
    }
    return out;
  };
  const chain = (...list) => list.reduce(multiply);
  const move = (x, y, z = 0) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const stretch = (x, y) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const turnX = (degrees) => {
    const r = (degrees * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  };
  const turnY = (degrees) => {
    const r = (degrees * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  };
  const turnZ = (degrees) => {
    const r = (degrees * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  };
  const toCss = (m) => `matrix3d(${m.map((v) => (Math.abs(v) < 1e-7 ? 0 : Number(v.toFixed(6)))).join(', ')})`;

  /** Geometría del modo flap (el original también mide 'book'; aquí no se porta). */
  const measureFolder = (scale, labelWidth, hasLabel, tabPosition) => {
    const w = 224 * scale;
    const h = 176 * scale;
    const tabH = 20 * scale;
    const r = 12 * scale;
    const shoulder = tabH * 0.75;
    const frontTop = tabH + h * 0.3;
    const corners = [r, r, r, r];
    const maxTab = w - corners[0] - corners[1] - shoulder * 2 - 10 * scale;
    const tabW = clamp(hasLabel ? labelWidth + 14 * scale + shoulder : w * 0.34, Math.min(w * 0.3, maxTab), maxTab);
    const tabX = tabPosition === 'left' ? corners[0] + 5 * scale + shoulder : tabPosition === 'center' ? (w - tabW) / 2 : w - corners[1] - 5 * scale - shoulder - tabW;
    const docW = w * 0.54;
    return { scale, w, h, tabH, r, shoulder, corners, tabW, tabX, frontTop, frontH: tabH + h - frontTop, docW, docH: docW * 1.22 };
  };
  const backPath = (g) => {
    const { w, h, tabX, tabW, tabH, shoulder } = g;
    const [tl, tr, br, bl] = g.corners;
    const top = tabH;
    const bottom = tabH + h;
    return [
      `M 0 ${top + tl}`,
      `Q 0 ${top} ${tl} ${top}`,
      `L ${tabX - shoulder} ${top}`,
      `C ${tabX} ${top} ${tabX} 0 ${tabX + shoulder} 0`,
      `L ${tabX + tabW - shoulder} 0`,
      `C ${tabX + tabW} 0 ${tabX + tabW} ${top} ${tabX + tabW + shoulder} ${top}`,
      `L ${w - tr} ${top}`,
      `Q ${w} ${top} ${w} ${top + tr}`,
      `L ${w} ${bottom - br}`,
      `Q ${w} ${bottom} ${w - br} ${bottom}`,
      `L ${bl} ${bottom}`,
      `Q 0 ${bottom} 0 ${bottom - bl}`,
      'Z',
    ].join(' ');
  };

  /** Posición de un papel. layout: 'spread' (abanico) | 'row' | 'stack' (franjas apiladas) | 'grid' (v8: cuadrícula de 2 columnas). */
  const placeFlap = (rank, count, phase, layout, g, pointer) => {
    const rest = FLAP_REST[rank] || FLAP_REST[FLAP_REST.length - 1];
    const floor = g.tabH + g.h - 5 * g.scale - g.docH / 2;
    const mid = (count - 1) / 2;
    if (phase === 'open') {
      const lift = g.tabH - g.h * 0.02;
      if (layout === 'grid') {
        // v8 (móvil): 2 por fila, rectos; la última fila asoma desde la carpeta y las anteriores van encima. Un papel solo en su fila
        // se centra. Escala 0,86: el par mide lo mismo que la carpeta abierta (2 × 0,54 × 0,86 ≈ 0,93 del ancho + el espacio).
        const s = 0.86;
        const gap = 8 * g.scale;
        const cw = g.docW * s;
        const ch = g.docH * s;
        const rows = Math.ceil(count / 2);
        const row = Math.floor(rank / 2);
        const alone = rank === count - 1 && count % 2 === 1;
        const col = alone ? 0.5 : rank % 2;
        // centro de la última fila: su mitad baja queda dentro de la carpeta y su borde inferior por encima de la tapa abierta (-64°);
        // así la reserva sobre la carpeta cerrada crece poco respecto a «stack»
        const bottom = g.tabH + g.h * 0.28;
        return { x: g.w / 2 + (col - 0.5) * (cw + gap), y: bottom - (rows - 1 - row) * (ch + gap), z: 0, r: 0, ry: 0, s };
      }
      if (layout === 'stack') {
        const strip = Math.min(30 * g.scale, (g.h * 0.62) / Math.max(1, count - 1));
        const fit = 1.04 - rank * 0.05;
        return { x: g.w / 2, y: g.tabH + g.h * 0.1 - rank * strip - (g.docH * (1.04 - fit)) / 2, z: -rank * 18 * g.scale, r: 0, ry: 0, s: fit };
      }
      const gap = 12 * g.scale;
      const fit = Math.min(0.94, (g.w * 2.3 - gap * (count - 1)) / (count * g.docW));
      const step = g.docW * fit + gap;
      const tidy = layout === 'row';
      return { x: g.w / 2 + (rank - mid) * step, y: lift + (tidy ? 0 : SPREAD_DROP[rank] * g.h * 0.7), z: 0, r: tidy ? 0 : SPREAD_TURN[rank] * 0.55, ry: 0, s: fit };
    }
    const part = phase === 'peek' ? 1.3 : 1;
    const x = g.w / 2 + rest.x * g.w * part;
    if (phase === 'rest') return { x, y: floor - rest.rise * g.h, z: 0, r: rest.r, ry: 0, s: 1 };
    const near = phase === 'peek' && pointer != null ? Math.max(0, 1 - Math.abs(pointer - x) / (g.w * 0.32)) : 0;
    const rise = rest.rise + 0.1;
    return { x, y: floor - rise * g.h - near * near * g.h * 0.09, z: 0, r: rest.r * 1.6, ry: 0, s: 1 };
  };

  /** Resorte amortiguado integrado en pasos de 1/240 s. → true si todavía se mueve. */
  const integrate = (item, target, omega, zeta, dt) => {
    const k = omega * omega;
    const d = 2 * zeta * omega;
    const steps = Math.max(1, Math.ceil(dt / STEP));
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      item.velocity += (k * (target - item.value) - d * item.velocity) * step;
      item.value += item.velocity * step;
    }
    return Math.abs(target - item.value) > 0.01 || Math.abs(item.velocity) > 0.01;
  };
  const snap = (item, value) => {
    item.value = value;
    item.velocity = 0;
  };

  /** Cuánto se sale el estado abierto, MEDIDO con la proyección en perspectiva de la escena (los papeles lejanos se ven más pequeños):
   *  {top: px que suben los papeles por encima de la parte alta de la carpeta, half: medio ancho desde el centro de la carpeta}.
   *  Se comprobó contra getBoundingClientRect en 375 (stack: 150 px) y en 1440 (spread: 77 px). */
  const openExtent = (count, layout, scale) => {
    const g = measureFolder(scale, 0, true, 'right');
    const depth = Math.round(Math.max(g.w, g.h) * 5);
    const ox = g.w / 2;
    const oy = g.tabH + g.h / 2;
    let top = 0;
    let half = g.w / 2;
    for (let rank = 0; rank < count; rank++) {
      const sl = placeFlap(rank, count, 'open', layout, g, null);
      const f = depth / (depth - (3 * scale + sl.z));
      const ang = (sl.r * Math.PI) / 180;
      const reachY = ((g.docW * Math.abs(Math.sin(ang)) + g.docH * Math.abs(Math.cos(ang))) * sl.s) / 2;
      const reachX = ((g.docW * Math.abs(Math.cos(ang)) + g.docH * Math.abs(Math.sin(ang))) * sl.s) / 2;
      top = Math.min(top, oy + (sl.y - oy) * f - reachY * f);
      half = Math.max(half, Math.abs((sl.x - ox) * f) + reachX * f);
    }
    return { top: -top, half };
  };

  return { TAU, FLAP_ANGLES, parseColor, mixRgb, rgbString, multiply, chain, move, stretch, turnX, turnY, turnZ, toCss, measureFolder, backPath, placeFlap, integrate, snap, openExtent };
})();

let folderUid = 0;

/** Folder(container, {items:[{href, content: Node, dataK}], label, color, paperColor, tabPosition, size: n | () => n, layout: 'spread'|'stack' | () => …,
 *   labelOpen, labelClose, peek, intro, tilt, bounce, speed, closeOnOutsideClick, instant}) → destroy
 *   `instant` (repintado por edición del panel): sin intro. */
function Folder(container, props) {
  const FM = FolderMath;
  const sc = Scope();
  const o = Object.assign({ items: [], label: '', color: '#6FC0C8', paperColor: '#ffffff', tabPosition: 'right', size: 1.25, layout: 'spread', peek: true, intro: true, tilt: 0.5, bounce: 0.4, speed: 1, closeOnOutsideClick: true, labelOpen: '', labelClose: '', instant: false }, props);
  const items = o.items.slice(0, 6);
  const count = items.length;
  const reduce = isReduced();
  const uid = 'folder-' + ++folderUid;
  const tilt = clamp(o.tilt, 0, 1.5);
  const bounce = clamp(o.bounce, 0, 1);
  const speed = clamp(o.speed, 0.2, 3);

  /* ---- DOM ---- */
  const papersEl = h('div', { class: 'folder-papers', id: uid + '-papers', role: 'group', 'aria-label': o.label });
  const itemEls = items.map((it, i) => {
    const el = h(
      it.href ? 'a' : 'div',
      { class: 'folder-layer folder-item', href: it.href || null, 'data-folder-item': String(i), 'data-k': it.dataK || null, tabindex: '-1', 'aria-hidden': 'true', inert: true },
      it.content
    );
    papersEl.appendChild(el);
    return el;
  });
  const ground = h('span', { class: 'folder-layer folder-ground', 'aria-hidden': 'true' });
  const back = h('div', { class: 'folder-layer folder-back', 'aria-hidden': 'true' });
  const backFill = h('div', { class: 'folder-back-fill' });
  const rimPath = document.createElementNS(SVG_NS, 'path');
  rimPath.setAttribute('class', 'folder-focus');
  const rim = document.createElementNS(SVG_NS, 'svg');
  rim.setAttribute('class', 'folder-back-rim');
  rim.appendChild(rimPath);
  const tabText = o.label ? h('span', { class: 'folder-tab-text' }, o.label) : null;
  back.append(backFill, rim, tabText);
  const front = h('div', { class: 'folder-layer folder-front', 'data-face': 'outer', 'aria-hidden': 'true' }, h('div', { class: 'folder-face folder-face-outer' }));
  const scene = h('div', { class: 'folder-scene' }, ground, back, papersEl, front);
  const stage = h('button', { class: 'folder-stage', type: 'button', 'aria-expanded': 'false', 'aria-controls': uid + '-papers', 'aria-label': o.labelOpen || o.label || 'Folder' });
  const measureEl = o.label ? h('span', { class: 'folder-tab-text folder-measure', 'aria-hidden': 'true' }, o.label) : null;
  const root = h('div', { class: 'folder-root', 'data-mode': 'flap', 'data-variant': 'solid', 'data-theme': 'dark' }, stage, scene, measureEl);
  const block = h('div', { class: 'folder-block' }, root);
  container.appendChild(block);

  /* ---- Geometría (se recalcula al cambiar el tamaño) ---- */
  const rgb = FM.parseColor(o.color);
  const paper = FM.parseColor(o.paperColor);
  const backTone = FM.mixRgb(rgb, [0, 0, 0], 0.16);
  root.style.setProperty('--folder-base', FM.rgbString(rgb));
  root.style.setProperty('--folder-front-top', FM.rgbString(FM.mixRgb(rgb, [255, 255, 255], 0.12)));
  root.style.setProperty('--folder-front-bottom', FM.rgbString(FM.mixRgb(rgb, [0, 0, 0], 0.06)));
  root.style.setProperty('--folder-inside-top', FM.rgbString(FM.mixRgb(rgb, [0, 0, 0], 0.08)));
  root.style.setProperty('--folder-inside-bottom', FM.rgbString(backTone));
  root.style.setProperty('--folder-paper', FM.rgbString(paper));

  let labelWidth = 0;
  let scale = 1;
  let layout = 'spread';
  let g = FM.measureFolder(1, 0, !!o.label, o.tabPosition);
  let sig = '';
  function relayout() {
    const nextScale = Math.max(0.3, Number(typeof o.size === 'function' ? o.size(block) : o.size) || 1);
    const nextLayout = typeof o.layout === 'function' ? o.layout() : o.layout;
    const next = FM.measureFolder(nextScale, labelWidth, !!o.label, o.tabPosition);
    const ext = FM.openExtent(count, nextLayout, nextScale);
    const nsig = [nextScale.toFixed(3), nextLayout, next.tabW.toFixed(1), Math.ceil(ext.top)].join('|');
    if (nsig === sig) return;
    sig = nsig;
    scale = nextScale;
    layout = nextLayout;
    g = next;
    root.setAttribute('data-layout', layout);
    const set = (k, v) => root.style.setProperty(k, v);
    set('--folder-w', g.w + 'px');
    set('--folder-h', g.h + 'px');
    set('--folder-tab-h', g.tabH + 'px');
    set('--folder-front-y', g.frontTop + 'px');
    set('--folder-front-h', g.frontH + 'px');
    set('--folder-r', g.r + 'px');
    set('--folder-front-radius', g.r + 'px');
    set('--folder-doc-w', g.docW + 'px');
    set('--folder-doc-h', g.docH + 'px');
    set('--folder-depth', Math.round(Math.max(g.w, g.h) * 5) + 'px');
    set('--folder-scale', String(scale));
    block.style.setProperty('--folder-reserve', Math.ceil(ext.top) + 16 + 'px'); // reserva lo que de verdad suben los papeles abiertos + 16 px (no más)
    rimPath.setAttribute('d', FM.backPath(g));
    backFill.style.clipPath = `path('${FM.backPath(g)}')`;
    rim.setAttribute('width', String(g.w));
    rim.setAttribute('height', String(g.tabH + g.h));
    rim.setAttribute('viewBox', `0 0 ${g.w} ${g.tabH + g.h}`);
    if (tabText) {
      tabText.style.left = g.tabX + 'px';
      tabText.style.width = g.tabW + 'px';
    }
    wake();
  }

  /* ---- Motor (resortes) ---- */
  const spring = (value) => ({ value, velocity: 0 });
  const state = {
    raf: 0,
    last: 0,
    ready: false,
    hovered: false,
    pressed: false,
    pointerX: 0,
    pointerY: 0,
    hoveredItem: -1,
    phase: 'rest',
    previous: 'rest',
    changedAt: 0,
    front: spring(0),
    rx: spring(0),
    ry: spring(0),
    lift: spring(0),
    squash: spring(1),
    items: items.map(() => ({ x: spring(0), y: spring(0), z: spring(0), r: spring(0), ry: spring(0), s: spring(1), hover: spring(0), mx: spring(0), my: spring(0), alpha: spring(1), rank: 0, localX: 0, localY: 0, fresh: true })),
    intro: { phase: 'done', start: 0 },
    appear: 1,
  };
  state.items.forEach((it, i) => (it.rank = i));
  let isOpen = false;
  let destroyed = false;

  const phaseOf = () => (isOpen ? 'open' : o.peek && state.hovered && !reduce ? 'peek' : 'rest');
  const place = (rank, phase) => {
    const pointer = state.hovered ? ((state.pointerX + 1) / 2) * g.w : null;
    return FM.placeFlap(rank, count, phase, layout, g, pointer);
  };
  const integ = (item, target, omega, zeta, dt) => {
    if (reduce) {
      FM.snap(item, target); // §1.1: reducido → el cambio de estado es instantáneo
      return false;
    }
    return FM.integrate(item, target, omega, zeta, dt);
  };

  function frame(now) {
    state.raf = 0;
    if (destroyed) return;
    const time = now / 1000;
    const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
    state.last = now;
    const zeta = reduce ? 1 : 1 - 0.72 * bounce;
    const frontOmega = FM.TAU * 2 * speed;
    const itemOmega = FM.TAU * 2.1 * speed;
    const soft = FM.TAU * 1.6 * speed;
    const phase = phaseOf();
    if (phase !== state.phase) {
      state.previous = state.phase;
      state.phase = phase;
      state.changedAt = now;
    }
    const elapsed = (now - state.changedAt) / 1000;
    let busy = false;
    const inside = count;

    const intro = state.intro;
    if (intro.phase === 'run' && isOpen) intro.phase = 'done';
    const introTime = intro.phase === 'run' ? time - intro.start : 0;
    const staged = intro.phase !== 'done';
    const closeAt = (0.16 + inside * 0.085 + 0.3) / speed;
    const holding = staged && introTime < closeAt;
    const dropAt = (rank) => (0.16 + (inside - 1 - rank) * 0.085) / speed;
    const introPose = (item, slot) => ({ ...slot, y: slot.y - (g.h * 0.8 + g.docH * 0.5), r: slot.r + (item.rank % 2 ? 9 : -7) });
    if (intro.phase === 'run') {
      busy = true;
      if (introTime > (closeAt + 1) / speed) intro.phase = 'done';
    }
    const appear = intro.phase === 'wait' ? 0 : intro.phase === 'run' ? clamp(introTime / (0.34 / speed), 0, 1) : 1;
    state.appear = 1 - (1 - appear) ** 3;

    const closing = state.previous === 'open' && phase !== 'open';
    const frontDelay = closing && !reduce ? (0.06 + 0.035 * inside) / speed : 0;
    const frontPhase = elapsed < frontDelay ? state.previous : phase;
    const frontTarget = holding ? -42 : FM.FLAP_ANGLES[frontPhase];

    if (!state.ready) {
      state.ready = true;
      FM.snap(state.front, frontTarget);
      state.items.forEach((item) => {
        const slot = place(item.rank, phase);
        const target = staged ? introPose(item, slot) : slot;
        FM.snap(item.x, target.x);
        FM.snap(item.y, target.y);
        FM.snap(item.z, target.z);
        FM.snap(item.r, target.r);
        FM.snap(item.ry, target.ry);
        FM.snap(item.s, target.s);
        FM.snap(item.alpha, staged ? 0 : 1);
        item.fresh = false;
      });
    }
    if (intro.phase === 'wait') {
      write();
      state.last = 0;
      return;
    }

    busy = integ(state.front, frontTarget, frontOmega, zeta, dt) || busy;
    const restitution = 0.2 + 0.35 * bounce;
    if (state.front.value > 0) {
      state.front.value = -state.front.value;
      state.front.velocity = -state.front.velocity * restitution;
    }
    if (elapsed < frontDelay) busy = true;

    const engaged = state.hovered && !reduce;
    busy = integ(state.rx, engaged ? -state.pointerY * 8 * tilt : 0, soft, 1, dt) || busy;
    busy = integ(state.ry, engaged ? state.pointerX * 10 * tilt : 0, soft, 1, dt) || busy;
    busy = integ(state.lift, state.hovered && phase !== 'open' && !reduce ? 1 : 0, soft, 1, dt) || busy;
    busy = integ(state.squash, state.pressed && !reduce ? 0.975 : 1, FM.TAU * 3.2, 0.6, dt) || busy;

    const opening = phase === 'open' && state.previous !== 'open';
    const hover = state.hoveredItem;
    const hovering = hover >= 0 && state.items[hover] ? state.items[hover] : null;
    const lead = hovering && phase === 'open' && !reduce ? place(hovering.rank, 'open') : null;

    state.items.forEach((item, index) => {
      let omega = itemOmega;
      let lift = 0;
      let fade = 1;
      let magnet = false;
      const delay = reduce ? 0 : opening ? (0.05 + item.rank * 0.045) / speed : (item.rank * 0.03) / speed;
      const active = elapsed >= delay ? phase : state.previous;
      let target = place(item.rank, active);
      if (elapsed < delay) busy = true;
      if (staged && introTime < dropAt(item.rank)) {
        target = introPose(item, target);
        fade = 0;
      } else if (lead && active === 'open') {
        if (hover === index) {
          target = { ...target, y: target.y - 6 * g.scale, r: target.r * 0.2, ry: 0, s: target.s * 1.05 };
          lift = 1;
          magnet = true;
        } else {
          const distance = target.x - lead.x;
          target = { ...target, x: target.x + Math.sign(distance) * 12 * g.scale * Math.max(0, 1 - Math.abs(distance) / (g.w * 1.1)) };
          lift = 0.2;
        }
      } else if (active === 'open') lift = 0.2;
      busy = integ(item.x, target.x, omega, zeta, dt) || busy;
      busy = integ(item.y, target.y, omega, zeta, dt) || busy;
      {
        // El papel no puede atravesar el fondo de la carpeta
        const tl = (item.r.value * Math.PI) / 180;
        const reach = ((g.docW * Math.abs(Math.sin(tl)) + g.docH * Math.abs(Math.cos(tl))) * item.s.value) / 2;
        const floor = g.tabH + g.h - 2 * g.scale - reach;
        if (item.y.value > floor) {
          item.y.value = floor;
          if (item.y.velocity > 0) item.y.velocity *= -0.25;
        }
      }
      busy = integ(item.z, target.z, itemOmega, zeta, dt) || busy;
      busy = integ(item.r, target.r, omega, zeta, dt) || busy;
      busy = integ(item.ry, target.ry, itemOmega, zeta, dt) || busy;
      busy = integ(item.s, target.s, itemOmega, zeta, dt) || busy;
      busy = integ(item.hover, lift, itemOmega, zeta, dt) || busy;
      busy = integ(item.alpha, fade, FM.TAU * 3 * speed, 1, dt) || busy;
      busy = integ(item.mx, magnet && !reduce ? item.localX * 7 * g.scale : 0, soft, 0.85, dt) || busy;
      busy = integ(item.my, magnet && !reduce ? item.localY * 7 * g.scale : 0, soft, 0.85, dt) || busy;
    });

    write();
    if (busy) state.raf = requestAnimationFrame(frame);
    else state.last = 0;
  }

  function write() {
    const { w, h, tabH, frontH, docW, docH, scale: sc0 } = g;
    const pivotX = w / 2;
    const pivotY = tabH + h / 2;
    const theta = state.front.value;
    const angle = (theta * Math.PI) / 180;
    const zoom = (1 + state.lift.value * 0.012) * state.squash.value * (0.94 + 0.06 * state.appear);
    root.style.opacity = state.appear < 0.999 ? state.appear.toFixed(3) : '';
    const desk = FM.chain(FM.move(pivotX, pivotY), FM.turnX(state.rx.value), FM.turnY(state.ry.value), FM.stretch(zoom, zoom), FM.move(-pivotX, -pivotY));
    back.style.transform = FM.toCss(desk);
    back.style.setProperty('--folder-label', (1 - clamp((-theta - 18) / 26, 0, 1)).toFixed(3));
    const frontMatrix = FM.chain(desk, FM.move(0, tabH + h, 2 * sc0), FM.turnX(theta), FM.move(0, -frontH));
    const facing = Math.sin(angle) * 0.5 + Math.cos(angle) * 0.86;
    const light = facing / 0.86;
    front.style.transform = FM.toCss(frontMatrix);
    front.style.zIndex = '40';
    front.style.setProperty('--folder-glint', clamp((light - 1) * 0.9, 0, 0.18).toFixed(3));
    front.style.setProperty('--folder-dim', clamp((1 - light) * 0.22, 0, 0.5).toFixed(3));
    ground.style.transform = FM.toCss(FM.multiply(desk, FM.move(0, tabH + h)));
    ground.style.opacity = (0.75 + state.lift.value * 0.25).toFixed(3);
    state.items.forEach((item, index) => {
      const node = itemEls[index];
      const z = 3 * sc0 + item.z.value + item.hover.value * 26 * sc0;
      const matrix = FM.chain(desk, FM.move(item.x.value + item.mx.value, item.y.value + item.my.value, z), FM.turnY(item.ry.value), FM.turnZ(item.r.value), FM.stretch(item.s.value, item.s.value), FM.move(-docW / 2, -docH / 2));
      let layer = 10 + count - item.rank;
      if (isOpen && state.hoveredItem === index) layer = 30;
      node.style.transform = FM.toCss(matrix);
      node.style.zIndex = String(layer);
      node.style.setProperty('--folder-lift', clamp(item.hover.value, 0, 2.4).toFixed(3));
      node.style.opacity = item.alpha.value < 0.995 ? Math.max(0, item.alpha.value).toFixed(3) : '';
    });
  }
  function wake() {
    if (!state.raf && !destroyed) state.raf = requestAnimationFrame(frame);
  }

  /* ---- Abrir / cerrar ---- */
  function setOpen(v, viaKeyboard) {
    if (v === isOpen) return;
    isOpen = v;
    root.toggleAttribute('data-open', v);
    stage.setAttribute('aria-expanded', String(v));
    stage.setAttribute('aria-label', (v ? o.labelClose : o.labelOpen) || o.label || 'Folder');
    itemEls.forEach((el, i) => {
      el.toggleAttribute('inert', !v);
      if (v) el.removeAttribute('aria-hidden');
      else el.setAttribute('aria-hidden', 'true');
      el.tabIndex = v && items[i].href ? 0 : -1;
      if (reduce) animateEl(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'linear' }); // reducido: fundido de 150 ms
    });
    if (v && viaKeyboard) {
      const first = itemEls.find((el, i) => items[i].href);
      if (first) first.focus({ preventScroll: true });
    }
    wake();
  }
  sc.on(stage, 'click', (e) => setOpen(!isOpen, e.detail === 0));

  /* ---- Puntero (solo ratón o lápiz: en táctil no hay inclinación ni imán) ---- */
  const onMove = (event) => {
    if (event.pointerType === 'touch') return;
    const box = root.getBoundingClientRect();
    state.pointerX = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1.5, 1.5);
    state.pointerY = clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1.5, 1.5);
    const target = event.target.closest ? event.target.closest('[data-folder-item]') : null;
    const index = target && root.contains(target) ? Number(target.getAttribute('data-folder-item')) : -1;
    state.hoveredItem = index;
    if (target && index >= 0) {
      const rect = target.getBoundingClientRect();
      const item = state.items[index];
      if (item) {
        item.localX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
        item.localY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      }
    }
    state.hovered = true;
    wake();
  };
  const onLeave = (event) => {
    if (event.pointerType === 'touch') return;
    state.hovered = false;
    state.pressed = false;
    state.hoveredItem = -1;
    wake();
  };
  const onDown = (event) => {
    if (event.button > 0) return;
    state.pressed = true;
    wake();
  };
  const onUp = () => {
    state.pressed = false;
    wake();
  };
  const onDocDown = (event) => {
    if (root.contains(event.target)) return;
    if (isOpen && o.closeOnOutsideClick) setOpen(false);
  };
  const onKey = (event) => {
    if (event.key !== 'Escape' || !isOpen || !o.closeOnOutsideClick) return;
    const hadFocus = root.contains(document.activeElement);
    setOpen(false);
    if (hadFocus) stage.focus({ preventScroll: true });
  };
  sc.on(root, 'pointermove', onMove);
  sc.on(root, 'pointerleave', onLeave);
  sc.on(root, 'pointerdown', onDown);
  sc.on(window, 'pointerup', onUp);
  sc.on(window, 'pointercancel', onUp);
  sc.on(document, 'pointerdown', onDocDown);
  sc.on(document, 'keydown', onKey);

  /* ---- Intro: los papeles caen en la carpeta cuando entra en pantalla (umbral 0,2) ---- */
  const measureLabel = () => {
    if (!measureEl) return;
    const w0 = measureEl.offsetWidth;
    if (w0 && Math.abs(w0 - labelWidth) > 0.5) {
      labelWidth = w0;
      relayout();
    }
  };
  if (o.intro && !reduce && !o.instant) {
    state.intro.phase = 'wait';
    root.style.opacity = '0';
    root.setAttribute('data-pending', '');
    const begin = () => {
      if (state.intro.phase !== 'wait') return;
      state.intro.phase = 'run';
      state.intro.start = performance.now() / 1000;
      root.removeAttribute('data-pending');
      wake();
    };
    // Vigilante: si la carpeta lleva más de 0,8 s en pantalla sin empezar, empieza; si a los 3,2 s la intro no terminó (rAF frenado), se
    // da por terminada y la carpeta queda visible. Una carpeta a la vista NUNCA puede quedarse invisible.
    let seenAt = -1;
    const guard = setInterval(() => {
      if (destroyed || state.intro.phase === 'done') return clearInterval(guard);
      const r = root.getBoundingClientRect();
      const inView = r.height > 0 && r.bottom > 0 && r.top < innerHeight;
      if (!inView) return void (seenAt = -1);
      if (seenAt < 0) seenAt = performance.now();
      const seen = performance.now() - seenAt;
      if (state.intro.phase === 'wait' && seen > 800) begin();
      if (seen > 3200) {
        state.intro.phase = 'done';
        state.appear = 1;
        root.style.opacity = '';
        root.removeAttribute('data-pending');
        wake();
      }
    }, 400);
    sc.add(() => clearInterval(guard));
    if (typeof IntersectionObserver === 'undefined') begin();
    else {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          begin();
        },
        { threshold: 0.2 }
      );
      io.observe(root);
      sc.add(() => io.disconnect());
    }
  }

  measureLabel();
  relayout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => !destroyed && (measureLabel(), relayout()));
  const ro = new ResizeObserver(() => {
    measureLabel();
    relayout();
  });
  ro.observe(container);
  sc.add(() => ro.disconnect());
  const onResize = debounce(() => relayout(), 120);
  sc.on(window, 'resize', onResize);
  sc.add(() => onResize.cancel());
  wake();

  return () => {
    destroyed = true;
    cancelAnimationFrame(state.raf);
    sc.destroy();
    block.remove();
  };
}


/* ===== 39-bounce-tilt.js ===== */
/* 39-bounce-tilt.js — Tilted Card con reverso (§1.3, §4.1). Las Bounce Cards salieron en v11 (Servicios es ServiceMap, 48-svc-map.js).

   Porte a JavaScript sin React de ReactBits "TiltedCard" (vendor/reactbits/TiltedCard.jsx).
   Copyright (c) 2026 David Haz — MIT + Commons Clause. Se usan como parte de un sitio web; el porte NO se redistribuye por
   separado (ver vendor/reactbits/LICENSE.md y PLAN.md §5). Se conserva la física original (resortes y constantes).

   Cambios declarados respecto al original:
   - TiltedCard: la <figure> NO es un botón (el original la vuelve botón y anidaría los botones de compra). Cada cara tiene su propio
     botón de giro («Ver información» / «Volver», con aria-pressed); la cara oculta lleva aria-hidden e inert; al girar, el foco pasa al
     botón de la otra cara. Un clic en cualquier parte de la tarjeta que no sea un control también la gira. Sin giroscopio, sin tooltip,
     sin flotación. Táctil: sin inclinación (tocar gira). Reducido: el giro es un fundido de 150 ms y no hay inclinación. */

/* ========================= TiltedCard ========================= */
const TC_FLIP_THRESHOLD = 6;
const tcSmoother = (t) => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const tcStep = (state, key, target, omega, zeta, dt) => {
  const velocity = 'v' + key;
  const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
  const hh = dt / steps;
  for (let index = 0; index < steps; index++) {
    state[velocity] += (omega * omega * (target - state[key]) - 2 * zeta * omega * state[velocity]) * hh;
    state[key] += state[velocity] * hh;
  }
  const settled = Math.abs(target - state[key]) < 0.001 && Math.abs(state[velocity]) < 0.01;
  if (settled) {
    state[key] = target;
    state[velocity] = 0;
  }
  return !settled;
};

/** TiltedCard(container, {front: Node[], back: Node[], labels:{front, back}, onFlip, instant, amplitude, scaleOnHover, glare, shadow, perspective, parallax})
 *  → destroy.  Crea la <figure> (no es un botón), las dos caras y un botón de giro en cada una. Devuelve además `.api` mediante props.onReady({flip, isFlipped, figure}). */
function TiltedCard(container, props) {
  const sc = Scope();
  const o = Object.assign({ amplitude: 10, scaleOnHover: 1.04, glare: 0.35, shadow: 0.4, perspective: 900, parallax: 1, smoothness: 0.6, intro: true, instant: false, radius: 28 }, props);
  const reduced = isReduced();
  const coarse = matchMedia('(hover: none) and (pointer: coarse)').matches;

  /* ---- DOM ---- */
  // v8: el nombre va en su propio <span> para que en móvil (3 por fila) el botón pueda quedar solo con el ícono sin perder su nombre accesible
  const mkFlip = (label, cls, base) => h('button', { class: (base || 'btn btn-soft btn-sm') + ' tcard__flip ' + cls, type: 'button', 'aria-pressed': 'false' }, h('span', { 'aria-hidden': 'true', class: 'tcard__flip-i' }, '↻'), h('span', { class: 'tcard__flip-l' }, label));
  const frontBtn = mkFlip(o.labels.front, 'tcard__flip--front');
  // v11: o.backSlot = dónde va «Volver» (en la fila de acciones del reverso, con el estilo de «Ver detalle»)
  const backBtn = mkFlip(o.labels.back, 'tcard__flip--back', o.backSlot ? 'tcard__ghost' : null);
  if (o.backSlot) o.backSlot.append(backBtn);
  const fx = () => [h('span', { class: 'tilted-card__glare', 'aria-hidden': 'true' }), h('span', { class: 'tilted-card__rim', 'aria-hidden': 'true' }), h('span', { class: 'tilted-card__edge', 'aria-hidden': 'true' })];
  const frontFace = h('div', { class: 'tilted-card__face tilted-card__front' }, o.front, frontBtn, fx());
  const backFace = h('div', { class: 'tilted-card__face tilted-card__back', 'aria-hidden': 'true', inert: true }, o.back, o.backSlot ? null : backBtn, fx());
  const shadowEl = h('div', { class: 'tilted-card__shadow', 'aria-hidden': 'true' });
  const bodyEl = h('div', { class: 'tilted-card__body', style: { '--tc-radius': o.radius + 'px', '--tc-glare-rgb': '255, 255, 255' } }, frontFace, backFace);
  const figure = h('figure', { class: 'tilted-card', style: { perspective: o.perspective + 'px', '--tc-radius': o.radius + 'px' } }, shadowEl, bodyEl);
  if (reduced) figure.setAttribute('data-reduced', '');
  container.appendChild(figure);

  /* ---- Giro ---- */
  let flipped = false;
  function setFlipped(v, focusOther) {
    if (v === flipped) return;
    flipped = v;
    figure.toggleAttribute('data-flipped', v);
    frontFace.toggleAttribute('inert', v);
    frontFace.setAttribute('aria-hidden', String(v));
    backFace.toggleAttribute('inert', !v);
    backFace.setAttribute('aria-hidden', String(!v));
    frontBtn.setAttribute('aria-pressed', String(v));
    backBtn.setAttribute('aria-pressed', String(v));
    if (focusOther) (v ? backBtn : frontBtn).focus({ preventScroll: true }); // al girar, el foco pasa al botón de la otra cara
    if (o.onFlip) o.onFlip(v);
    wake();
  }
  sc.on(frontBtn, 'click', () => (o.onOpen ? o.onOpen(frontBtn) : setFlipped(true, true)));
  sc.on(backBtn, 'click', () => setFlipped(false, true));
  // Conveniencia del original: un clic con el puntero en cualquier parte de la tarjeta que no sea un control también la gira
  const press = { active: false, x: 0, y: 0, moved: false };
  sc.on(figure, 'click', (e) => {
    if (e.target.closest && e.target.closest('a, button, input, select, textarea, label, .tcard__slot')) return;
    if (press.moved) return; // arrastre, no clic
    if (o.onOpen) return o.onOpen(frontBtn);
    setFlipped(!flipped, false);
  });
  if (o.onReady) o.onReady({ flip: (v) => setFlipped(v, false), isFlipped: () => flipped, figure });

  if (reduced) {
    // §1.3: el giro es un fundido de 150 ms entre caras (CSS) y no hay inclinación ni resortes
    return () => {
      sc.destroy();
      figure.remove();
    };
  }

  /* ---- Física del original (resortes) ---- */
  const state = { rx: 0, vrx: 0, ry: 0, vry: 0, lift: 0, vlift: 0, ty: 0, vty: 0, flip: 0, vflip: 0, press: 0, vpress: 0 };
  const pointer = { nx: 0, ny: 0, inside: false, mouse: false };
  let opacity = 1;
  let entered = true;
  let introAt = -1;
  let entryStart = -1;
  let focused = false;
  let raf = 0;
  let last = 0;
  let visible = true;
  let alive = true;
  if (o.intro && !o.instant) {
    entered = false;
    opacity = 0;
    state.rx = 16;
    state.ty = 22;
    bodyEl.style.opacity = '0';
    bodyEl.setAttribute('data-pending', '');
  }

  function frame(now) {
    raf = 0;
    if (!alive) return;
    const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
    last = Math.max(last, now);
    let busy = false;
    const amplitude = coarse ? 0 : o.amplitude; // táctil: sin inclinación
    const hovering = pointer.inside && pointer.mouse;
    const inputX = hovering ? pointer.nx : 0;
    const inputY = hovering ? pointer.ny : 0;
    const omega = 20 * Math.pow(0.2, o.smoothness);
    const zeta = 1 - 0.3 * o.smoothness;
    const lifted = hovering || focused ? 1 : 0;
    if (!entered && introAt >= 0 && now >= introAt) {
      entered = true;
      entryStart = Math.max(now, introAt);
    }
    const settle = entered || !o.intro;
    busy = tcStep(state, 'rx', settle ? -inputY * amplitude : state.rx, omega, zeta, dt) || busy;
    busy = tcStep(state, 'ry', settle ? inputX * amplitude : state.ry, omega, zeta, dt) || busy;
    busy = tcStep(state, 'ty', settle ? 0 : state.ty, omega * 0.8, 0.9, dt) || busy;
    busy = tcStep(state, 'lift', lifted, omega, Math.max(zeta, 0.85), dt) || busy;
    busy = tcStep(state, 'flip', flipped ? 180 : 0, 9.5, 0.72, dt) || busy;
    busy = tcStep(state, 'press', press.active && !press.moved ? 1 : 0, 26, 0.8, dt) || busy;
    if (settle && opacity < 1) {
      // La opacidad sigue el RELOJ (no la suma de dt): aunque los cuadros lleguen espaciados, a los 450 ms la tarjeta es visible
      opacity = entryStart >= 0 ? clamp((now - entryStart) / 450, 0, 1) : Math.min(1, opacity + dt / 0.45);
      busy = true;
      if (opacity >= 1) bodyEl.removeAttribute('data-pending');
    }
    const active = lifted > 0 || state.lift > 0.01;
    if (active !== figure.hasAttribute('data-active')) figure.toggleAttribute('data-active', active);
    const scale = 1 + (o.scaleOnHover - 1) * state.lift - 0.02 * state.press;
    const rx = state.rx;
    const ry = state.ry;
    const radiansX = (rx * Math.PI) / 180;
    const radiansY = (ry * Math.PI) / 180;
    bodyEl.style.transform = `translate3d(0, ${state.ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(3)}deg) rotateY(${(ry + state.flip).toFixed(3)}deg) scale(${scale.toFixed(4)})`;
    bodyEl.style.opacity = opacity < 1 ? tcSmoother(opacity).toFixed(3) : '';
    bodyEl.style.setProperty('--tc-px', (Math.sin(radiansY) * o.parallax).toFixed(4));
    bodyEl.style.setProperty('--tc-py', (-Math.sin(radiansX) * o.parallax).toFixed(4));
    const reach = Math.max(o.amplitude, 1);
    bodyEl.style.setProperty('--tc-gx', `${(50 + (ry / reach) * 46).toFixed(2)}%`);
    bodyEl.style.setProperty('--tc-gy', `${(50 - (rx / reach) * 46).toFixed(2)}%`);
    const energy = Math.min(1, Math.hypot(rx, ry) / reach);
    bodyEl.style.setProperty('--tc-glare', (o.glare * Math.max(state.lift, energy) * (opacity < 1 ? tcSmoother(opacity) : 1)).toFixed(3));
    const strength = o.shadow * (opacity < 1 ? tcSmoother(opacity) : 1);
    const turn = Math.abs(Math.cos((state.flip * Math.PI) / 180));
    const spread = scale * (0.86 + 0.04 * state.lift);
    shadowEl.style.transform = `translate3d(${(-Math.sin(radiansY) * 22).toFixed(2)}px, ${(12 + 16 * state.lift + Math.sin(radiansX) * 18 - state.ty * 0.6).toFixed(2)}px, 0) scale(${(spread * (0.2 + 0.8 * turn)).toFixed(4)}, ${spread.toFixed(4)})`;
    shadowEl.style.opacity = (strength * (0.6 + 0.4 * state.lift)).toFixed(3);
    if ((busy || (!settle && o.intro)) && visible) raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (reduced) return; // en reducido no hay bucle (y las variables de abajo aún no existen: TDZ)
    if (raf || !visible || !alive) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  const locate = (event) => {
    const rect = figure.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, width: Math.max(1, rect.width), height: Math.max(1, rect.height) };
  };
  const track = (event) => {
    const spot = locate(event);
    pointer.nx = clamp((spot.x - spot.width / 2) / (spot.width / 2), -1, 1);
    pointer.ny = clamp((spot.y - spot.height / 2) / (spot.height / 2), -1, 1);
  };
  const isMouse = (e) => e.pointerType === 'mouse' || e.pointerType === 'pen';
  sc.on(figure, 'pointerenter', (e) => {
    pointer.inside = true;
    pointer.mouse = isMouse(e);
    track(e);
    wake();
  });
  sc.on(figure, 'pointermove', (e) => {
    pointer.mouse = isMouse(e);
    if (!pointer.inside && pointer.mouse) pointer.inside = true;
    track(e);
    if (press.active && Math.hypot(e.clientX - press.x, e.clientY - press.y) > TC_FLIP_THRESHOLD) press.moved = true;
    wake();
  });
  sc.on(figure, 'pointerleave', () => {
    pointer.inside = false;
    wake();
  });
  sc.on(figure, 'pointerdown', (e) => {
    press.active = true;
    press.moved = false;
    press.x = e.clientX;
    press.y = e.clientY;
    pointer.mouse = isMouse(e);
    wake();
  });
  const onUp = (e) => {
    if (!press.active) return;
    press.active = false;
    if (!isMouse(e)) pointer.inside = false;
    wake();
  };
  sc.on(window, 'pointerup', onUp, { passive: true });
  sc.on(window, 'pointercancel', () => {
    press.active = false;
    press.moved = true;
    pointer.inside = false;
    wake();
  }, { passive: true });
  // Foco con teclado: la tarjeta se "levanta" como con el hover
  sc.on(figure, 'focusin', (e) => {
    focused = !!(e.target.matches && e.target.matches(':focus-visible'));
    wake();
  });
  sc.on(figure, 'focusout', () => {
    focused = false;
    wake();
  });
  /** Termina la intro de golpe: la tarjeta queda visible y asentada, sin depender de requestAnimationFrame. */
  function finishIntro() {
    if (entered && opacity >= 1) return;
    entered = true;
    opacity = 1;
    state.rx = state.vrx = state.ty = state.vty = 0;
    bodyEl.removeAttribute('data-pending');
    bodyEl.style.opacity = '';
    bodyEl.style.transform = '';
    wake();
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting; // la notificación más reciente manda
      if (visible && !entered && introAt < 0) introAt = performance.now();
      wake();
    });
    io.observe(figure);
    sc.add(() => io.disconnect());
  } else if (!entered) introAt = performance.now();
  // Vigilante: si la tarjeta lleva más de 1,6 s en pantalla y la intro no terminó (rAF frenado, pestaña en segundo plano, notificaciones
  // perdidas…), se fuerza el estado final. Una tarjeta visible NUNCA puede quedarse invisible.
  if (!entered) {
    let seenAt = -1;
    const guard = setInterval(() => {
      if (!alive || (entered && opacity >= 1)) return clearInterval(guard);
      const r = figure.getBoundingClientRect();
      const inView = r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
      if (!inView) return void (seenAt = -1);
      if (seenAt < 0) seenAt = performance.now();
      if (performance.now() - seenAt > 1600) finishIntro();
    }, 400);
    sc.add(() => clearInterval(guard));
  }
  wake();
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    sc.destroy();
    figure.remove();
  };
}

/* ========================= Tarjeta de producto del catálogo (P3) ========================= */
/** v11: píldora con líquido dentro de un envoltorio que le da 44 px de toque en celulares (.liquid recorta todo lo que se salga de ella). */
function tcardSlot(pill) {
  if (!pill) return null;
  const slot = h('div', { class: 'tcard__slot' }, pill);
  slot.addEventListener('click', (e) => e.target === slot && pill.click());
  return slot;
}
/** ProductTiltCard(container, {p}) — Tilted Card con foto, nombre, precio y «Agregar»/«Cotizar» al frente (al tocar la tarjeta gira); categoría, descripción,
 *  presentación, «Ver detalle», «Agregar»/«Cotizar», «Preguntar» y «Volver» al reverso. Se conservan article.pcard, data-id, data-k, [data-act="add"], .pcard__price y .pcard__name. */
function ProductTiltCard(container, props) {
  const sc = Scope();
  const p = props.p;
  const name = productName(p);
  const quote = mainWaHref(quoteMessage(p));
  const priced = typeof p.precio === 'number';
  const art = h('article', { class: 'pcard pcard--tilt', 'data-id': p.id, 'data-k': 'productos.' + p.id });
  const buy = Cart.canBuy(p);
  const front = [
    h('div', { class: 'pcard__img tcard__plx' }, prodImg(p.img, name), h('span', { class: 'pcard__chip' }, R(p.tag))),
    h(
      'div',
      { class: 'pcard__body pcard__body--front' },
      h('h3', { class: 'pcard__name' }, R(cardName(p))),
      h('div', { class: 'pcard__pres' }, R(p.presentacion)),
      h(
        'div',
        { class: 'pcard__foot' },
        h('div', { class: 'pcard__price' + (priced ? '' : ' pcard__price--tbd') }, priced ? fmtMoney(p.precio) : RU('precioPorDefinir')),
        // v11: píldora delgada y llena, con el líquido de la casa, en todos los tamaños (reemplaza a «Ver información»)
        tcardSlot(
          buy
            ? h('button', { class: 'btn btn-teal liquid tcard__buy', type: 'button', 'data-act': 'add-front', 'aria-label': U('agregar') + ': ' + name, onClick: () => CartUI.addProduct(p.id, 1, catalogFilter) }, svgIcon(CART_GLYPH, 'tcard__ico'), h('span', { class: 'tcard__lbl' }, RU('agregar')))
            : waLinkEl(quote, 'btn btn-teal liquid tcard__buy tcard__buy--wa', [svgIcon(WA_GLYPH, 'tcard__ico'), h('span', { class: 'tcard__lbl' }, RU('cotizar'))])
        )
      )
    ),
  ];
  // 2026-11-21 (Simon): la tarjeta ya no gira; «Ver información» o un clic en la tarjeta abren la ventana de detalle (ProductModal)
  sc.mount(art, TiltedCard, { front, back: [], labels: { front: U('verInfo'), back: U('volverFrente') }, instant: props.instant, onOpen: (from) => ProductModal.open(p, from) });
  container.appendChild(art);
  return () => {
    sc.destroy();
    art.remove();
  };
}

/** KitTiltCard(container, {kit}) — tarjeta de un kit del catálogo (2026-11-25): las fotos de sus productos juntas, el nombre del kit,
 *  qué productos trae, el precio sumado y «Agregar kit» (o «Cotizar» si alguno no se puede comprar). No abre ventana de detalle. */
function KitTiltCard(container, props) {
  const sc = Scope();
  const kit = props.kit;
  const ps = kit.ids.map(visibleProductById).filter(Boolean);
  const art = h('article', { class: 'pcard pcard--tilt pcard--kitcat', 'data-id': kit.id, 'data-k': 'textos.' + kit.key });
  if (ps.length < 2) return () => art.remove(); // si el panel oculta uno de los productos, el kit no se muestra
  const name = plainText(kv('textos', kit.key));
  // 2026-11-25 (Simon): el precio de los kits está pendiente (no es la suma de sus productos). Mientras tanto se cotizan por WhatsApp:
  // si se pudieran agregar, el carrito mostraría la suma como precio. Para venderlos: KIT_PRICE_PENDING = false.
  const KIT_PRICE_PENDING = true;
  const priced = !KIT_PRICE_PENDING && ps.every((p) => typeof p.precio === 'number');
  const total = priced ? ps.reduce((a, p) => a + p.precio, 0) : null;
  const buyable = !KIT_PRICE_PENDING && ps.every((p) => Cart.canBuy(p));
  const quote = mainWaHref(plainText(kv('ui', 'mensajeKitCatalogo'), { titulo: name }));
  const list = ps.map(cardName).join(' + ');
  const front = [
    h('div', { class: 'pcard__img pcard__img--kit tcard__plx' }, ps.map((p) => h('div', { class: 'pcard__kitimg' }, prodImg(p.img, productName(p)))), h('span', { class: 'pcard__chip' }, RU('kitChip'))),
    h(
      'div',
      { class: 'pcard__body pcard__body--front' },
      h('h3', { class: 'pcard__name' }, RK(kit.key)),
      h('div', { class: 'pcard__kitlist' }, list),
      h('div', { class: 'pcard__pres' }, list),
      h(
        'div',
        { class: 'pcard__foot' },
        h('div', { class: 'pcard__price' + (priced ? '' : ' pcard__price--tbd') }, priced ? fmtMoney(total) : RU('precioPorDefinir')),
        tcardSlot(
          buyable
            ? h('button', { class: 'btn btn-teal liquid tcard__buy', type: 'button', 'data-act': 'add-kit', 'aria-label': U('agregarKit') + ': ' + name, onClick: () => CartUI.addKit(ps.map((p) => p.id), kit.id, 'hogar') }, svgIcon(CART_GLYPH, 'tcard__ico'), h('span', { class: 'tcard__lbl' }, RU('agregarKit')))
            : waLinkEl(quote, 'btn btn-teal liquid tcard__buy tcard__buy--wa', [svgIcon(WA_GLYPH, 'tcard__ico'), h('span', { class: 'tcard__lbl' }, RU('cotizar'))])
        )
      )
    ),
  ];
  sc.mount(art, TiltedCard, { front, back: [], labels: { front: U('verInfo'), back: U('volverFrente') }, instant: props.instant, onOpen: () => {} });
  container.appendChild(art);
  return () => {
    sc.destroy();
    art.remove();
  };
}

/* ========================= Ventana de detalle del producto (2026-11-21; contenido 2026-11-22) =========================
   Muestra productDetail(p) — la misma ficha de #/productos/:id — dentro del .modal del checkout (fondo, entrada, foco, Esc).
   En celular es una hoja desde abajo con el precio y la compra pegados abajo. */
const ProductModal = (() => {
  let root = null;
  let box = null;
  let release = null;
  let back = null;
  let timer = 0;
  function close() {
    if (!root || root.hidden) return;
    root.classList.remove('is-open');
    if (release) release();
    release = null;
    clearTimeout(timer);
    timer = setTimeout(() => (root.hidden = true), 160);
    if (back && back.isConnected) back.focus({ preventScroll: true });
  }
  function open(p, from) {
    if (!root) {
      root = h('div', { class: 'modal pmodal', hidden: '' });
      box = h('div', { class: 'modal__box pmodal__box', role: 'dialog', 'aria-modal': 'true' });
      root.append(h('div', { class: 'modal__backdrop', onClick: close }), box);
      $('#overlays').appendChild(root);
    }
    back = from || document.activeElement;
    box.setAttribute('aria-label', plainText(productName(p)));
    // 2026-11-22 (Simon): la ventana muestra la ficha completa del producto, la misma de su página
    box.replaceChildren(h('button', { class: 'pmodal__x', type: 'button', 'aria-label': U('cerrar'), onClick: close }, '✕'), productDetail(p, { heading: 'h2', tipo: catalogFilter, onAdded: close }));
    box.scrollTop = 0;
    clearTimeout(timer);
    root.hidden = false;
    void root.offsetWidth;
    root.classList.add('is-open');
    release = trapFocus(box, { onEscape: close });
    $('.pmodal__x', box).focus({ preventScroll: true });
  }
  Bus.on('route', close);
  return { open, close };
})();


/* ===== 40-chrome.js ===== */
/* 40-chrome.js — encabezado (§2.4, §4.1), selector de idioma (§4.2), menú móvil, pie (§2.5), elementos flotantes (§2.6, §4.18). */

// 2026-11-25 (Simon): «Calculadora» sale del menú (escritorio y móvil) hasta que la incorpore; sus rutas siguen funcionando.
// Para volver a mostrarla: quitar `oculto: true` de su entrada.
const NAV_ALL = [
  { key: 'nav.inicio', href: '#/', match: (p) => p === '/' },
  { key: 'nav.servicios', href: '#/servicios', match: (p) => p === '/servicios' || p.startsWith('/servicios/') },
  { key: 'nav.productos', href: '#/productos', match: (p) => p === '/productos' || p.startsWith('/productos/') },
  { key: 'nav.familia', href: '#/historias', match: (p) => p === '/historias' }, // v9 parte 2: «Historias BIOOMA» (antes #/familia); 4.º desde 2026-11-30 (Simon)
  { key: 'nav.nosotros', href: '#/nosotros', match: (p) => p === '/nosotros' },
  // 2026-11-21: «Calculadora» abre un desplegable; cada opción entra a la calculadora con ese modo ya elegido (rutas de 53-calculadoras.js)
  {
    key: 'nav.calculadora',
    oculto: true,
    href: null,
    match: (p) => p.startsWith('/calculadora'),
    sub: [
      { key: 'nav.calc.i', href: '#/calculadora/industria' },
      { key: 'nav.calc.h', href: '#/calculadora/hogar' },
    ],
  },
];
const NAV_ITEMS = NAV_ALL.filter((n) => !n.oculto);
/** Enlaces del menú móvil: los del desplegable van sueltos, debajo de su rótulo. */
const navLinkMatch = (href) => (p) => p === href.slice(1);

/** El idioma se guarda en biomaop_idioma. Pulsar el idioma activo también repinta (el control nunca queda "muerto"). */
function changeLang(l) {
  setLang(l);
  Store.set(KEYS.lang, LANG);
  if (WEB) {
    history.replaceState(null, '', webUrl('#' + routePath + (routeQuery.toString() ? '?' + routeQuery : '')));
    webHead();
  }
  Bus.emit('lang');
}

/* ---- LangToggle (§4.2): botón segmentado ES / EN ---------------------------------------------------- */
function LangToggle(container, props) {
  const wrap = h(
    'div',
    { class: 'lang' + (props && props.className ? ' ' + props.className : ''), role: 'group', 'aria-label': U('idioma') },
    ['es', 'en'].map((l) => h('button', { class: 'lang__btn', type: 'button', 'data-lang': l, 'aria-pressed': String(LANG === l), onClick: () => changeLang(l) }, l.toUpperCase()))
  );
  container.appendChild(wrap);
  return () => {};
}

/* ---- Menú móvil: hoja desde arriba, atrapa el foco, se cierra con Esc o tocando fuera -------------------- */
function MobileMenu(btn) {
  const sc = Scope();
  const root = h('div', { class: 'menu', hidden: '' });
  const sheet = h('div', { class: 'menu__sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': U('menu') });
  let release = null;
  let open = false;
  let timer = 0;
  const close = () => {
    if (!open) return;
    open = false;
    root.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    if (release) release();
    release = null;
    clearTimeout(timer);
    timer = setTimeout(() => (root.hidden = true), isReduced() ? 150 : 250);
  };
  const show = () => {
    if (open) return;
    open = true;
    clearTimeout(timer);
    root.hidden = false;
    void root.offsetWidth;
    root.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    release = trapFocus(sheet, { onEscape: close });
    const first = $('a, button', sheet);
    first && first.focus({ preventScroll: true });
  };
  const entries = [];
  const link = (href, label, match, cls) => {
    const a = h('a', { class: 'menu__link' + (cls || ''), href, 'data-nav': href, 'aria-current': match(routePath) ? 'page' : null, onClick: close }, label);
    entries.push({ a, match });
    return a;
  };
  const nav = h(
    'nav',
    { class: 'menu__nav', 'aria-label': U('menu') },
    NAV_ITEMS.map((n) =>
      n.sub
        ? h('div', { class: 'menu__group', role: 'group', 'aria-label': K(n.key) }, h('span', { class: 'menu__label' }, R(K(n.key))), n.sub.map((s) => link(s.href, R(K(s.key)), navLinkMatch(s.href), ' menu__link--sub')))
        : link(n.href, R(K(n.key)), n.match)
    )
  );
  const top = h('div', { class: 'menu__top' });
  sc.mount(top, LangToggle, { className: 'lang--menu' });
  top.append(h('button', { class: 'menu__close', type: 'button', 'aria-label': U('cerrar'), onClick: close }, '✕'));
  sheet.append(top, nav);
  root.append(h('div', { class: 'menu__backdrop', onClick: close }), sheet);
  $('#overlays').appendChild(root);
  btn.addEventListener('click', () => (open ? close() : show()));
  // v9: el menú se cierra si su botón deja de verse (≥ 1024 px manda la Pill Nav; antes el corte era 900 px)
  sc.on(window, 'resize', () => getComputedStyle(btn).display === 'none' && close());
  sc.bus('route', () => {
    entries.forEach(({ a, match }) => (match(routePath) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    close();
  });
  return () => {
    sc.destroy();
    if (release) release();
    root.remove();
  };
}

/* ---- Header (§2.4) ------------------------------------------------------------------------------------ */
let pillNavIntroDone = false; // la intro de la Pill Nav corre una sola vez (el encabezado se vuelve a montar al editar o cambiar de idioma)
function Header(container) {
  const sc = Scope();
  const nameOp = t(STATE.empresa.nombreEmpresa);
  const nameBio = t(STATE.empresa.nombreProductos);
  const activeIdx = () => NAV_ITEMS.findIndex((n) => n.match(routePath));
  // v9 §1.1: navegación de escritorio = ReactBits Pill Nav (≥ 1024 px). Efecto «fill» al pasar el puntero; la página activa
  // queda como píldora llena. Debajo de 1024 px se oculta y manda el menú móvil de siempre.
  const navEl = h('nav', { class: 'hdr__nav', 'aria-label': nameOp });
  const pill = sc.mount(navEl, PillNav, {
    tag: 'div',
    items: NAV_ITEMS.map((n) => ({ label: () => R(K(n.key)), href: n.href, attrs: n.sub ? { 'data-nav': '#/calculadora', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': 'hdr-drop' } : { 'data-nav': n.href } })),
    onItemClick: (item, i) => NAV_ITEMS[i].sub && setDrop(drop.hidden),
    active: activeIdx(),
    itemStyle: 'plain',
    hoverEffect: 'fill',
    indicator: 'pill',
    intro: !pillNavIntroDone,
  });
  pillNavIntroDone = true;

  // Desplegable de «Calculadora» (escritorio): se abre al tocar o al pasar el puntero; se cierra con Esc, al tocar fuera o al navegar
  const subIdx = NAV_ITEMS.findIndex((n) => n.sub);
  const drop = h(
    'div',
    { class: 'hdr__drop', id: 'hdr-drop', hidden: '' },
    (subIdx < 0 ? [] : NAV_ITEMS[subIdx].sub).map((s) => h('a', { class: 'hdr__drop-a', href: s.href, 'data-nav': s.href, onClick: () => setDrop(false) }, R(K(s.key))))
  );
  navEl.append(drop);
  const trigger = () => $$('.pill-nav__item', navEl)[subIdx];
  let dropT = 0;
  function setDrop(v) {
    clearTimeout(dropT);
    const b = trigger();
    drop.hidden = !v;
    if (b) b.setAttribute('aria-expanded', String(v));
    if (v && b) {
      const r = b.getBoundingClientRect();
      drop.style.left = r.left - navEl.getBoundingClientRect().left + r.width / 2 + 'px';
    }
  }
  const later = () => (dropT = setTimeout(() => setDrop(false), 180));
  if (isFine()) {
    sc.on(navEl, 'pointerover', (e) => e.target.closest && e.target.closest('.pill-nav__slot') === (trigger() || {}).parentElement && setDrop(true));
    sc.on(navEl, 'pointerout', (e) => {
      const slot = (trigger() || {}).parentElement;
      if (!e.relatedTarget || (!drop.contains(e.relatedTarget) && !(slot && slot.contains(e.relatedTarget)))) later();
    });
    sc.on(drop, 'pointerover', () => clearTimeout(dropT));
  }
  sc.on(document, 'keydown', (e) => {
    if (e.key !== 'Escape' || drop.hidden) return;
    setDrop(false);
    const b = trigger();
    b && b.focus();
  });
  sc.on(document, 'pointerdown', (e) => !drop.hidden && !navEl.contains(e.target) && setDrop(false));
  sc.bus('route', () => setDrop(false));
  const menuBtn = h('button', { class: 'hdr__menu', type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' }, h('span', { 'aria-hidden': 'true' }, '☰'), ' ', R(U('menu')));
  const tools = h('div', { class: 'hdr__tools' });
  // v11: ES/EN pasa a la izquierda, junto al logo de BiomaOP, con jerarquía baja (en celulares no cabe: sigue en el menú)
  const langHost = h('div', { class: 'hdr__lang' });
  sc.mount(langHost, LangToggle, {});
  tools.append(
    h('button', { class: 'hdr__cart', type: 'button', 'aria-label': U('carrito'), onClick: () => CartUI.open() }, svgIcon(CART_GLYPH, 'ico'), h('span', { class: 'cart-count', 'aria-live': 'polite' }, '0'))
  );
  const hdr = h(
    'div',
    { class: 'hdr' },
    h(
      'div',
      { class: 'hdr__in' },
      h('div', { class: 'hdr__side hdr__side--l' }, h('a', { class: 'hdr__logo hdr__logo--op', href: '#/', 'aria-label': nameOp, 'data-k': 'imagenes.logoEmpresa' }, imgEl(STATE.imagenes.logoEmpresa, nameOp)), langHost),
      navEl,
      menuBtn,
      h('div', { class: 'hdr__side hdr__side--r' }, tools, h('a', { class: 'hdr__logo hdr__logo--bio', href: '#/productos', 'aria-label': nameBio, 'data-k': 'imagenes.logoProductos' }, imgEl(STATE.imagenes.logoProductos, nameBio)))
    )
  );
  container.appendChild(hdr);
  sc.mount(document.body, () => MobileMenu(menuBtn));
  const onScroll = () => hdr.classList.toggle('is-scrolled', scrollY > 40);
  sc.on(window, 'scroll', onScroll, { passive: true });
  onScroll();
  sc.bus('route', () => pill.setActive(activeIdx()));
  // Si el riel no cabe entre los logos y las herramientas (panel abierto, textos largos), se usa el menú del sitio (.is-tight).
  // Con .is-tight el riel queda oculto pero maquetado (visibility), así se puede seguir midiendo su ancho natural.
  const inner = $('.hdr__in', hdr);
  const fit = () => {
    if (innerWidth < 1024) return hdr.classList.remove('is-tight');
    const cs = getComputedStyle(inner);
    const gap = parseFloat(cs.columnGap) || 0;
    // v11: el riel va en el centro real de la página, así que cada lado reserva lo que mide el más ancho de los dos
    const need = (el) => Array.from(el.children).reduce((w, c) => w + c.offsetWidth, 0) + (parseFloat(getComputedStyle(el).columnGap) || 0) * (el.children.length - 1);
    const side = Math.max(need($('.hdr__side--l', hdr)), need($('.hdr__side--r', hdr)));
    const avail = inner.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - side * 2 - gap * 2;
    const pad = parseFloat(getComputedStyle(pill.root).getPropertyValue('--pn-pad')) || 0;
    hdr.classList.toggle('is-tight', pill.list.scrollWidth + pad * 2 + 2 > avail);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(inner);
  sc.add(() => ro.disconnect());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit).catch(() => {});
  return () => sc.destroy();
}

/* ---- Pie (§2.5) -------------------------------------------------------------------------------------------- */
function Footer(container) {
  const nameOp = t(STATE.empresa.nombreEmpresa);
  const nameBio = t(STATE.empresa.nombreProductos);
  const handle = STATE.empresa.instagram;
  const igUrl = /^[\w.]{1,40}$/.test(handle) ? 'https://www.instagram.com/' + handle + '/' : null;
  const managers = STATE.contacto.gerentes
    .map((g) => {
      const href = waHref(g.wa, generalMsg());
      const label = [managerName(g), g.telefono].filter((x) => String(x).trim()).join(' · ');
      return href ? h('a', { class: 'ftr__a', href, target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), label) : h('span', { class: 'ftr__a' }, label);
    })
    .map((x) => h('li', null, x));
  const heading = (key) => h('h2', { class: 'ftr__h', 'data-k': key }, RK(key));
  const el = h(
    'div',
    { class: 'ftr' },
    h(
      'div',
      { class: 'ftr__in' },
      h(
        'div',
        { class: 'ftr__brand' },
        h('div', { class: 'ftr__logos' }, h('a', { href: '#/', 'aria-label': nameOp }, imgEl(STATE.imagenes.logoEmpresa, nameOp)), h('a', { href: '#/productos', 'aria-label': nameBio }, imgEl(STATE.imagenes.logoProductos, nameBio))),
        h('p', { class: 'ftr__slogan', 'data-k': 'empresa.eslogan' }, R(STATE.empresa.eslogan)),
        h('p', { class: 'ftr__city', 'data-k': 'empresa.ciudad' }, R(STATE.empresa.ciudad))
      ),
      h(
        'nav',
        { class: 'ftr__col ftr__col--site', 'aria-label': K('footer.sitio') },
        heading('footer.sitio'),
        h('ul', null, NAV_ITEMS.filter((n) => n.href).map((n) => h('li', null, h('a', { class: 'ftr__a', href: n.href }, R(K(n.key))))), CALC_LINKS_ON && h('li', null, h('a', { class: 'ftr__a', href: CALC_H, 'data-k': 'calc.footer' }, RK('calc.footer'))))
      ),
      h(
        'div',
        { class: 'ftr__col ftr__col--contact' },
        heading('footer.contacto'),
        h('ul', null, managers),
        h('ul', { class: 'ftr__mails' }, STATE.empresa.correos.filter((m) => EMAIL_RE.test(m)).map((m) => h('li', null, h('a', { class: 'ftr__a', href: 'mailto:' + m }, m)))),
        igUrl && h('ul', null, h('li', null, h('a', { class: 'ftr__a', href: igUrl, target: '_blank', rel: 'noopener' }, '@' + handle)))
      ),
      h('nav', { class: 'ftr__col ftr__col--legal', 'aria-label': K('footer.legal') }, heading('footer.legal'), h('ul', null, h('li', null, h('a', { class: 'ftr__a', href: '#/terminos', 'data-k': 'footer.terminos' }, RK('footer.terminos')))))
    ),
    h(
      'div',
      { class: 'ftr__legal' },
      // 2026-11-28: el NIT va en el pie de todas las páginas (Ley 1480 de 2011, art. 50 a: la tienda en línea lo informa «en todo momento»)
      h('span', { class: 'ftr__copy' }, '© ' + new Date().getFullYear() + ' ', h('span', { 'data-k': 'empresa.razonSocial' }, R(STATE.empresa.razonSocial)), h('span', { 'data-k': 'footer.nit' }, ' · ', RK('footer.nit'))),
      h('button', { class: 'ftr__edit', type: 'button', onClick: () => Panel.open() }, RU('editarSitio'))
    )
  );
  container.appendChild(el);
  return () => {};
}

/* ---- Flotantes (§2.6): WhatsApp, Asistente y barra móvil ------------------------------------------------------ */
let barWaEl = null;
let floatWaEl = null;
let waOverride = null; // mensaje de la página (caso del selector §4.6; v10: producto, servicio o Servicios): lo toman la barra móvil y el flotante
function updateBarWa() {
  const href = mainWaHref(waOverride == null ? generalMsg() : waOverride);
  if (href) [barWaEl, floatWaEl].forEach((el) => el && el.setAttribute('href', href));
}
function setWaOverride(msg) {
  waOverride = msg;
  updateBarWa();
}
const CART_GLYPH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 7H6"/></svg>';
const CHAT_GLYPH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4.5"/></svg>';

/** Actualiza en vivo el enlace del botón flotante y de la barra móvil (§4.18). */
function Floats(container) {
  const sc = Scope();
  const waName = U('whatsapp');
  const float = (floatWaEl = h('a', { class: 'wa-float', href: mainWaHref(), target: '_blank', rel: 'noopener', 'aria-label': waName, 'data-k': 'contacto.whatsappPrincipal' }, svgIcon(WA_GLYPH, 'ico')));
  const fab = h(
    'button',
    { class: 'agent-fab', type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': String(Agent.isOpen()), 'aria-label': AG('nombre'), 'data-k': 'agente.nombre', onClick: () => Agent.toggle() },
    svgIcon(CHAT_GLYPH, 'ico')
  );
  // v10 (Simon, P8 opción B): Carrito es la principal (llena, con ícono); WhatsApp pasa a secundaria (verde suave); mismo ancho
  barWaEl = h('a', { class: 'btn btn-wa-soft mbar__wa', href: mainWaHref(), target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), RU('whatsapp'));
  const bar = h(
    'div',
    { class: 'mbar' },
    barWaEl,
    h('button', { class: 'btn btn-navy mbar__cart', type: 'button', onClick: () => CartUI.open() }, svgIcon(CART_GLYPH, 'ico'), RU('carrito'), h('span', { class: 'cart-count', 'aria-live': 'off' }, '0'))
  );
  container.append(float, fab, bar);
  // v9 §1.3: indicador de avance de lectura con líquido (tubo a la izquierda en escritorio, barra arriba en móvil)
  sc.mount(container, ScrollLiquid);
  updateBarWa();
  sc.bus('agent', (open) => fab.setAttribute('aria-expanded', String(!!open)));
  return () => {
    sc.destroy();
    barWaEl = null;
    floatWaEl = null;
  };
}

/** Cambia en todos los contadores del carrito (encabezado y barra móvil) el número y su visibilidad. */
function updateCartCounts() {
  const n = Cart.count();
  $$('.cart-count').forEach((el) => {
    el.textContent = String(n);
    el.hidden = n === 0;
  });
}
function bumpCartCounts() {
  $$('.cart-count').forEach((el) => animateEl(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 240, easing: EASE_OUT }));
}


/* ===== 41-pillnav.js ===== */
/* 41-pillnav.js — ReactBits «Pill Nav» (reactbits.dev → PillNav; original en vendor/reactbits/PillNav.jsx + .css, licencia
   MIT + Commons Clause) portado a JS sin React, como el resto de ReactBits del sitio. v9 §1.1: menú de ESCRITORIO (≥ 1024 px);
   debajo sigue el menú móvil propio del sitio (MobileMenu, sin cambios).
   Portado: disposición «split» sin logo propio (los dos logos del sitio siguen en sus esquinas, regla 1), ítems 'plain' | 'pill',
   efecto al pasar el puntero 'fill' (círculo que sube y el texto rueda) | 'glide' (píldora que se desliza con resorte) | 'none',
   indicador de la página activa 'pill' | 'dot' | 'none', los resortes del original (bounce/stretch), la intro (el riel se revela
   y los ítems entran en cascada) y el foco visible.
   No portado: el modo colapsado (hamburguesa + panel; el Header pasa al menú del sitio si el riel no cabe), `linkComponent` y los
   temas en JS (los colores van en CSS con las variables --pn-*; ver 26-pillnav.css y 10-chrome.css).
   La versión actual de PillNav en ReactBits ya no usa GSAP (resortes propios con requestAnimationFrame + WAAPI).
   Uso:  const nav = sc.mount(host, PillNav, { items: [{ label, href, ariaLabel, attrs }], active: 0, tag: 'div' });
         nav.setActive(2);   nav.root → el elemento raíz.   label = texto, nodo (se clona) o función que devuelve un nodo. */
function PillNav(container, props) {
  const o = Object.assign(
    { items: [], active: -1, tag: 'nav', ariaLabel: 'Main', className: '', itemStyle: 'plain', hoverEffect: 'fill', indicator: 'pill', bounce: 0.3, stretch: 0.5, intro: true, onItemClick: null },
    props
  );
  const fillFx = o.hoverEffect === 'fill';
  const glide = !fillFx && (o.hoverEffect === 'glide' || o.indicator === 'pill');
  const reduce = isReduced();
  let activeIndex = o.active;
  const face = (item) => (typeof item.label === 'function' ? item.label() : item.label instanceof Node ? item.label.cloneNode(true) : document.createTextNode(String(item.label)));
  const listeners = [];
  const on = (el, evt, fn, opts) => {
    el.addEventListener(evt, fn, opts);
    listeners.push(() => el.removeEventListener(evt, fn, opts));
  };

  /* ---- DOM ---- */
  const slots = [];
  const links = [];
  const list = h('ul', { class: 'pill-nav__list' });
  o.items.forEach((item, index) => {
    const a = h(
      item.href ? 'a' : 'button',
      { class: 'pill-nav__item', href: item.href || null, type: item.href ? null : 'button', 'aria-label': item.ariaLabel || null },
      fillFx && h('span', { class: 'pill-nav__fill', 'aria-hidden': 'true' }),
      h('span', { class: 'pill-nav__face' }, face(item)),
      fillFx && h('span', { class: 'pill-nav__face-alt', 'aria-hidden': 'true' }, face(item))
    );
    if (item.attrs) for (const k of Object.keys(item.attrs)) a.setAttribute(k, item.attrs[k]);
    if (o.onItemClick) on(a, 'click', (e) => o.onItemClick(item, index, e));
    const li = h('li', { class: 'pill-nav__slot' }, a);
    on(li, 'pointerenter', (e) => engine.enter(index, e));
    on(li, 'pointerdown', (e) => engine.press(e));
    on(li, 'focusin', (e) => engine.focus(index, e)); // onFocus de React = focusin
    on(li, 'focusout', () => engine.blur());
    slots.push(li);
    links.push(a);
    list.appendChild(li);
  });
  const glideEl = glide ? h('span', { class: 'pill-nav__glide', 'aria-hidden': 'true' }) : null;
  const ink = glide ? h('div', { class: 'pill-nav__ink', 'aria-hidden': 'true' }, o.items.map((it) => h('span', { class: 'pill-nav__ink-item' }, face(it)))) : null;
  const dot = o.indicator === 'dot' ? h('span', { class: 'pill-nav__dot', 'aria-hidden': 'true' }) : null;
  const track = h('div', { class: 'pill-nav__track' }, list, glideEl, ink, dot);
  const bar = h('div', { class: 'pill-nav__bar pill-nav__surface' }, track, h('span', { class: 'pill-nav__rim' }));
  const root = h(o.tag, { class: 'pill-nav' + (o.className ? ' ' + o.className : ''), 'data-layout': 'split', 'data-items': o.itemStyle, 'aria-label': o.tag === 'nav' ? o.ariaLabel : null }, bar);
  container.appendChild(root);
  on(track, 'pointerleave', () => engine.leave());

  const applyActive = () => {
    links.forEach((a, i) => (i === activeIndex ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    slots.forEach((li, i) => li.toggleAttribute('data-on', fillFx && o.indicator === 'pill' && i === activeIndex));
  };
  applyActive();

  /* ---- Motor (resortes del original) ---- */
  const settings = () => ({ hoverEffect: o.hoverEffect, indicator: o.indicator, activeIndex, bounce: clamp(o.bounce, 0, 1), stretch: clamp(o.stretch, 0, 1) });
  const introNow = o.intro && !reduce;
  const state = { x0: 0, x1: 0, v0: 0, v1: 0, alpha: 0, pop: 1, press: 1, pressVelocity: 0, dotX: 0, dotVelocity: 0, dotAlpha: 0, hover: -1, focus: false, sliding: false, pressing: false, waiting: introNow };
  const rects = [];
  let trackWidth = 0;
  let trackHeight = 0;
  let raf = 0;
  let last = 0;

  const measure = () => {
    trackWidth = track.offsetWidth;
    trackHeight = track.offsetHeight;
    slots.forEach((slot, index) => {
      rects[index] = { left: slot.offsetLeft, width: slot.offsetWidth };
      const reach = Math.ceil(2 * Math.sqrt((slot.offsetWidth / 2) ** 2 + slot.offsetHeight ** 2)) + 2;
      slot.style.setProperty('--pn-fill', `${reach}px`);
    });
  };
  const glideIndex = () => {
    const s = settings();
    if (s.hoverEffect === 'fill') return -1;
    if (s.hoverEffect === 'glide' && state.hover >= 0) return state.hover;
    return s.indicator === 'pill' ? s.activeIndex : -1;
  };
  const sync = () => {
    const s = settings();
    slots.forEach((slot, index) => {
      const hovered = state.hover === index;
      slot.toggleAttribute('data-lit', hovered);
      slot.toggleAttribute('data-hover', hovered && s.hoverEffect === 'fill');
    });
    root.toggleAttribute('data-focus', state.focus && state.hover >= 0);
    root.toggleAttribute('data-dot-lit', s.hoverEffect === 'fill' && state.hover >= 0 && state.hover === s.activeIndex);
  };
  const render = () => {
    const width = Math.max(0, state.x1 - state.x0);
    const scale = state.press * state.pop;
    const target = rects[glideIndex()];
    const squash = target ? 1 - clamp((width / Math.max(target.width, 1) - 1) * 0.3, 0, 0.14) : 1;
    if (glideEl) {
      glideEl.style.width = `${width}px`;
      glideEl.style.transform = `translate3d(${state.x0}px, 0, 0) scale(${scale}, ${scale * squash})`;
      glideEl.style.opacity = `${state.alpha}`;
    }
    if (ink) {
      const half = (width * scale) / 2;
      const center = (state.x0 + state.x1) / 2;
      const inset = (trackHeight * (1 - scale * squash)) / 2;
      ink.style.clipPath = `inset(${inset}px ${trackWidth - center - half}px ${inset}px ${center - half}px round ${trackHeight / 2}px)`;
      ink.style.opacity = `${state.alpha}`;
    }
    if (dot) {
      const pull = clamp(Math.abs(state.dotVelocity) / 700, 0, 2.2);
      dot.style.transform = `translate3d(${state.dotX}px, 0, 0) scaleX(${1 + pull})`;
      dot.style.opacity = `${state.dotAlpha}`;
    }
  };
  const tick = (now) => {
    raf = 0;
    const s = settings();
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const target = rects[glideIndex()];
    const zeta = 1 - 0.55 * s.bounce;
    const base = 520;
    let busy = false;
    if (target && !state.waiting) {
      const t0 = target.left;
      const t1 = target.left + target.width;
      if (state.alpha < 0.02 && !state.sliding) {
        state.x0 = t0;
        state.x1 = t1;
        state.v0 = 0;
        state.v1 = 0;
        state.pop = 0.9;
      }
      if (reduce) {
        state.x0 = t0;
        state.x1 = t1;
        state.v0 = 0;
        state.v1 = 0;
      } else {
        const direction = Math.sign((t0 + t1) / 2 - (state.x0 + state.x1) / 2);
        const lead = base * (1 + 0.9 * s.stretch);
        const trail = base * (1 - 0.5 * s.stretch);
        const k0 = direction < 0 ? lead : direction > 0 ? trail : base;
        const k1 = direction > 0 ? lead : direction < 0 ? trail : base;
        const steps = Math.ceil(dt / (1 / 240));
        const hh = dt / steps;
        for (let i = 0; i < steps; i++) {
          state.v0 += (-k0 * (state.x0 - t0) - 2 * zeta * Math.sqrt(k0) * state.v0) * hh;
          state.x0 += state.v0 * hh;
          state.v1 += (-k1 * (state.x1 - t1) - 2 * zeta * Math.sqrt(k1) * state.v1) * hh;
          state.x1 += state.v1 * hh;
        }
      }
      state.alpha += (1 - state.alpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.06));
      busy = Math.abs(state.x0 - t0) > 0.05 || Math.abs(state.x1 - t1) > 0.05 || Math.abs(state.v0) > 0.5 || Math.abs(state.v1) > 0.5 || state.alpha < 0.999;
      if (!busy) state.sliding = false;
    } else {
      state.alpha += (0 - state.alpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.07));
      if (state.alpha > 0.002) busy = true;
      else state.alpha = 0;
    }
    state.pop += (1 - state.pop) * (reduce ? 1 : 1 - Math.exp(-dt / 0.09));
    if (Math.abs(1 - state.pop) > 0.001) busy = true;
    const pressTarget = state.pressing ? 0.95 : 1;
    if (reduce) {
      state.press = pressTarget;
      state.pressVelocity = 0;
    } else {
      state.pressVelocity += (-700 * (state.press - pressTarget) - 30 * state.pressVelocity) * dt;
      state.press += state.pressVelocity * dt;
    }
    if (Math.abs(state.press - pressTarget) > 0.0005 || Math.abs(state.pressVelocity) > 0.01) busy = true;
    const dotTarget = s.indicator === 'dot' ? rects[s.activeIndex] : null;
    if (dotTarget && !state.waiting) {
      const center = dotTarget.left + dotTarget.width / 2;
      if (state.dotAlpha < 0.02) {
        state.dotX = center;
        state.dotVelocity = 0;
      }
      if (reduce) {
        state.dotX = center;
        state.dotVelocity = 0;
      } else {
        const k = 360;
        const steps = Math.ceil(dt / (1 / 240));
        const hh = dt / steps;
        for (let i = 0; i < steps; i++) {
          state.dotVelocity += (-k * (state.dotX - center) - 2 * (1 - 0.5 * s.bounce) * Math.sqrt(k) * state.dotVelocity) * hh;
          state.dotX += state.dotVelocity * hh;
        }
      }
      state.dotAlpha += (1 - state.dotAlpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.1));
      if (Math.abs(state.dotX - center) > 0.05 || Math.abs(state.dotVelocity) > 0.5 || state.dotAlpha < 0.999) busy = true;
    } else {
      state.dotAlpha += (0 - state.dotAlpha) * (reduce ? 1 : 1 - Math.exp(-dt / 0.1));
      if (state.dotAlpha > 0.002) busy = true;
      else state.dotAlpha = 0;
    }
    render();
    if (busy) raf = requestAnimationFrame(tick);
  };
  const wake = () => {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };
  const engine = {
    enter(index, event) {
      if (event && event.pointerType === 'touch') return;
      state.hover = index;
      state.focus = false;
      sync();
      wake();
    },
    leave() {
      if (state.focus) return;
      state.hover = -1;
      sync();
      wake();
    },
    focus(index, event) {
      const target = event && event.target;
      const visible = target instanceof Element && target.matches(':focus-visible');
      state.focus = visible;
      state.hover = visible ? index : state.hover;
      sync();
      wake();
    },
    blur() {
      if (!state.focus) return;
      state.focus = false;
      state.hover = -1;
      sync();
      wake();
    },
    press(event) {
      if (event && event.button > 0) return;
      state.pressing = true;
      wake();
    },
    release() {
      if (!state.pressing) return;
      state.pressing = false;
      wake();
    },
    refresh() {
      measure();
      sync();
      wake();
    },
  };

  measure();
  sync();
  render();
  wake();

  /* ---- Intro: el riel se revela desde la izquierda y los ítems entran en cascada (una vez) ---- */
  let timer = 0;
  if (introNow) {
    const w = bar.offsetWidth;
    const hgt = bar.offsetHeight;
    bar.animate([{ clipPath: `inset(0px ${Math.max(0, w - hgt)}px 0px 0px round ${hgt / 2}px)` }, { clipPath: `inset(0px 0px 0px 0px round ${hgt / 2}px)` }], { duration: 760, delay: 90, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
    slots.forEach((slot, index) =>
      slot.animate([{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'translateX(0)' }], { duration: 560, delay: 200 + index * 50, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' })
    );
    state.x0 = 0;
    state.x1 = 0;
    timer = setTimeout(() => {
      state.waiting = false;
      if (glideIndex() >= 0) {
        state.alpha = 1;
        state.sliding = true;
      }
      wake();
    }, 420);
  } else state.waiting = false;

  const ro = new ResizeObserver(() => {
    measure();
    render();
    wake();
  });
  ro.observe(track);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => raf !== -1 && engine.refresh()).catch(() => {});
  on(window, 'pointerup', engine.release);
  on(window, 'pointercancel', engine.release);

  const destroy = () => {
    cancelAnimationFrame(raf);
    raf = -1; // marca de destruido (la promesa de las fuentes puede llegar después)
    clearTimeout(timer);
    ro.disconnect();
    listeners.splice(0).forEach((off) => off());
    root.remove();
  };
  destroy.setActive = (i) => {
    activeIndex = i;
    applyActive();
    if (raf !== -1) engine.refresh();
  };
  destroy.root = root;
  destroy.list = list;
  return destroy;
}


/* ===== 45-cart-checkout.js ===== */
/* 45-cart-checkout.js — CartDrawer (§4.14) y CheckoutModal (§4.15). Demo: no se cobra nada y nada sale del navegador. */

const CartUI = (() => {
  let root = null;
  let panel = null;
  let isOpen = false;
  let release = null;
  let timer = 0;

  /** Línea (Hogar / Industrial): fija si el producto es de una sola línea; si sirve para las dos, la persona la elige aquí. */
  function tipoEl(l) {
    const lab = (x) => K('productos.filtro.' + x);
    if (l.kit || l.p.linea !== 'ambas') return h('span', { class: 'cart__tipo' }, lab(l.tipo));
    const sel = h('select', { class: 'cart__tipo cart__tipo--sel', 'aria-label': U('tipoLinea'), 'data-act': 'tipo', 'data-id': l.key }, TIPOS.map((x) => h('option', { value: x, selected: x === l.tipo ? '' : null }, lab(x))));
    sel.addEventListener('change', () => Cart.setTipo(l.key, sel.value));
    return sel;
  }
  const qtyEl = (key, n, set) =>
    h(
      'div',
      { class: 'cart__qty' },
      h('button', { class: 'cart__step', type: 'button', 'data-act': 'dec', 'data-id': key, 'aria-label': '−1', onClick: () => set(n - 1) }, '−'),
      h('span', { class: 'cart__n', 'aria-live': 'polite' }, String(n)),
      h('button', { class: 'cart__step', type: 'button', 'data-act': 'inc', 'data-id': key, 'aria-label': '+1', onClick: () => set(n + 1) }, '+')
    );
  function lineEl(l) {
    const name = productName(l.p);
    return h(
      'li',
      { class: 'cart__line', 'data-id': l.id },
      h('div', { class: 'cart__img' }, prodImg(l.p.img, name)),
      h(
        'div',
        { class: 'cart__info' },
        h('div', { class: 'cart__name' }, R(name)),
        tipoEl(l),
        h('div', { class: 'cart__price' }, l.precio != null ? fmtMoney(l.precio) : RU('precioPorDefinir')),
        qtyEl(l.key, l.qty, (q) => Cart.set(l.key, q))
      ),
      h('button', { class: 'cart__rm', type: 'button', 'data-act': 'rm', 'data-id': l.key, onClick: () => Cart.set(l.key, 0) }, RU('quitar'))
    );
  }
  /** Un kit = UNA línea con su nombre; «Qué incluye» despliega los productos. Cambiar la cantidad cambia todo el kit. */
  function kitEl(ls) {
    const k = ls[0].kit;
    const n = ls[0].qty;
    const unit = ls.every((l) => l.precio != null) ? ls.reduce((a, l) => a + l.precio * (l.qty / n), 0) : null;
    return h(
      'li',
      { class: 'cart__line cart__line--kit', 'data-kit': k.id },
      h('div', { class: 'cart__img cart__img--kit' }, ls.slice(0, 3).map((l) => prodImg(l.p.img, ''))),
      h(
        'div',
        { class: 'cart__info' },
        h('div', { class: 'cart__name', 'data-k': 'ui.lineaKit' }, R(kv('ui', 'lineaKit'), { label: t(k.label) })),
        tipoEl(ls[0]),
        h('div', { class: 'cart__price' }, unit != null ? fmtMoney(unit) : RU('precioPorDefinir')),
        qtyEl('kit:' + k.id, n, (q) => Cart.setKit(k.id, q)),
        h('details', { class: 'cart__incl' }, h('summary', null, RU('kitIncluye')), h('ul', null, ls.map((l) => h('li', null, l.qty / n > 1 ? l.qty / n + ' × ' : '', R(productName(l.p))))))
      ),
      h('button', { class: 'cart__rm', type: 'button', 'data-act': 'rm', 'data-id': 'kit:' + k.id, onClick: () => Cart.setKit(k.id, 0) }, RU('quitar'))
    );
  }
  /** Las líneas sueltas y un renglón por kit, en el orden en que se agregaron. */
  function rows(lines) {
    const out = [];
    const kits = new Map();
    lines.forEach((l) => {
      if (!l.kit) return out.push(l);
      if (!kits.has(l.kit.id)) out.push(kits.set(l.kit.id, []).get(l.kit.id));
      kits.get(l.kit.id).push(l);
    });
    return out.map((x) => (Array.isArray(x) ? kitEl(x) : lineEl(x)));
  }
  function build() {
    root = h('div', { class: 'cart', hidden: '' });
    panel = h('aside', { class: 'cart__panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': U('tuCarrito') });
    root.append(h('div', { class: 'cart__backdrop', onClick: close }), panel);
    $('#overlays').appendChild(root);
  }
  function render() {
    if (!root) return;
    const focusKey = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.getAttribute('data-act') + '|' + document.activeElement.getAttribute('data-id') : null;
    const lines = Cart.lines();
    panel.setAttribute('aria-label', U('tuCarrito'));
    fill(
      panel,
      h('header', { class: 'cart__head' }, h('h2', { class: 'cart__title', 'data-k': 'ui.tuCarrito' }, RU('tuCarrito')), h('button', { class: 'cart__x', type: 'button', 'aria-label': U('cerrar'), onClick: close }, '✕')),
      lines.length ? h('ul', { class: 'cart__list' }, rows(lines)) : h('p', { class: 'cart__empty', 'data-k': 'ui.carritoVacio' }, RU('carritoVacio')),
      lines.length > 0 &&
        h(
          'footer',
          { class: 'cart__foot' },
          h('div', { class: 'cart__total' }, h('span', null, RU('total')), h('strong', { class: 'cart__total-n' }, totalText(Cart.total()))),
          shipNotes(),
          h('button', { class: 'btn btn-navy cart__go', type: 'button', onClick: () => (close(), CheckoutUI.open()) }, RU('finalizar'))
        )
    );
    if (focusKey) {
      const [act, id] = focusKey.split('|');
      const again = $(`[data-act="${act}"][data-id="${id}"]`, panel) || $('.cart__x', panel);
      again && again.focus({ preventScroll: true });
    }
  }
  /** `focus:false` (lo usa el panel de administrador): se abre sin quitarle el foco al campo que se está editando. */
  function open(opts) {
    if (!root) build();
    if (isOpen) return;
    isOpen = true;
    clearTimeout(timer);
    render();
    root.hidden = false;
    void root.offsetWidth;
    root.classList.add('is-open');
    if (opts && opts.focus === false) return;
    release = trapFocus(panel, { onEscape: close });
    $('.cart__x', panel).focus({ preventScroll: true });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('is-open');
    if (release) release();
    release = null;
    clearTimeout(timer);
    timer = setTimeout(() => (root.hidden = true), isReduced() ? 150 : 250); // sale en 250 ms
  }
  /** Agregar ya no abre el panel: aviso + el contador hace scale(1 → 1.18 → 1) (§8.1-2). */
  function addProduct(id, qty, tipo) {
    if (Cart.add(id, qty || 1, null, tipo)) cartFeedback({ ids: [id], qty: qty || 1 }); // 47-cart-fx.js
  }
  /** v10: `kit` = id del caso; el carrito agrupa sus productos en una línea («Kit: Pozo séptico»). */
  function addKit(ids, kit, tipo) {
    let any = false;
    ids.forEach((id) => {
      any = Cart.add(id, 1, kit, tipo) || any;
    });
    if (any) cartFeedback({ ids, qty: 1, kit });
  }
  Bus.on('cart', () => {
    updateCartCounts();
    if (isOpen) render();
  });
  Bus.on('repaint', () => {
    updateCartCounts();
    if (isOpen) render();
  });
  Bus.on('lang', () => isOpen && render());
  return { open, close, render, addProduct, addKit, isOpen: () => isOpen };
})();

/** Avisos de envío (Simon, 2026-11-21): en el carrito encima de «Finalizar» y arriba del checkout, siempre antes del pago. */
const shipNotes = (cls) => h('ul', { class: 'ship-notes' + (cls ? ' ' + cls : '') }, ['envioCobro', 'envioGratis', 'envioDireccion'].map((k) => h('li', { 'data-k': 'ui.' + k }, RU(k))));

/* ---- CheckoutModal (§4.15) ------------------------------------------------------------------------------------ */
const CheckoutUI = (() => {
  let root = null;
  let box = null;
  let release = null;
  let isOpen = false;
  let timer = 0;
  let step = 1;
  // v10: lo escrito vive en memoria toda la visita (cerrar y volver a abrir no lo borra); nunca va a localStorage
  let form = { nombre: '', telefono: '', email: '', facturacion: '', envio: '' };
  let result = null; // 'ok' | 'rechazado'
  let vvOff = null;
  const FIELDS = ['nombre', 'telefono', 'email', 'facturacion', 'envio'];
  const ERR = { nombre: 'errNombre', telefono: 'errTelefono', email: 'errEmail', facturacion: 'errDirFactura', envio: 'errDirEnvio' };

  /** v10: celular o fijo de 10 dígitos, con o sin +57 / 57 delante; los espacios no cuentan. */
  const phoneOk = (v) => {
    const d = String(v).replace(/\D/g, '');
    return d.length === 10 || (d.length === 12 && d.startsWith('57'));
  };
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
  /** Dirección que una transportadora pueda entregar: tipo de vía, al menos dos números (vía y placa) y una palabra que no sea parte de la
   *  placa (la ciudad o el barrio). Rechaza apartados aéreos.
   *  shortcut: revisa la forma, no confirma que la dirección exista; cambiar por la API de direcciones de la transportadora cuando haya una. */
  const VIA = /\b(calle|cl|cll|carrera|cra|cr|kr|kra|avenida|av|ak|ac|diagonal|dg|transversal|tv|tr|circular|cq|circunvalar|autopista|km|kil[oó]metro|v[ií]a|vereda|manzana|mz|street|st|avenue|ave|road|rd)\b/i;
  const PLACA = /^(sur|norte|este|oeste|bis|apto|apartamento|ap|int|interior|piso|casa|torre|bloque|bl|local|oficina|of|etapa|lote|no|n[uú]mero)$/i;
  const addrOk = (v) => {
    const s = String(v).trim();
    if (s.length < 12 || /apartado\s*a[ée]reo|\bA\.?\s?A\.?\s*\d/i.test(s) || !VIA.test(s) || (s.match(/\d+/g) || []).length < 2) return false;
    const after = s.slice(s.search(/\d/));
    return (after.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{3,}/g) || []).some((w) => !PLACA.test(w));
  };
  const valid = (key, v) =>
    key === 'telefono' ? phoneOk(v) : key === 'email' ? emailOk(v) : key === 'envio' ? addrOk(v) : key === 'facturacion' ? String(v).trim().length >= 6 && /\d/.test(v) : !!String(v).trim();

  function build() {
    root = h('div', { class: 'modal', hidden: '' });
    box = h('div', { class: 'modal__box', role: 'dialog', 'aria-modal': 'true', 'aria-label': U('checkoutTitulo') });
    root.append(h('div', { class: 'modal__backdrop' }), box);
    $('#overlays').appendChild(root);
  }
  /** Marca o limpia el error del campo (una línea debajo, enlazada con aria-describedby). → true si es válido. */
  function check(input) {
    const key = input.name;
    const ok = valid(key, input.value);
    const err = $('#co-' + key + '-err', box);
    if (ok) input.removeAttribute('aria-invalid');
    else input.setAttribute('aria-invalid', 'true');
    err.hidden = ok;
    err.replaceChildren(ok ? '' : RU(ERR[key]));
    return ok;
  }
  function field(key, label, attrs) {
    const last = key === FIELDS[FIELDS.length - 1];
    const input = h(
      'input',
      Object.assign({ class: 'modal__input', id: 'co-' + key, name: key, type: 'text', value: form[key], required: '', autocomplete: 'off', enterkeyhint: last ? 'done' : 'next', 'aria-describedby': 'co-' + key + '-err' }, attrs || {})
    );
    input.addEventListener('input', () => {
      if (key === 'telefono') {
        const clean = input.value.replace(/[^\d\s+]/g, ''); // el teléfono acepta solo dígitos, espacios y +
        if (clean !== input.value) input.value = clean;
      }
      form[key] = input.value;
      if (input.getAttribute('aria-invalid') === 'true') check(input); // el error se va en cuanto queda bien
    });
    // Simon (P13): el error sale cuando la persona deja el campo (clic en otro, Tab, «Siguiente») y ese campo tiene un error
    input.addEventListener('blur', () => check(input));
    // «Siguiente» del teclado (Enter) pasa al próximo campo; en el último, Enter envía el formulario
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || last) return;
      e.preventDefault();
      $('#co-' + FIELDS[FIELDS.indexOf(key) + 1], box).focus();
    });
    const control = key === 'telefono' ? h('div', { class: 'modal__tel' }, h('span', { class: 'modal__pre', 'aria-hidden': 'true' }, '+57'), input) : input;
    return h('div', { class: 'modal__field' }, h('label', { for: 'co-' + key }, RU(label)), control, h('p', { class: 'modal__err', id: 'co-' + key + '-err', hidden: '' }));
  }
  /** Paso 1 → 2 unidos por una línea (ley de conexión), debajo del título y con su nombre (Simon, P14); «Paso n de 2» queda para
   *  lectores de pantalla. */
  const stepper = () => {
    const s = (n, key) => h('li', { class: 'stepper__s' + (n < step ? ' is-done' : n === step ? ' is-on' : ''), 'aria-current': n === step ? 'step' : null }, h('span', { class: 'stepper__n' }, String(n)), RU(key));
    return h(
      'div',
      { class: 'modal__steps' },
      h('ol', { class: 'stepper', 'aria-hidden': 'true' }, s(1, 'pasoDatos'), h('li', { class: 'stepper__line' + (step > 1 ? ' is-done' : '') }), s(2, 'pasoPago')),
      h('span', { class: 'modal__step sr-only', 'data-k': 'ui.paso' }, R(kv('ui', 'paso'), { paso: step }))
    );
  };
  function saveOrder(estado) {
    const lines = Cart.lines();
    const items = lines.map((l) => Object.assign({ id: l.id, nombre: esName(l.p.nombre, DEFAULTS.nuevos.producto.nombre), precio: l.precio, cantidad: l.qty, tipo: l.tipo }, l.kit ? { kit: l.kit.id } : {}));
    const info = totalInfo(items);
    const order = {
      id: 'PED-' + Date.now().toString(36).toUpperCase(),
      fecha: new Date().toISOString(),
      items,
      total: info.priced ? info.sum : null,
      nombre: form.nombre.trim(),
      telefono: form.telefono.trim(),
      email: form.email.trim(),
      facturacion: form.facturacion.trim(),
      envio: form.envio.trim(),
      estado,
    };
    Orders.add(order);
    return order;
  }
  function render(noFocus) {
    if (!root) return;
    box.setAttribute('aria-label', U('checkoutTitulo'));
    const closeBtn = h('button', { class: 'btn btn-text modal__close', type: 'button', onClick: close }, RU('cerrar'));
    if (result) {
      box.replaceChildren(
        h('h2', { class: 'modal__title' }, RU('checkoutTitulo')),
        h('p', { class: 'modal__msg', role: 'status' }, result === 'ok' ? RU('pedidoOk') : RU('pedidoRechazado')),
        h('div', { class: 'modal__btns' }, closeBtn)
      );
      return;
    }
    const lines = Cart.lines();
    const head = h('div', { class: 'modal__head' }, h('h2', { class: 'modal__title', 'data-k': 'ui.checkoutTitulo' }, RU('checkoutTitulo')), stepper());
    if (step === 1) {
      const summary = h(
        'ul',
        { class: 'modal__sum' },
        lines.map((l) => h('li', null, h('span', null, l.qty + ' × ', R(productName(l.p))), h('span', null, l.precio != null ? fmtMoney(l.precio * l.qty) : RU('porDefinir'))))
      );
      const f = h(
        'form',
        { class: 'modal__form', novalidate: '' },
        field('nombre', 'nombre', { autocomplete: 'name', autocapitalize: 'words' }),
        field('telefono', 'telefono', { type: 'tel', inputmode: 'tel', autocomplete: 'tel', spellcheck: 'false', placeholder: '300 123 4567' }),
        field('email', 'email', { type: 'email', inputmode: 'email', autocomplete: 'email', spellcheck: 'false', autocapitalize: 'off', placeholder: 'nombre@correo.com' }),
        field('facturacion', 'dirFactura', { autocomplete: 'billing street-address' }),
        field('envio', 'dirEnvio', { autocomplete: 'shipping street-address', placeholder: 'Calle 10 # 43-25, Medellín' }),
        h('p', { class: 'modal__alert', role: 'alert', hidden: '' }),
        h('p', { class: 'modal__note', 'data-k': 'ui.checkoutNota' }, RU('checkoutNota')),
        h('div', { class: 'modal__btns' }, h('button', { class: 'btn btn-navy', type: 'submit', 'data-act': 'pay' }, RU('pagar')), closeBtn)
      );
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = FIELDS.map((k) => f.elements[k]);
        const bad = inputs.filter((el) => !valid(el.name, el.value)); // todos se revisan otra vez al enviar…
        const alert = $('.modal__alert', f);
        alert.hidden = !bad.length;
        alert.replaceChildren(bad.length ? RU('errResumen') : '');
        if (bad.length) {
          check(bad[0]); // …pero solo el primero muestra su línea y recibe el foco (uno a la vez, Simon P13)
          return bad[0].focus();
        }
        form = Object.fromEntries(FIELDS.map((k, i) => [k, inputs[i].value]));
        step = 2;
        render();
      });
      box.replaceChildren(head, shipNotes('ship-notes--top'), h('div', { class: 'modal__total' }, summary, h('div', { class: 'modal__tot' }, h('span', null, RU('total')), h('strong', null, totalText(Cart.total())))), f);
    } else {
      box.replaceChildren(
        head,
        h('p', { class: 'modal__gw', 'data-k': 'ui.pagoSimulado' }, RU('pagoSimulado')),
        h(
          'div',
          { class: 'modal__btns modal__btns--stack' },
          h('button', { class: 'btn btn-navy', type: 'button', 'data-act': 'approve', onClick: () => finish('aprobado') }, RU('aprobar')),
          h('button', { class: 'btn btn-outline', type: 'button', 'data-act': 'decline', onClick: () => finish('rechazado') }, RU('rechazar')),
          closeBtn
        )
      );
    }
    const first = $('input, button', box);
    if (!noFocus && first) first.focus({ preventScroll: true });
  }
  function finish(estado) {
    saveOrder(estado);
    if (estado === 'aprobado') Cart.clear();
    result = estado === 'aprobado' ? 'ok' : 'rechazado';
    render();
    const b = $('.modal__close', box);
    b && b.focus({ preventScroll: true });
  }
  function open(opts) {
    if (!Cart.lines().length) return;
    if (!root) build();
    if (isOpen) return;
    isOpen = true;
    step = 1;
    result = null;
    clearTimeout(timer);
    render(opts && opts.focus === false);
    root.hidden = false;
    void root.offsetWidth;
    root.classList.add('is-open');
    // v10: en el celular la hoja sube por encima del teclado (visualViewport = lo que el teclado deja a la vista)
    const vv = window.visualViewport;
    if (vv) {
      const fit = () => root.style.setProperty('--kb', Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop)) + 'px');
      vv.addEventListener('resize', fit);
      vv.addEventListener('scroll', fit);
      fit();
      vvOff = () => (vv.removeEventListener('resize', fit), vv.removeEventListener('scroll', fit), root.style.removeProperty('--kb'));
    }
    if (opts && opts.focus === false) return;
    release = trapFocus(box, { onEscape: close });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove('is-open');
    if (vvOff) vvOff();
    vvOff = null;
    if (release) release();
    release = null;
    clearTimeout(timer);
    timer = setTimeout(() => (root.hidden = true), 160);
  }
  Bus.on('lang', () => isOpen && render());
  Bus.on('repaint', () => isOpen && !result && render());
  return { open, close, isOpen: () => isOpen };
})();


/* ===== 46-agent.js ===== */
/* 46-agent.js — AgentChat (§4.17, §7.3): asistente DEMO, sin IA y sin ninguna llamada de red.
   Todo sale de STATE, así que los cambios del panel se reflejan aquí (la conversación se guarda como datos y se pinta de nuevo). */

/** Minúsculas, sin tildes, sin signos: se aplica igual al texto y a las palabras clave (§7.3). */
/* Marcas combinantes (tildes) que quedan al descomponer con NFD: U+0300 a U+036F */
const COMBINING_MARKS = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']', 'g');
function normalizeText(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
/** Claves normalizadas y sin repetir (una variante con y sin tilde no cuenta doble). */
function dedupKeys(list) {
  return Array.from(new Set((list || []).map(normalizeText).filter(Boolean)));
}
/** Cuántas claves aparecen en el texto, al inicio de una palabra ("olor" encuentra "olores" pero no "color"). */
function countMatches(normText, keys) {
  const hay = ' ' + normText + ' ';
  return keys.filter((k) => hay.includes(' ' + k)).length;
}
/** Orden de búsqueda de §7.3: (1) precio, (2) casos (gana el de más coincidencias; empate → el primero), (3) servicios, (4) gerente, (5) nada. */
function agentIntent(text) {
  const n = normalizeText(text);
  if (countMatches(n, dedupKeys(STATE.agente.clavesPrecio)) > 0) return { type: 'precio' };
  let best = null;
  let bestN = 0;
  for (const c of STATE.casosKit) {
    const m = countMatches(n, dedupKeys(c.claves));
    if (m > bestN) {
      best = c;
      bestN = m;
    }
  }
  if (best) return { type: 'caso', id: best.id };
  if (countMatches(n, dedupKeys(STATE.agente.clavesServicios)) > 0) return { type: 'servicios' };
  if (countMatches(n, dedupKeys(STATE.agente.clavesGerente)) > 0) return { type: 'gerente' };
  return { type: 'noentiendo', text };
}

const Agent = (() => {
  let root = null;
  let backdrop = null; // v10 (Simon, P12): la página de atrás se oscurece y el foco queda dentro (ley 2)
  let release = null;
  let log = null;
  let input = null;
  let isOpen = false;
  let timer = 0;
  let typingTimer = 0;
  let typing = false;
  let entries = [{ type: 'greeting' }];

  /** v8: foto de perfil de BIOOMY (imagenes.bioomy, la misma del sitio; editable en el panel) en el encabezado y junto a cada respuesta. */
  const avatar = (cls) => h('span', { class: 'agent__av ' + cls, 'aria-hidden': 'true' }, imgEl(STATE.imagenes.bioomy, ''));
  const bot = (...kids) => h('div', { class: 'msg msg--bot' }, avatar('msg__av'), h('div', { class: 'msg__b' }, kids));
  const user = (txt) => h('div', { class: 'msg msg--user' }, h('div', { class: 'msg__b' }, txt));
  const waBtn = (href, label, cls) => href && h('a', { class: 'btn ' + (cls || 'btn-wa') + ' btn-sm msg__btn', href, target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), label);

  function entryEl(e) {
    switch (e.type) {
      case 'greeting': {
        // v11: filas fijas, siempre de 2 a 3: las tres opciones más cortas arriba, luego de a dos; «Ver servicios» y «Hablar con un gerente» cierran juntas
        const cases = STATE.casosKit.map((c) => h('button', { class: 'chip chip--sm', type: 'button', 'data-case': c.id, onClick: () => ask({ type: 'caso', id: c.id }, t(c.label)) }, R(c.label)));
        const rows = [cases.slice(0, 3)];
        for (let i = 3; i < cases.length; i += 2) rows.push(cases.slice(i, i + 2));
        rows.push([
          h('button', { class: 'chip chip--sm', type: 'button', 'data-intent': 'servicios', onClick: () => ask({ type: 'servicios' }, AG('chipServicios')) }, RA('chipServicios')),
          h('button', { class: 'chip chip--sm', type: 'button', 'data-intent': 'gerente', onClick: () => ask({ type: 'gerente' }, AG('chipGerente')) }, RA('chipGerente')),
        ]);
        const chips = h('div', { class: 'agent__chips' }, rows.map((r) => h('div', { class: 'agent__row' }, r)));
        return bot(h('p', { class: 'msg__p', 'data-k': 'agente.saludo' }, RA('saludo')), chips);
      }
      case 'user':
        return user(e.text);
      case 'caso': {
        const c = caseById(e.id);
        if (!c) return bot(h('p', { class: 'msg__p' }, RA('respNoEntiendo')));
        const list = h('div', { class: 'msg__prods' });
        const sc = Scope();
        productsOf(c.productos).forEach((p) => sc.mount(list, ProductCard, { p, mini: true }));
        const send = mainWaHref(kitMessage(c));
        return bot(h('p', { class: 'msg__p', 'data-k': 'agente.respCaso' }, RA('respCaso')), h('p', { class: 'msg__title' }, R(c.titulo)), list, waBtn(send, RK('productos.kit.enviar')));
      }
      case 'servicios':
        return bot(
          h('p', { class: 'msg__p', 'data-k': 'agente.respServicios' }, RA('respServicios')),
          h('ul', { class: 'msg__links' }, STATE.servicios.map((s) => h('li', null, h('a', { class: 'msg__link', href: serviceHref(s.id) }, R(s.nombre)))))
        );
      case 'gerente':
        return bot(
          h('p', { class: 'msg__p', 'data-k': 'agente.respGerente' }, RA('respGerente')),
          h(
            'ul',
            { class: 'msg__mgrs' },
            STATE.contacto.gerentes.map((g) =>
              h('li', null, h('span', { class: 'msg__mgr' }, R(managerName(g))), waBtn(waHref(g.wa, generalMsg()), RU('whatsapp')))
            )
          )
        );
      case 'precio':
        return bot(h('p', { class: 'msg__p', 'data-k': 'agente.respPrecio' }, RA('respPrecio')), waBtn(mainWaHref(generalMsg()), RU('escribirWA')));
      case 'noentiendo':
        return bot(h('p', { class: 'msg__p', 'data-k': 'agente.respNoEntiendo' }, RA('respNoEntiendo')), waBtn(mainWaHref(plainText(kv('ui', 'mensajeAgente'), { texto: e.text })), RU('escribirWA')));
      default:
        return bot();
    }
  }
  function renderLog() {
    if (!log) return;
    fill(log, entries.map(entryEl), typing && h('div', { class: 'msg msg--bot msg--typing', 'aria-hidden': 'true' }, avatar('msg__av'), h('div', { class: 'msg__b' }, h('i'), h('i'), h('i'))));
    log.scrollTop = log.scrollHeight;
  }
  /** Antes de cada respuesta, 3 puntos de "escribiendo" durante 600 ms (0 ms con movimiento reducido). */
  function ask(intent, userText) {
    entries.push({ type: 'user', text: userText });
    typing = true;
    renderLog();
    clearTimeout(typingTimer);
    typingTimer = setTimeout(
      () => {
        typing = false;
        entries.push(intent);
        renderLog();
      },
      isReduced() ? 0 : 600
    );
  }
  function submit(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) {
      // Enviar con el campo vacío no se queda mudo (regla 5): marca el campo y le devuelve el foco
      input.setAttribute('aria-invalid', 'true');
      input.focus({ preventScroll: true });
      return;
    }
    input.removeAttribute('aria-invalid');
    input.value = '';
    ask(agentIntent(text), text);
  }
  function build() {
    input = h('input', { class: 'agent__input', type: 'text', autocomplete: 'off', placeholder: AG('placeholder'), 'aria-label': AG('placeholder') });
    input.addEventListener('input', () => input.removeAttribute('aria-invalid'));
    log = h('div', { class: 'agent__log', role: 'log', 'aria-live': 'polite' });
    const form = h('form', { class: 'agent__form', onSubmit: submit }, input, h('button', { class: 'agent__send', type: 'submit', 'aria-label': U('preguntar') }, '↑'));
    root = h(
      'div',
      { class: 'agent', hidden: '', role: 'dialog', 'aria-modal': 'true', 'aria-label': AG('nombre') },
      h(
        'header',
        { class: 'agent__head' },
        h('div', { class: 'agent__id' }, avatar('agent__av--head'), h('div', null, h('div', { class: 'agent__name', 'data-k': 'agente.nombre' }, RA('nombre')), h('div', { class: 'agent__demo', 'data-k': 'agente.etiquetaDemo' }, RA('etiquetaDemo')))),
        h('button', { class: 'agent__x', type: 'button', 'aria-label': U('cerrar'), onClick: close }, '✕')
      ),
      log,
      form
    );
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
      }
    });
    backdrop = h('div', { class: 'agent-backdrop', hidden: '', onClick: () => close() });
    $('#overlays').append(backdrop, root);
  }
  /** Repinta textos del encabezado y la conversación (cambios del panel, cambio de idioma). */
  function refresh() {
    if (!root) return;
    root.setAttribute('aria-label', AG('nombre'));
    $('.agent__av--head', root).replaceWith(avatar('agent__av--head')); // la imagen de BIOOMY puede haber cambiado en el panel
    $('.agent__name', root).replaceChildren(RA('nombre'));
    $('.agent__demo', root).replaceChildren(RA('etiquetaDemo'));
    input.placeholder = AG('placeholder');
    input.setAttribute('aria-label', AG('placeholder'));
    $('.agent__send', root).setAttribute('aria-label', U('preguntar'));
    $('.agent__x', root).setAttribute('aria-label', U('cerrar'));
    renderLog();
  }
  function open(opts) {
    if (!root) build();
    if (isOpen) return;
    isOpen = true;
    clearTimeout(timer);
    refresh();
    root.hidden = false;
    backdrop.hidden = false;
    void root.offsetWidth;
    root.classList.add('is-open');
    backdrop.classList.add('is-open');
    Bus.emit('agent', true);
    if (opts && opts.focus === false) return; // el panel lo abre para mostrar un cambio sin quitarle el foco a lo que se edita
    release = trapFocus(root, { onEscape: close, restore: false }); // al cerrar, el foco vuelve al botón (close)
    setTimeout(() => isOpen && input.focus({ preventScroll: true }), 30);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    if (release) release();
    release = null;
    root.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    Bus.emit('agent', false);
    clearTimeout(timer);
    timer = setTimeout(() => ((root.hidden = true), (backdrop.hidden = true)), isReduced() ? 150 : 300);
    const fab = $('.agent-fab');
    fab && fab.focus({ preventScroll: true });
  }
  // Un enlace interno dentro del chat (detalle de producto o servicio) cierra el chat y navega
  document.addEventListener('click', (e) => {
    if (isOpen && root && e.target.closest && e.target.closest('.agent a[href^="#/"]')) close();
  });
  Bus.on('lang', refresh);
  Bus.on('repaint', refresh);
  return { open, close, toggle: () => (isOpen ? close() : open()), isOpen: () => isOpen, entries: () => entries };
})();

/* ---- ConfirmDialog: el ÚNICO diálogo de confirmación del panel (§6.1) ------------------------------------------------ */
/** opts: {title, text, warnings[], actionLabel, danger, requireWord, onConfirm}. "Cancelar" siempre está. */
function ConfirmDialog(opts) {
  const prev = document.activeElement;
  let error = null;
  const word = opts.requireWord ? h('input', { class: 'confirm__input', type: 'text', autocomplete: 'off', 'aria-label': opts.requireWord, 'data-f': 'confirm-word' }) : null;
  let release = null;
  const done = () => {
    release && release();
    root.remove();
    prev && prev.focus && document.contains(prev) && prev.focus({ preventScroll: true });
  };
  const go = h(
    'button',
    {
      class: 'confirm__btn confirm__btn--go' + (opts.danger ? ' is-danger' : ''),
      type: 'button',
      'data-act': 'confirm-go',
      onClick: () => {
        if (opts.requireWord && word.value.trim() !== opts.requireWord) {
          error.textContent = `Escribe ${opts.requireWord} para confirmar.`;
          word.setAttribute('aria-invalid', 'true');
          word.focus();
          return;
        }
        done();
        opts.onConfirm && opts.onConfirm();
      },
    },
    opts.actionLabel
  );
  error = h('p', { class: 'confirm__err', role: 'alert' });
  const box = h(
    'div',
    { class: 'confirm__box', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'confirm-title' },
    h('h2', { class: 'confirm__title', id: 'confirm-title' }, opts.title),
    h('p', { class: 'confirm__text' }, opts.text),
    opts.warnings && opts.warnings.length > 0 && h('ul', { class: 'confirm__warn' }, opts.warnings.map((w) => h('li', null, w))),
    word,
    error,
    h('div', { class: 'confirm__btns' }, h('button', { class: 'confirm__btn', type: 'button', 'data-act': 'confirm-cancel', onClick: done }, 'Cancelar'), go)
  );
  const root = h('div', { class: 'confirm' }, h('div', { class: 'confirm__backdrop', onClick: done }), box);
  $('#overlays').appendChild(root);
  release = trapFocus(box, { onEscape: done, restore: false });
  (word || go).focus({ preventScroll: true });
  return done;
}


/* ===== 47-cart-fx.js ===== */
/* 47-cart-fx.js — «Agregar al carrito» con viaje líquido hasta el carrito + aviso visible (CartNotice).
   2026-11-30: Simon eligió la opción B «Burbuja» entre tres (A Gota, C Corriente se borraron):
     la foto del producto se encierra en una burbuja de vidrio que vuela al carrito; el carrito tiembla como gelatina
     y salpica gotitas; la cifra cambia cuando la burbuja llega, no al hacer clic.
   Con movimiento reducido: no hay viaje; solo el aviso (opacidad) y el contador. */

const CFX_EASE_OUT_QUAD = 'cubic-bezier(0.5, 1, 0.89, 1)'; // subida: frena como un tiro parabólico (easings.net)
const CFX_EASE_IN_QUAD = 'cubic-bezier(0.11, 0, 0.5, 0)'; // caída: acelera por gravedad (easings.net); no es una entrada de UI

/** El último botón que la persona tocó: de ahí sale la animación (los botones de Agregar no pasan el evento al carrito). */
let cfxLastPress = null;
let cfxPrevCount = null; // cifra del carrito antes del clic: se muestra hasta que la burbuja llega
document.addEventListener('pointerdown', (e) => (cfxLastPress = e.target.closest && e.target.closest('button')), true);
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('button');
  if (b) cfxLastPress = b;
  try {
    cfxPrevCount = Cart.count();
  } catch {
    cfxPrevCount = null;
  }
}, true);

/** El carrito que se ve ahora: el del encabezado (≥ 900 px) o el de la barra de abajo (celular). */
function cartFxTarget() {
  return $$('.hdr__cart, .mbar__cart').find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).visibility !== 'hidden';
  });
}
const cfxCenter = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, r };
};
/** La foto del producto más cercana al botón (tarjeta, ficha o ventana de detalle). */
function cartFxSourceImg(btn) {
  const box = btn && btn.closest('.tcard, .pcard, .rcard, .detail, .modal, article, section');
  const img = box && $$('img', box).find((i) => i.naturalWidth && i.getBoundingClientRect().width > 20);
  return img || null;
}

/* ---- Viaje en arco: X lineal + Y con subida que frena y caída que acelera = parábola de verdad ---------------- */
function cfxFly(visual, from, to, o) {
  const wx = h('div', { class: 'cfx-x', 'aria-hidden': 'true' });
  const wy = h('div', { class: 'cfx-y' });
  wy.append(visual);
  wx.append(wy);
  document.body.append(wx);
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const dur = o.dur || clamp(400 + dist * 0.3, 480, 760);
  const timing = { duration: dur, fill: 'both' };
  const peak = Math.min(from.y, to.y) - clamp(dist * 0.18, 36, 110);
  let k = 0.55;
  wx.animate([{ transform: `translateX(${from.x}px)` }, { transform: `translateX(${to.x}px)` }], { ...timing, easing: 'linear' });
  if (peak < 24) {
    // El carrito está pegado arriba (escritorio): no hay sitio para un arco por encima sin salirse de la pantalla.
    // Curva en «J»: sube rápido y frena justo en el carrito mientras avanza de lado.
    wy.animate([{ transform: `translateY(${from.y}px)` }, { transform: `translateY(${to.y}px)` }], { ...timing, easing: CFX_EASE_OUT_QUAD });
  } else {
    const rise = from.y - peak;
    const fall = to.y - peak;
    k = clamp(rise / (rise + fall), 0.22, 0.62);
    wy.animate(
      [
        { transform: `translateY(${from.y}px)`, easing: CFX_EASE_OUT_QUAD },
        { transform: `translateY(${peak}px)`, offset: k, easing: CFX_EASE_IN_QUAD },
        { transform: `translateY(${to.y}px)` },
      ],
      timing
    );
  }
  if (o.frames) visual.animate(o.frames(k), timing);
  setTimeout(() => wx.remove(), dur + 40);
  return dur;
}

/* ---- Llegada al carrito ------------------------------------------------------------------------------------- */
/** Gelatina: el carrito se aplasta al recibir la burbuja y vuelve con un par de rebotes cortos. */
function cfxJelly(host) {
  host.getAnimations().filter((a) => a.id === 'cfx-jelly').forEach((a) => a.cancel());
  const a = host.animate(
    [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.14, 0.86)' }, { transform: 'scale(0.94, 1.07)' }, { transform: 'scale(1.03, 0.98)' }, { transform: 'scale(1, 1)' }],
    { duration: 520, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
  );
  a.id = 'cfx-jelly';
}
/** Salpicadura: 7 gotitas salen del carrito hacia arriba y a los lados, y caen un poco. */
function cfxSplash(host) {
  const { x, y, r } = cfxCenter(host);
  for (let i = 0; i < 7; i++) {
    const ang = (-160 + (140 / 6) * i) * (Math.PI / 180); // abanico hacia arriba
    const d = r.height * 0.55 + 14 + (i % 2) * 8;
    const dot = h('span', { class: 'cfx-dot', 'aria-hidden': 'true', style: { left: x + 'px', top: y + 'px' } });
    document.body.append(dot);
    const dx = Math.cos(ang) * (r.width * 0.5 + d * 0.5);
    const dy = Math.sin(ang) * d;
    dot.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.6)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.8}px), calc(-50% + ${dy}px)) scale(1)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 10}px)) scale(0.4)`, opacity: 0 },
      ],
      { duration: 460 + (i % 3) * 40, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
    ).onfinish = () => dot.remove();
  }
}

/** Burbuja de vidrio con la foto del producto: nace del tamaño de la foto, vuela y se encoge al entrar. */
function cartFxBubble(from, host, btn) {
  const t = cfxCenter(host);
  const img = cartFxSourceImg(btn);
  const S = 76;
  const bub = h('span', { class: 'cfx-bubble', style: { width: S + 'px', height: S + 'px' } });
  if (img) bub.append(h('img', { src: img.currentSrc || img.src, alt: '' }));
  else bub.append(svgIcon(CART_GLYPH, 'cfx-bubble__ico'));
  let start = from;
  let s0 = 0.4;
  if (img) {
    const c = cfxCenter(img);
    start = { x: c.x, y: c.y };
    s0 = clamp(Math.min(c.r.width, c.r.height) / S, 0.6, 3.2);
  }
  const dur = cfxFly(bub, start, t, {
    dur: clamp(460 + Math.hypot(t.x - start.x, t.y - start.y) * 0.3, 560, 820),
    frames: (k) => [
      { transform: `translate(-50%, -50%) scale(${s0})`, borderRadius: '18%', opacity: 0.4 },
      { transform: 'translate(-50%, -50%) scale(1.06)', borderRadius: '50%', opacity: 1, offset: 0.2 },
      { transform: 'translate(-50%, -50%) scale(0.95)', borderRadius: '50%', opacity: 1, offset: k },
      { transform: 'translate(-50%, -50%) scale(0.36)', borderRadius: '50%', opacity: 0.9, offset: 0.94 },
      { transform: 'translate(-50%, -50%) scale(0.3)', borderRadius: '50%', opacity: 0 },
    ],
  });
  setTimeout(() => {
    cfxJelly(host);
    cfxSplash(host);
    updateCartCounts(); // ahora sí cambia la cifra
    bumpCartCounts();
  }, dur - 50);
  return dur;
}

/* ---- Aviso visible: tarjeta de vidrio junto al carrito, con la foto, el nombre y «Ver carrito» -------------- */
const CartNotice = (() => {
  let el = null;
  let timer = null;
  /** Un clic en cualquier otra parte de la página cierra el aviso (pedido de Simon, 2026-11-30). En fase de captura
      para que también cuente aunque el elemento tocado detenga el evento. */
  function onOutside(e) {
    if (el && !el.contains(e.target)) close();
  }
  function close() {
    if (!el) return;
    document.removeEventListener('click', onOutside, true);
    const out = el;
    el = null;
    out.classList.add('is-out');
    setTimeout(() => out.remove(), isReduced() ? 150 : 200);
  }
  function place(node) {
    const cart = $('.hdr__cart');
    const r = cart && cart.getBoundingClientRect();
    if (r && r.width && innerWidth >= 900) {
      node.style.setProperty('--cn-top', Math.max(12, r.bottom + 12) + 'px');
      node.style.setProperty('--cn-right', Math.max(12, innerWidth - r.right) + 'px');
    }
  }
  function restartTimer() {
    if (timer) timer.remove();
    timer = h('span', { class: 'cnote__timer', 'aria-hidden': 'true' });
    timer.addEventListener('animationend', close);
    el.append(timer);
  }
  function show({ ids, qty, kit }) {
    const ps = ids.map(productById).filter(Boolean);
    const first = ps[0];
    const name = ps.map(productName).join(' + ');
    const thumb = h('span', { class: 'cnote__thumb' }, first && first.img ? prodImg(first.img, '') : svgIcon(CART_GLYPH, 'cnote__ico'));
    const body = h(
      'span',
      { class: 'cnote__txt' },
      h('span', { class: 'cnote__t' }, svgIcon('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>', 'cnote__ok'), U('agregado')),
      h('span', { class: 'cnote__n' }, name + (qty > 1 ? ' × ' + qty : '') + (kit ? ' · Kit' : ''))
    );
    const go = h('button', { class: 'btn btn-navy btn-sm liquid cnote__go', type: 'button', onClick: () => (close(), CartUI.open()) }, RU('verCarrito'));
    const x = h('button', { class: 'cnote__x', type: 'button', 'aria-label': U('cerrar'), onClick: close }, '×');
    const fresh = h('div', { class: 'cnote', role: 'status' }, thumb, body, go, x);
    if (el) {
      // ya había un aviso: se cambia el contenido sin volver a entrar y la foto da un saltito
      el.replaceChildren(...fresh.childNodes);
      place(el);
      animateEl($('.cnote__thumb', el), [{ transform: 'scale(0.86)' }, { transform: 'scale(1)' }], { duration: 220, easing: EASE_OUT });
    } else {
      el = fresh;
      place(el);
      document.body.append(el);
      document.addEventListener('click', onOutside, true);
    }
    restartTimer();
  }
  return { show, close };
})();

/** Lo llama CartUI al agregar. */
function cartFeedback(info) {
  const btn = cfxLastPress && document.contains(cfxLastPress) ? cfxLastPress : null;
  const host = cartFxTarget();
  if (isReduced() || !btn || !host) {
    updateCartCounts();
    bumpCartCounts();
    CartNotice.show(info);
    return;
  }
  const from = cfxCenter(btn);
  if (cfxPrevCount != null)
    $$('.cart-count').forEach((el) => {
      el.textContent = String(cfxPrevCount);
      el.hidden = cfxPrevCount === 0;
    });
  const dur = cartFxBubble(from, host, btn);
  setTimeout(() => CartNotice.show(info), Math.max(0, dur - 60));
}


/* ===== 48-svc-map.js ===== */
/* 48-svc-map.js — ServiceMap (v11, opción B de Simon): «Lo que hacemos en sitio» es el recorrido del agua, de la casa a la llave limpia.
   Un tubo (el conector de la opción A, con el degradado de sucio a limpio de la B) une los vectores de los servicios. Al entrar en pantalla
   el agua lo llena una vez en 3,5 s y cada pieza se enciende cuando llega. Debajo, los servicios en cuadros numerados en el orden del
   recorrido: al pasar el puntero (o enfocar) el título sube a la fila de arriba y el clic abre la página del servicio. Con dedo, el primer
   toque elige y el segundo (o «Ver detalle») abre. En celular el diagrama es más ancho que la pantalla y se desplaza hasta la pieza elegida.
   Los servicios son editables: uno sin lugar en el diagrama solo tiene su cuadro; uno borrado deja de dibujarse. El marcado del diagrama es
   constante (nunca lleva datos del usuario). Movimiento reducido o repintado: el tubo ya lleno y todo quieto. */

const SVC_MAP_K = 2.1; // escala de los vectores de 48 × 48
const SVC_MAP_MS = 3500;
const SVC_MAP_END = 790; // largo del recorrido; la asesoría no está sobre el tubo y se enciende al final
/* En el orden del agua. x, y: esquina del vector. b: dónde va el número. c: color de la pieza cuando le llega el agua. at: largo del tubo al que llega. */
const SVC_MAP_STOPS = [
  { id: 'redes', x: 150, y: 176, b: [150, 176], c: '#c2ae78', at: 170 },
  { id: 'trampas', x: 300, y: 130.9, b: [308, 160], c: '#b4b07c', at: 278 },
  { id: 'pozos', x: 460, y: 124.8, b: [478, 162], c: '#a2b488', at: 355 },
  { id: 'ptar', x: 658, y: 50, b: [622, 54], c: '#84c0b4', at: 535 },
  { id: 'componentes', x: 829.6, y: 39.6, b: [848, 56], c: '#78c4c8', at: 595 },
  { id: 'caracterizacion', x: 964, y: 13, b: [1014, 30], c: '#88d6dc', at: 675 },
  { id: 'potable', x: 1070, y: 57.5, b: [1074, 76], c: '#9fe3ea', at: 753 },
  { id: 'asesoria', x: 390, y: 24, b: [418, 36], c: '#e8ecff', at: 790 },
  // 2026-11-25 (Simon): servicio 9, red contra incendios. No va sobre el tubo de aguas: es un hidrante de pie junto a la casa
  { id: 'incendios', x: 176, y: 59.7, b: [186, 70], c: '#f0a08c', at: 790 }, // la base del hidrante (y 43 del vector) toca el suelo (150)
];
const SVC_MAP_SEGS = ['M80 146V196H308', 'M397 196H474', 'M546 196H586V90H620', 'M700 90H716', 'M796 90H840', 'M920 90H1078'];
/* El vector de la PTAR se ve desde arriba y el diagrama es un corte de lado: aquí son los mismos dos tanques, de lado */
const SVC_MAP_PTAR =
  '<rect class="smap__hit" x="612" y="44" width="192" height="110"/><path d="M620 150V58a6 6 0 0 1 6-6h68a6 6 0 0 1 6 6v92"/><path d="M716 150V58a6 6 0 0 1 6-6h68a6 6 0 0 1 6 6v92"/><path d="M630 76q6.5-6 13 0t13 0 13 0 13 0 8 0"/><path d="M726 76q6.5-6 13 0t13 0 13 0 13 0 8 0"/><circle class="smap__bub" cx="646" cy="140" r="2.6" style="--dl:0s"/><circle class="smap__bub" cx="672" cy="142" r="2" style="--dl:1s"/><circle class="smap__bub" cx="744" cy="141" r="2.6" style="--dl:.5s"/><circle class="smap__bub" cx="770" cy="143" r="2" style="--dl:1.6s"/>';
const SVC_MAP_ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v11M3.5 8.5 8 13l4.5-4.5"/></svg>';

function svcMapPiece(stop, s) {
  const key = svcIconKeyOf(s.icono) || 'gota';
  if (stop.id === 'ptar' && key === 'ptar') return SVC_MAP_PTAR;
  const body = SVC_ICONS[key].replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace('<path d="M36.93', '<path class="smap__gear" d="M36.93');
  return `<g transform="translate(${stop.x} ${stop.y}) scale(${SVC_MAP_K})"><rect class="smap__hit" width="48" height="48"/>${body}</g>`;
}
function svcMapSvg(stops, pieces) {
  const paths = (cls, extra) => SVC_MAP_SEGS.map((d) => `<path class="${cls}" d="${d}"${extra || ''}/>`).join('');
  return `<svg viewBox="0 -24 1200 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="smapW" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="1090" y2="0"><stop offset="0" stop-color="#9c8a55"/><stop offset=".42" stop-color="#8b9a6a"/><stop offset=".72" stop-color="#6fc0c8"/><stop offset="1" stop-color="#9fe3ea"/></linearGradient>
      <linearGradient id="smapS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1230" stop-opacity=".7"/><stop offset="1" stop-color="#0e1230" stop-opacity="0"/></linearGradient>
      <mask id="smapM" maskUnits="userSpaceOnUse" x="0" y="-24" width="1200" height="320">${paths('smap__reach')}</mask>
    </defs>
    <rect fill="url(#smapS)" x="0" y="150" width="1200" height="146"/>
    <path class="smap__line" d="M0 150H1200"/>
    <path class="smap__house" d="M34 150V96l46-36 46 36v54M64 150v-28h32v28"/>
    ${stops.some((x) => x.id === 'asesoria') ? '<path class="smap__line" d="M441 116V150"/>' : ''}
    ${paths('smap__pipe')}${paths('smap__water', ' stroke="url(#smapW)"')}<g mask="url(#smapM)">${paths('smap__glint')}</g>
    ${pieces.map((p, i) => `<g class="smap__v" style="--c:${stops[i].c}">${p}</g>`).join('')}
    ${stops.map((x, i) => `<g class="smap__b" transform="translate(${x.b[0]} ${x.b[1]})"><circle class="smap__ring" r="15"/><circle class="smap__dot" r="14"/><text>${i + 1}</text></g>`).join('')}
  </svg>`;
}

/** ServiceMap(container, {list, instant}) → destroy. */
function ServiceMap(container, props) {
  const sc = Scope();
  const still = isReduced() || props.instant;
  const byId = new Map(props.list.map((s) => [s.id, s]));
  const stops = SVC_MAP_STOPS.filter((x) => byId.has(x.id));
  const onMap = new Set(stops.map((x) => x.id));
  const items = stops.map((x) => byId.get(x.id)).concat(props.list.filter((s) => !onMap.has(s.id)));
  const svg = svgIcon(svcMapSvg(stops, stops.map((x) => svcMapPiece(x, byId.get(x.id)))), 'smap__svg');
  const view = h('div', { class: 'smap__view' }, svg);
  const tip = h('div', { class: 'smap__tip' }, h('span', { 'data-k': 'servicios.lista.tip' }, RK('servicios.lista.tip')), svgIcon(SVC_MAP_ARROW, 'smap__arrow'));
  const infos = items.map((s) =>
    h(
      'div',
      { class: 'smap__info', 'aria-hidden': 'true' },
      h('div', { class: 'smap__name' }, R(s.nombre)),
      h('div', { class: 'smap__hook' }, R(s.gancho)),
      h('a', { class: 'smap__more', href: serviceHref(s.id) }, RU('verDetalle'), h('span', { 'aria-hidden': 'true' }, ' →'))
    )
  );
  const squares = items.map((s, i) =>
    h(
      'a',
      { class: 'svc smap__sq', href: serviceHref(s.id), 'data-id': s.id, 'data-k': 'servicios.' + s.id },
      h('b', { class: 'smap__n', 'aria-hidden': 'true' }, String(i + 1)),
      h('span', { class: 'smap__ico' }, svcIconEl(s)),
      h('span', { class: 'svc__t sr-only' }, R(s.nombre))
    )
  );
  const root = h(
    'div',
    { class: 'smap' + (still ? ' is-full' : ''), 'data-k': 'servicios', style: { '--n': String(Math.min(9, items.length)) } },
    view,
    h('div', { class: 'smap__title' }, tip, infos),
    h('div', { class: 'smap__row' }, squares)
  );
  container.appendChild(root);
  pauseOffscreen(sc, root);
  const pieces = $$('.smap__v', svg);
  const badges = $$('.smap__b', svg);
  const lit = (i) => [squares[i], pieces[i], badges[i]].filter(Boolean);

  /* En celular el diagrama es más ancho que la pantalla: lo centra en x (coordenadas del diagrama) */
  let panX = 0;
  const pan = (x) => {
    panX = x;
    const w = svg.getBoundingClientRect().width;
    const vw = view.clientWidth;
    svg.style.transform = w <= vw + 1 ? '' : `translate3d(${clamp(vw / 2 - x * (w / 1200), vw - w, 0)}px,0,0)`;
  };
  const ro = new ResizeObserver(() => pan(panX));
  ro.observe(view);
  sc.add(() => ro.disconnect());

  let act = -1;
  function setAct(i) {
    if (i === act) return;
    if (act >= 0) lit(act).forEach((e) => e.classList.remove('is-act'));
    act = i;
    tip.classList.toggle('is-off', i >= 0);
    infos.forEach((e, k) => {
      e.classList.toggle('is-on', k === i);
      e.setAttribute('aria-hidden', String(k !== i));
    });
    if (i < 0) return;
    lit(i).forEach((e) => e.classList.add('is-act'));
    if (stops[i]) pan(stops[i].b[0] + 50);
  }
  const touch = () => matchMedia('(hover: none)').matches;
  let leaving = 0;
  sc.add(() => clearTimeout(leaving));
  const enter = (i) => {
    clearTimeout(leaving);
    setAct(i);
  };
  // al pasar de un cuadro al siguiente el título no parpadea: se limpia solo si el puntero de verdad salió
  const leave = () => {
    if (!touch()) leaving = setTimeout(() => setAct(-1), 140);
  };
  items.forEach((s, i) => {
    lit(i).forEach((e) => {
      sc.on(e, 'pointerenter', (ev) => ev.pointerType !== 'touch' && enter(i));
      sc.on(e, 'pointerleave', (ev) => ev.pointerType !== 'touch' && leave());
    });
    sc.on(squares[i], 'focus', () => enter(i));
    sc.on(squares[i], 'blur', leave);
    sc.on(squares[i], 'click', (ev) => {
      if (touch() && act !== i) {
        ev.preventDefault();
        enter(i);
      }
    });
    [pieces[i], badges[i]].forEach((e) => e && sc.on(e, 'click', () => (touch() ? enter(i) : (location.hash = serviceHref(s.id)))));
  });

  /* El agua llena el tubo una vez y cada pieza se enciende al llegar */
  const lightAll = () => items.forEach((_, i) => lit(i).forEach((e) => e.classList.add('is-on')));
  if (still) lightAll();
  else {
    let raf = 0;
    sc.add(() => cancelAnimationFrame(raf));
    const waters = $$('.smap__water', svg);
    const reach = $$('.smap__reach', svg);
    const run = () => {
      const lens = waters.map((w) => w.getTotalLength());
      waters.concat(reach).forEach((p, i) => {
        const l = lens[i % lens.length];
        p.style.strokeDasharray = `${l} ${l}`;
        p.style.strokeDashoffset = l;
      });
      let t0 = 0;
      const step = (now) => {
        t0 = t0 || now;
        const p = clamp((now - t0) / SVC_MAP_MS, 0, 1);
        const len = p * SVC_MAP_END;
        let acc = 0;
        let head = 80;
        waters.forEach((w, i) => {
          const f = clamp(len - acc, 0, lens[i]);
          w.style.strokeDashoffset = reach[i].style.strokeDashoffset = lens[i] - f;
          if (f > 0) head = w.getPointAtLength(f).x;
          acc += lens[i];
        });
        stops.forEach((x, i) => len >= x.at - 1 && lit(i).forEach((e) => e.classList.add('is-on')));
        if (act < 0) pan(head);
        if (p < 1) raf = requestAnimationFrame(step);
        else lightAll();
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        run();
      },
      { threshold: 0.35 }
    );
    io.observe(view);
    sc.add(() => io.disconnect());
  }
  return () => {
    sc.destroy();
    root.remove();
  };
}


/* ===== 49-metaballs.js ===== */
/* 49-metaballs.js — Meta Balls del hero del Inicio (opción V5 «Membrana», elegida por Simon el 2026-11-11).
   Porte de ReactBits MetaBalls a WebGL plano (sin React ni OGL), traído de opciones-hero/hero-fx.js con solo lo que usa V5.
     sc.mount(seccion, MetaBalls, props) → destroy
   Inserta un <canvas class="hero__meta"> como PRIMER hijo de `seccion` (position: relative; el contenido va en z-index ≥ 2).
   · Las bolas vagan al azar por todo el hero (sin órbita) y un empuje suave las saca de la elipse del texto (`clear`).
   · Ondas tenues (curvas de nivel del mismo campo) salen de los cuerpos (`rings`).
   · Una burbuja de `cursorPx` px sigue al puntero; sin puntero (o en celular) vaga sola.
   · Se pausa fuera de pantalla. Movimiento reducido (isReduced()): un cuadro quieto, sin bucle de dibujo.
   · Sin WebGL, o si el shader no compila, no pinta nada: queda el fondo CSS del hero. Nunca tumba la página. */
const MB_FRAG = `precision highp float;
uniform vec2 uRes;uniform float uTime;
uniform vec3 uB[16];uniform int uN;uniform vec3 uC1,uC2,uC3;uniform float uGlow,uRings;
void main(){
  float px=1./min(uRes.x,uRes.y);
  vec2 p=(gl_FragCoord.xy-.5*uRes)*px;
  float f=0.;vec2 g=vec2(0.);
  for(int i=0;i<16;i++){
    if(i>=uN)break;
    vec2 d=p-uB[i].xy;float r2=uB[i].z*uB[i].z;float q=dot(d,d)+1e-5;
    f+=r2/q;g-=2.*r2*d/(q*q);
  }
  float gm=length(g)+1e-5;
  // cuerpo con volumen falso (normal a partir del gradiente del campo), filo y brillo
  float a=clamp((f-1.)/(gm*px*1.5)+.5,0.,1.);
  float t=clamp((f-1.)/.9,0.,1.);
  vec3 n=normalize(vec3(-g/gm*(1.-t),.25+t));
  float spec=pow(max(dot(n,normalize(vec3(-.35,.55,.75))),0.),28.);
  vec3 col=mix(uC1,uC2,clamp(smoothstep(0.,1.,t)+p.y*.25,0.,1.));
  col+=uC3*(pow(1.-t,3.)*.55+spec*.6);
  float halo=uGlow*pow(smoothstep(.4,1.,f),2.)*(1.-a);
  // ondas: curvas de nivel que se desplazan; se apagan donde se aprietan (sin moaré)
  float v=log(f+1e-4)*3.-uTime*.15;
  float gv=3.*gm/(f+1e-4)*px;
  float s=fract(v);
  float ln=(1.-smoothstep(.6,1.6,min(s,1.-s)/max(gv,1e-5)))*(1.-smoothstep(.25,.5,gv))*smoothstep(.01,.12,f)*(1.-a)*uRings;
  gl_FragColor=vec4(col*a+uC3*halo+uC1*ln,a+halo*.6+ln);
}`;

let MB_SEEDS = null; // se sortean una vez por carga: al repintar (panel, idioma) las bolas no saltan de sitio

function MetaBalls(container, props) {
  const o = Object.assign(
    {
      count: 13, // máx. 15 (+1 del cursor)
      size: 0.05, // radio medio, en fracción del lado corto
      cursorPx: 15, // diámetro de la burbuja del cursor
      follow: 0.2,
      reachY: 1, // cuánto del alto recorren las bolas (1 = todo, como en el hero; < 1 las aleja de los bordes de arriba y abajo)
      speed: 0.64, // ritmo aprobado por Simon (−25 % y luego −15 %)
      glow: 0.22,
      rings: 0.3,
      clear: (asp) => (asp > 1 ? [0.68, 0.62] : [1.05, 0.46]), // elipse del texto, en fracción del medio ancho/alto
      c1: [0.44, 0.75, 0.78], // filo: teal
      c2: [0.17, 0.18, 0.51], // cuerpo: navy
      c3: [0.5, 0.82, 0.88] // brillo
    },
    props
  );
  const canvas = h('canvas', { class: 'hero__meta', 'aria-hidden': 'true' });
  container.prepend(canvas);
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return () => canvas.remove();

  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : (console.error('MetaBalls: ' + gl.getShaderInfoLog(s)), null);
  };
  const vs = sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  const fs = sh(gl.FRAGMENT_SHADER, MB_FRAG);
  if (!vs || !fs) return () => canvas.remove();
  const pr = gl.createProgram();
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  const u = (n) => (U[n] ??= gl.getUniformLocation(pr, n));
  gl.uniform3fv(u('uC1'), o.c1);
  gl.uniform3fv(u('uC2'), o.c2);
  gl.uniform3fv(u('uC3'), o.c3);
  gl.uniform1f(u('uGlow'), o.glow);
  gl.uniform1f(u('uRings'), o.rings);

  const TAU = Math.PI * 2;
  const R = Math.random;
  MB_SEEDS ??= Array.from({ length: 15 }, () => ({ a: R() * TAU, ph: R() * TAU, s: 0.12 + R() * 0.3, r: 0.6 + R() * 0.9, hx: R() * 2 - 1, hy: R() * 2 - 1 }));
  const balls = MB_SEEDS.slice(0, Math.min(o.count, 15));
  const data = new Float32Array(48);

  const ptr = { x: 0, y: 0, on: false };
  const move = (e) => {
    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.on = true;
  };
  const leave = () => (ptr.on = false);
  container.addEventListener('pointermove', move);
  container.addEventListener('pointerleave', leave);

  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  const dpr = Math.min(devicePixelRatio || 1, 1.5); // tope: el shader corre por píxel
  let cx = 0,
    cy = 0,
    drawn = false,
    t = 40, // cuadro que se ve con movimiento reducido
    raf = 0;
  const frame = (ms) => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const w = Math.round(canvas.clientWidth * dpr);
    const hgt = Math.round(canvas.clientHeight * dpr);
    if (!w || !hgt) return;
    const resized = canvas.width !== w || canvas.height !== hgt;
    if (resized) {
      canvas.width = w;
      canvas.height = hgt;
      gl.viewport(0, 0, w, hgt);
    }
    const still = isReduced();
    if (still && drawn && !resized) return;
    if (!still) t = (ms / 1000) * o.speed;
    const asp = w / hgt;
    const hx = Math.max(asp, 1) / 2;
    const hy = Math.max(1 / asp, 1) / 2;
    const [ex, ey] = o.clear(asp);
    balls.forEach((b, i) => {
      // deriva: dos ondas de frecuencias distintas por eje alrededor de un punto al azar; no hay centro común
      const k = t * b.s * 0.45;
      const x = hx * (b.hx * 0.8 + 0.3 * Math.sin(k + b.a) + 0.18 * Math.sin(k * 1.9 + b.ph));
      const y = hy * o.reachY * (b.hy * 0.8 + 0.3 * Math.sin(k * 1.3 + b.ph) + 0.18 * Math.cos(k * 2.3 + b.a));
      // empuje suave hacia fuera de la elipse del texto: lejos no cambia nada, dentro la bola resbala por el borde
      const nx = x / (hx * ex);
      const ny = y / (hy * ey);
      const d = Math.hypot(nx, ny) || 1e-3;
      const push = Math.pow(d ** 4 + 1, 0.25) / d;
      data[i * 3] = x * push;
      data[i * 3 + 1] = y * push;
      data[i * 3 + 2] = o.size * b.r * (1 + 0.12 * Math.sin(t * 0.9 + b.ph));
    });
    let tx = Math.cos(t * 0.4) * 0.27;
    let ty = Math.sin(t * 0.55) * 0.18;
    const m = Math.min(canvas.clientWidth, canvas.clientHeight);
    if (ptr.on) {
      const r = canvas.getBoundingClientRect();
      tx = (ptr.x - r.left - r.width / 2) / m;
      ty = -(ptr.y - r.top - r.height / 2) / m;
    }
    cx += (tx - cx) * o.follow;
    cy += (ty - cy) * o.follow;
    data.set([cx, cy, o.cursorPx / 2 / m], balls.length * 3);
    gl.uniform2f(u('uRes'), w, hgt);
    gl.uniform1f(u('uTime'), t);
    gl.uniform3fv(u('uB'), data);
    gl.uniform1i(u('uN'), balls.length + 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    drawn = true;
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    container.removeEventListener('pointermove', move);
    container.removeEventListener('pointerleave', leave);
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // los navegadores limitan los contextos WebGL vivos; se entra y sale del Inicio muchas veces
    canvas.remove();
  };
}


/* ===== 50-pages-home.js ===== */
/* 50-pages-home.js — helpers de sección y las vistas Inicio (§3.1 + v7 §2) y Servicios (§3.2 + v7 §3).
   Cada vista es `view(sc, ctx) → { title, dark, el }`. `dark` = la página empieza con un hero oscuro (§2.4). */

const wrapEl = (cls, ...kids) => h('div', { class: 'wrap' + (cls ? ' ' + cls : '') }, kids);
const section = (cls, ...kids) => h('section', { class: 'sec ' + cls }, wrapEl('', ...kids));
const kickerEl = (key, extra) => h('div', Object.assign({ class: 'kicker', 'data-k': key }, extra || {}), RK(key));
const h2El = (key, extra) => h('h2', Object.assign({ class: 'h2', 'data-k': key }, extra || {}), RK(key));
const subEl = (key, extra) => h('p', Object.assign({ class: 'sub', 'data-k': key }, extra || {}), RK(key));
const secHead = (kind, ...rest) => h('div', Object.assign({ class: 'sec__head' }, rv(0)), kickerEl(kind + '.k'), h2El(kind + '.t'), rest);
/** Título de pestaña: "BiomaOP · BIOOMA® — <parte>" (§1.3) */
const pageTitle = (part) => `${plainText(STATE.empresa.nombreEmpresa)} · ${plainText(STATE.empresa.nombreProductos)} — ${part}`;
const igProfileUrl = () => (/^[\w.]{1,40}$/.test(STATE.empresa.instagram) ? 'https://www.instagram.com/' + STATE.empresa.instagram + '/' : null);

/** Elementos con animación CSS continua: se pausan fuera de pantalla y con la pestaña oculta (§1.5). */
const ambient = (sc, el) => (pauseOffscreen(sc, el), el);

/* ============================= Inicio ============================= */
/** Tamaño de la carpeta (v7 §1.1): 1,25 en ≥ 900 px; 1,1 en 640–899 px; 1,25 en < 640 px si cabe (si no, el mayor que quepa con 16 px de margen).
 *  En «spread» el abanico abierto debe caber en el sitio (el panel empuja el sitio) sin salirse del viewport: se MIDE, no se supone.
 *  v8: en móvil (< 640 px) los papeles abiertos van en cuadrícula de 2 × 2 («grid») en lugar de franjas apiladas («stack»). */
const folderLayout = () => (innerWidth >= 640 ? 'spread' : 'grid');
const folderSizeFor = (count) => (block) => {
  const vw = innerWidth;
  const layout = folderLayout();
  const base = vw >= 900 ? 1.25 : vw >= 640 ? 1.1 : 1.25;
  const r = block.getBoundingClientRect();
  const site = $('#site').getBoundingClientRect();
  if (!r.width) return base; // aún sin maquetar: el ResizeObserver de Folder vuelve a medir
  const cx = r.left + r.width / 2;
  const availHalf = Math.min(cx - site.left, site.right - cx) - 16;
  const ext1 = FolderMath.openExtent(count, layout, 1).half;
  return clamp(Math.min(base, availHalf / ext1), 0.5, base);
};

/** Papeles de una carpeta (v7 §2.3): los ids de STATE.carpetas.<kind> en el ORDEN DEL CATÁLOGO, máx. 4; un producto oculto no se muestra. */
function folderPapers(kind) {
  const ids = (STATE.carpetas && STATE.carpetas[kind]) || [];
  const paper = (href, dataK, nameNode, art) => ({ href, dataK, content: h('span', { class: 'fpaper' }, h('b', { class: 'fpaper__t' }, nameNode), h('span', { class: 'fpaper__art' }, art)) });
  const list =
    kind === 'servicios'
      ? STATE.servicios
          .filter((s) => ids.includes(s.id))
          .slice(0, 4)
          .map((s) => paper(serviceHref(s.id), 'servicios.' + s.id, R(s.nombre), svcIconEl(s)))
      : visibleProducts()
          .filter((p) => ids.includes(p.id))
          .slice(0, 4)
          .map((p) => paper(productHref(p.id), 'productos.' + p.id, R(productName(p)), prodImg(p.img, '')));
  // Lista vacía: un papel-marcador con inicio.carpetas.vacio que no enlaza
  return list.length ? list : [paper(null, null, '', h('span', { 'data-k': 'inicio.carpetas.vacio' }, RK('inicio.carpetas.vacio')))];
}

function viewHome(sc, ctx) {
  const repaint = !!(ctx && ctx.repaint);
  const frag = document.createDocumentFragment();

  // I1 · Hero [B]: kicker, título y botones centrados; BIOOMY según ajustes.bioomyHero (derecha / izquierda / arriba / oculto)
  // v11: el titular es un carrusel de cuatro frases (2026-11-25, Simon: cada 5 s, antes 4); la primera conserva la entrada palabra por palabra
  const title = rotatingTitle(sc, { keys: [1, 2, 3, 4].map((n) => 'inicio.hero.frase' + n), cls: 'hero__title', every: 5000 });
  const firstPhrase = $('.rot__item', title);
  splitWords(firstPhrase);
  playSplit(sc, firstPhrase);
  const pos = BIOOMY_POS.includes(STATE.ajustes.bioomyHero) ? STATE.ajustes.bioomyHero : DEFAULTS.ajustes.bioomyHero;
  const bioomy =
    pos === 'oculto'
      ? null
      : ambient(sc, h('div', { class: 'hero__bioomy' + (repaint ? ' no-intro' : ''), 'data-k': 'imagenes.bioomyHero' }, imgEl(STATE.imagenes.bioomyHero, plainText(kv('textos', 'familia.equipo.bioomy')), 'hero__bioomy-img')));
  frag.append(
    h(
      'section',
      { class: 'hero hero--home sec--dark', 'data-bioomy': pos },
      wrapEl(
        'hero__in',
        h(
          'div',
          { class: 'hero__grid' },
          h(
            'div',
            { class: 'hero__text' },
            kickerEl('inicio.hero.kicker', { class: 'kicker hero__kicker' }),
            title,
            h(
              'div',
              { class: 'hero__cta' },
              // Los dos botones: mismo tamaño, mismo estilo, misma clase (regla 3). v9 §3.1: se llenan de líquido al pasar el puntero
              h('a', { class: 'btn btn-teal btn-lg liquid', href: '#/servicios', 'data-k': 'inicio.hero.ctaServicios' }, RK('inicio.hero.ctaServicios')),
              h('a', { class: 'btn btn-teal btn-lg liquid', href: '#/productos', 'data-k': 'inicio.hero.ctaProductos' }, RK('inicio.hero.ctaProductos'))
            ),
            // v9 §3.2: la píldora de scroll va centrada justo debajo de los dos botones (antes: abajo del hero y corrida 11 px)
            // 2026-11-25 (Simon): solo flechas — tres chevrons que una luz recorre hacia abajo; se va al bajar
            h('div', { class: 'hero__scroll', 'aria-hidden': 'true' }, h('i', { class: 'hero__chev' }), h('i', { class: 'hero__chev' }), h('i', { class: 'hero__chev' }))
          ),
          bioomy
        )
      )
    )
  );
  // Hero V5 «Membrana» (Simon, 2026-11-11): meta balls en vez de la foto de fondo, la aurora y el velo. Fondo, retícula y vidrio: 30-pages.css
  sc.mount($('.hero--home', frag), MetaBalls);
  // 2026-11-22 (Simon eligió la opción B «Llamado» + destello de cristal): las píldoras del hero invitan a hacer clic
  heroTease(sc, $$('.hero--home .hero__cta .liquid', frag));
  const cue = $('.hero__scroll', frag);
  const cueSync = () => cue.classList.toggle('is-gone', scrollY > 40);
  sc.on(window, 'scroll', cueSync, { passive: true });
  cueSync();

  // I2 · Cómo trabajamos (2026-11-21, A4 v1 «Historias»): fondo blanco con el mismo degradado de entrada y salida que la calculadora (.fx)
  const howSec = h('section', { class: 'sec fx sec--how' }, wrapEl('', secHead('inicio.como')));
  sc.mount($('.wrap', howSec), HowStories);
  // 2026-11-30 (Simon eligió «Blanco» entre color y blanco): la marquesina de clientes de Nosotros también aquí, sobre la parte
  // oscura del degradado que sigue al hero, sin tarjetas y con los logos en blanco. Nosotros conserva la suya con tarjetas.
  const logosHost = h('div', { class: 'hlogos' }, h('p', { class: 'kicker kicker--center hlogos__k', 'data-k': 'inicio.clientes.k' }, RK('inicio.clientes.k')));
  sc.mount(logosHost, Marquee, { clientes: STATE.clientes });
  howSec.prepend(logosHost);
  frag.append(howSec);

  // I2 · «Haz la cuenta» (2026-11-12): la calculadora corta. Reemplazó al producto o servicio destacado, que se quitó del sitio y del panel.
  // 2026-11-25 (Simon): difuminada con «Próximamente» hasta que la termine; no se borra. Para volver: quitar `fx--soon` y el aviso.
  const calcSec = h('section', { class: 'sec fx fx--end-light fx--soon' });
  sc.mount(calcSec, CalcHome, { repaint });
  const calcIn = $('.fx__in', calcSec);
  if (calcIn) {
    calcIn.inert = true;
    calcIn.setAttribute('aria-hidden', 'true');
  }
  calcSec.append(h('div', { class: 'fx__soon' }, h('p', { class: 'fx__soon-k', 'data-k': 'calc.footer' }, RK('calc.footer')), h('p', { class: 'fx__soon-t', 'data-k': 'inicio.calc.pronto' }, RK('inicio.calc.pronto'))));

  // 2026-11-25 (Simon): se quitó «Dos formas de resolverlo. Un mismo equipo.» (las dos carpetas) del Inicio.

  // 2026-11-21: «Dos formas» ya no lleva la franja de las calculadoras («¿Cuánto podrías ahorrar?»); el orden es Hero, Cómo trabajamos,
  // Dos formas, Calculadora (y el contacto al final, que no estaba en la lista de Simon y se conserva).
  frag.append(calcSec);

  // I8 · Contacto («Habla con nosotros»)
  const contactHost = h('div');
  sc.mount(contactHost, ContactBlock, { showEmails: true });
  frag.append(section('sec--light sec--contact', secHead('contacto', subEl('contacto.sub')), contactHost));

  return { title: pageTitle(K('nav.inicio')), dark: true, el: frag };
}

/* ============================= Servicios ============================= */
/** Hero corto: aurora sin foto, 60 vh (S1) */
function shortHero(sc, kind, h1Key, subKey, extra) {
  const aurora = ambient(sc, h('div', { class: 'hero__aurora' }));
  return h(
    'section',
    { class: 'hero hero--short sec--dark' },
    aurora,
    h('div', { class: 'hero__fade' }),
    wrapEl('hero__in', kickerEl(kind), h('h1', { class: 'hero__title hero__title--sm', tabindex: '-1', 'data-k': h1Key }, RK(h1Key)), subKey && h('p', { class: 'hero__lead', 'data-k': subKey }, RK(subKey)), extra)
  );
}

function viewServicios(sc, ctx) {
  const frag = document.createDocumentFragment();
  // 2026-11-22 (Simon): sin hero; la página abre en «Lo que hacemos en sitio.» (es el h1) con el texto de cobertura debajo
  // S2 · «Lo que hacemos en sitio.»: el recorrido del agua (v11, ServiceMap en 48-svc-map.js)
  const cardsHost = h('div');
  sc.mount(cardsHost, ServiceMap, { list: STATE.servicios, instant: !!(ctx && ctx.repaint) });
  const svcHead = h(
    'div',
    Object.assign({ class: 'sec__head' }, rv(0)),
    h('h1', { class: 'h2', tabindex: '-1', 'data-k': 'servicios.lista.t' }, RK('servicios.lista.t')),
    subEl('servicios.hero.sub')
  );
  frag.append(section('sec--dark sec--svc', svcHead, cardsHost));

  // S3 · Sectores que atendemos (v8): cuadrícula centrada de tarjetas del mismo tamaño. «Nombre: a, b, c» se pinta como UN sector con
  // sus modos debajo (así el panel lo sigue editando como un solo texto). Un marcador [Pendiente: …] no se parte.
  const sectorEl = (x) => {
    const m = t(x).match(/^([^:[\]]+):\s*(.+)$/);
    if (!m) return h('li', { class: 'sector' }, h('span', { class: 'sector__t' }, R(x)));
    const subs = m[2].split(',').map((s) => s.trim()).filter(Boolean);
    return h('li', { class: 'sector sector--sub' }, h('span', { class: 'sector__t' }, R(m[1].trim())), h('span', { class: 'sector__subs' }, subs.map((s) => h('span', { class: 'sector__sub' }, R(s)))));
  };
  frag.append(
    section(
      'sec--light sec--sectors',
      h('div', Object.assign({ class: 'sec__head sectors__head' }, rv(0)), h2El('servicios.sectores.t')),
      h('ul', Object.assign({ class: 'sectors', 'data-k': 'sectores' }, rv(0)), STATE.sectores.map(sectorEl))
    )
  );

  // v10 (Simon, P5): en móvil los sectores van en una fila que se desliza
  sc.mount($('.sectors', frag), PeekCount, { label: plainText(kv('textos', 'servicios.sectores.t')) });

  // S3b · «La diferencia» (v8: viene del Inicio; mismo contenido y estilo)
  const colsHost = h('div');
  sc.mount(colsHost, CompareColumns);
  frag.append(section('sec--light sec--follow sec--tapar', secHead('servicios.tapar'), colsHost));

  // S4 · Preguntas
  const faqHost = h('div');
  sc.mount(faqHost, Faq, { items: STATE.faqServicios, dataK: 'faqServicios' });
  frag.append(section('sec--light sec--faq', h('div', Object.assign({ class: 'sec__head' }, rv(0)), h2El('servicios.faq.t')), faqHost));

  // S5 · Cierre. v10: el mensaje dice que viene de Servicios (y la barra/flotante lo toman mientras se está aquí)
  const svcMsg = plainText(kv('ui', 'mensajeServicios'));
  setWaOverride(svcMsg);
  sc.add(() => setWaOverride(null));
  const wa = mainWaHref(svcMsg);
  frag.append(
    section(
      'sec--dark sec--close',
      h('div', Object.assign({ class: 'close' }, rv(0)), h2El('servicios.cta.t'), subEl('servicios.cta.sub'), wa && h('a', { class: 'btn btn-wa btn-lg', href: wa, target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), RU('escribirWA')))
    )
  );
  return { title: pageTitle(K('nav.servicios')), dark: true, el: frag };
}

/** 2026-11-25 (Simon): nombre corto en los dos enlaces «Servicio siguiente» (arriba y abajo); el resto del sitio usa el nombre completo */
const NEXT_SHORT = { ptar: 'servicios.detalle.siguiente.ptar', componentes: 'servicios.detalle.siguiente.componentes' };
/** 2026-11-25 (Simon): nombre corto en el enlace «Servicio anterior» (lo escribió distinto al de «siguiente»: sin «de») */
const PREV_SHORT = { ptar: 'servicios.detalle.anterior.ptar', componentes: 'servicios.detalle.siguiente.componentes' }; // componentes: mismo texto que en «siguiente»

/** Punto de «Qué incluye» (2026-11-25): «[texto](https://…)» se pinta como enlace externo. Solo https y el texto va como texto
 *  (nunca HTML); cualquier otra cosa se pinta igual que antes con R(). */
function checkItem(x) {
  const m = t(x).match(/^([^[]*)\[([^\]]+)\]\((https:\/\/[^\s()]+)\)(.*)$/);
  if (!m) return R(x);
  return [m[1], h('a', { class: 'checks__a', href: m[3], target: '_blank', rel: 'noopener noreferrer' }, m[2]), m[4]].filter(Boolean);
}

function viewServicio(sc, ctx) {
  const idx = STATE.servicios.findIndex((s) => s.id === ctx.params.id);
  if (idx < 0) return view404(sc);
  const s = STATE.servicios[idx];
  const frag = document.createDocumentFragment();
  const aurora = ambient(sc, h('div', { class: 'hero__aurora' }));
  frag.append(
    h(
      'section',
      { class: 'hero hero--short hero--detail sec--dark', 'data-k': 'servicios.' + s.id },
      aurora,
      h('div', { class: 'hero__fade' }),
      h('div', { class: 'giant-year giant-year--detail', 'aria-hidden': 'true' }, String(idx + 1).padStart(2, '0')),
      wrapEl('hero__in', h('h1', { class: 'hero__title hero__title--sm', tabindex: '-1' }, R(s.nombre)), h('p', { class: 'hero__lead' }, R(s.gancho)))
    )
  );

  const related = productsOf(s.productos);
  const relHost = h('div', { class: 'detail__prods' });
  if (KIT_SERVICES.includes(s.id) && related.length) sc.mount(relHost, KitCard, { s, products: related });
  else related.forEach((p, i) => sc.mount(relHost, RelatedCard, { p, index: i }));
  if (KIT_SERVICES.includes(s.id)) relHost.classList.add('detail__prods--kit');
  const wa = mainWaHref(plainText(s.mensajeWA));
  setWaOverride(plainText(s.mensajeWA)); // v10: la barra y el flotante también nombran el servicio
  sc.add(() => setWaOverride(null));
  const prev = idx > 0 ? STATE.servicios[idx - 1] : null;
  const next = idx < STATE.servicios.length - 1 ? STATE.servicios[idx + 1] : null;
  frag.append(
    section(
      'sec--light sec--detail',
      // 2026-11-25 (Simon): «Servicio siguiente» también arriba a la derecha, en la fila de «Volver a servicios»
      h(
        'div',
        { class: 'detail__top' },
        h('a', { class: 'backlink', href: '#/servicios' }, h('span', { 'aria-hidden': 'true' }, '←'), ' ', RK('servicios.detalle.volver')),
        next && h('a', { class: 'pager__a pager__a--next detail__next', href: serviceHref(next.id) }, h('span', { class: 'pager__k detail__next-long' }, RK('servicios.detalle.siguiente'), ' →'), h('span', { class: 'pager__k detail__next-short', 'aria-hidden': 'true' }, RK('servicios.detalle.siguienteCorto'), ' →'), h('span', { class: 'pager__t' }, NEXT_SHORT[next.id] ? RK(NEXT_SHORT[next.id]) : R(next.nombre)))
      ),
      t(s.resumen).trim() ? h('p', Object.assign({ class: 'detail__lead' }, rv(0)), R(s.resumen)) : null,
      // 2026-11-21: las tarjetas van a la derecha de «Qué incluye» desde 900 px (en celular, debajo)
      h(
        'div',
        { class: 'detail__cols' + (related.length ? '' : ' detail__cols--one') },
        // 2026-11-25 (Simon): el enlace de la calculadora (solo subrayado) va justo debajo de «Qué incluye» y el WhatsApp, más ancho,
        // justo debajo: sin el hueco que dejaba la columna de tarjetas
        h(
          'div',
          Object.assign({ class: 'detail__block detail__block--inc' }, rv(0)),
          h('h2', { class: 'h3', 'data-k': 'servicios.detalle.incluye' }, RK('servicios.detalle.incluye')),
          h('ul', { class: 'checks' }, s.incluye.map((x) => h('li', null, checkItem(x)))),
          CALC_LINKS_ON && CALC_BY_SERVICE[s.id] && h('div', { class: 'detail__calc' }, calcLink(CALC_BY_SERVICE[s.id], CALC_BY_SERVICE[s.id] === CALC_I ? 'link.spend' : 'link.maint')),
          wa && h('a', { class: 'btn btn-wa btn-lg detail__wa', href: wa, target: '_blank', rel: 'noopener' }, svgIcon(WA_GLYPH, 'ico'), RK('servicios.detalle.cta'))
        ),
        related.length > 0 && h('div', { class: 'detail__block' }, h('h2', { class: 'h3', 'data-k': 'servicios.detalle.productos' }, RK('servicios.detalle.productos')), relHost)
      ),
      h(
        'nav',
        { class: 'pager', 'aria-label': K('nav.servicios') },
        prev ? h('a', { class: 'pager__a pager__a--prev', href: serviceHref(prev.id) }, h('span', { class: 'pager__k' }, '← ', RK('servicios.detalle.anterior')), h('span', { class: 'pager__t' }, PREV_SHORT[prev.id] ? RK(PREV_SHORT[prev.id]) : R(prev.nombre))) : h('span'),
        next ? h('a', { class: 'pager__a pager__a--next', href: serviceHref(next.id) }, h('span', { class: 'pager__k' }, RK('servicios.detalle.siguiente'), ' →'), h('span', { class: 'pager__t' }, NEXT_SHORT[next.id] ? RK(NEXT_SHORT[next.id]) : R(next.nombre))) : h('span')
      )
    )
  );
  return { title: pageTitle(plainText(s.nombre)), dark: true, el: frag };
}

/** HowStories (A4 v1 «Historias», 2026-11-21): los tres pasos avanzan solos y en bucle (3 s, 4 s y 5 s). 2026-11-22 (Simon): UNA sola
 *  píldora para los tres pasos, igual al indicador de avance de la izquierda (ScrollLiquid: tubo de vidrio, agua con superficie que se
 *  mece), acostada y llenándose de izquierda a derecha; cada rótulo queda debajo de su tramo. El microscopio cambia de etapa con el paso.
 *  Pasar el puntero por un paso lo muestra y detiene el tiempo; también se detiene con foco dentro, fuera de pantalla, con la pestaña oculta
 *  y con el botón de pausa (WCAG 2.2.2). Con movimiento reducido no avanza solo. */
const HOW_DURS = [3000, 4000, 5000];
const HOW_HOLD = 700; // al terminar el paso 3 el tubo se queda lleno un momento antes de volver a empezar
// 2026-11-22 (Simon): tramos iguales, cada uno alineado con su rótulo; cada paso llena su tercio en su propio tiempo
function HowStories(container) {
  const sc = Scope();
  const auto = !isReduced();
  let i = 0;
  let elapsed = 0;
  let last = 0;
  let raf = 0;
  const hold = { hover: false, focus: false, off: true, user: false };
  const held = () => hold.hover || hold.focus || hold.off || hold.user;

  const lensHost = h('div', { class: 'stories__lens' });
  const lens = sc.mount(lensHost, LiquidLens);
  const liq = h('span', { class: 'stories__liq' }, h('span', { class: 'stories__wave' }));
  const pill = h(
    'div',
    { class: 'stories__pill', 'aria-hidden': 'true' },
    h('span', { class: 'stories__rot' }, liq),
    [1, 2].map((k) => h('i', { class: 'stories__tick', style: { left: (k / 3) * 100 + '%' } }))
  );
  const tabs = [1, 2, 3].map((n) => {
    const b = h(
      'button',
      { class: 'stories__seg', type: 'button', role: 'tab', 'aria-selected': 'false', 'aria-controls': 'how-panel', onClick: () => (isFine() ? show(n - 1) : go(n - 1)) },
      h('span', { class: 'stories__lbl', 'data-k': `inicio.como.${n}.t` }, RK(`inicio.como.${n}.t`))
    );
    // pasar el puntero por un paso muestra ese paso con su tramo LLENO (Simon, 2026-11-22); al salir sigue con el paso siguiente
    if (isFine()) b.addEventListener('pointerenter', () => show(n - 1));
    return b;
  });
  // 2026-11-22 (Simon): la zona del cursor es SOLO la barra con los tres pasos; fuera de ella la animación sigue corriendo
  const nav = h('div', { class: 'stories__nav' }, pill, h('div', { class: 'stories__tabs', role: 'tablist' }, tabs));
  const num = h('span', { class: 'stories__n', 'aria-hidden': 'true' });
  const tit = h('h3', { class: 'stories__t' });
  const txt = h('p', { class: 'stories__p' });
  // 2026-11-25 (Simon): el paso 3 no lleva frase sino un diagrama de burbujas (como las partículas del microscopio).
  // Texto y diagrama comparten la misma celda: el panel mide lo del más alto y no salta al cambiar de paso.
  const flow = h('div', { class: 'stories__body' }, txt);
  const panel = h('div', { class: 'stories__panel', id: 'how-panel', role: 'tabpanel' }, num, tit, flow);
  const pauseBtn = h('button', { class: 'stories__pause', type: 'button', hidden: !auto, onClick: () => ((hold.user = !hold.user), paint()) });
  container.appendChild(h('div', { class: 'stories' }, lensHost, h('div', { class: 'stories__side' }, nav, panel, pauseBtn)));

  // nivel del agua = avance total de los tres pasos; el tubo acostado se llena como el indicador vertical (translate del líquido)
  // el degradado va pegado al tubo (no al agua): se corre el fondo lo mismo que baja el agua, así la izquierda siempre es azul oscuro
  const setLevel = (f) => {
    liq.style.translate = `0 ${((1 - f) * 100).toFixed(3)}%`;
    liq.style.setProperty('--bgy', (-(1 - f) * liq.offsetHeight).toFixed(1) + 'px');
  };
  const level = () => (i + (auto ? Math.min(1, elapsed / HOW_DURS[i]) : 1)) / 3;
  function paint() {
    tabs.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    setLevel(level());
    pill.classList.toggle('is-calm', !auto || held());
    pauseBtn.setAttribute('aria-label', K(hold.user ? 'inicio.como.seguir' : 'inicio.como.pausa'));
    pauseBtn.dataset.state = hold.user ? 'play' : 'pause';
    lens.set(i);
  }
  function setText() {
    num.textContent = '0' + (i + 1);
    fill(tit, RK(`inicio.como.${i + 1}.t`));
    fill(txt, RK(`inicio.como.${i + 1}.p`));
    tit.dataset.k = `inicio.como.${i + 1}.t`;
    txt.dataset.k = `inicio.como.${i + 1}.p`;
    const old = $('.hflow', flow);
    if (old) old.remove();
    flow.append(howFlow(i === 2));
    txt.classList.toggle('is-off', i === 2);
  }
  // El texto sale desenfocado (160 ms) y entra con ease-out (CSS .is-out)
  let swapT = 0;
  let jumpT = 0;
  function go(n) {
    n = (n + 3) % 3;
    if (n === i && elapsed === 0) return;
    const changed = n !== i;
    i = n;
    elapsed = 0;
    // al saltar de paso (o volver al inicio del bucle) el agua corre hasta su nuevo nivel en vez de aparecer ahí
    liq.classList.add('is-jump');
    clearTimeout(jumpT);
    jumpT = setTimeout(() => liq.classList.remove('is-jump'), 450);
    paint();
    if (!changed) return;
    clearTimeout(swapT);
    if (!auto) return setText();
    panel.classList.add('is-out');
    swapT = setTimeout(() => {
      setText();
      panel.classList.remove('is-out');
    }, 160);
  }
  sc.add(() => (clearTimeout(swapT), clearTimeout(jumpT)));
  /** Muestra el paso n con su tramo del tubo completo (el tiempo de ese paso ya cumplido). */
  function show(n) {
    go(n);
    elapsed = auto ? HOW_DURS[i] : 0;
    paint();
  }
  const loop = (now) => {
    const dt = last ? Math.min(64, now - last) : 0;
    last = now;
    pill.classList.toggle('is-calm', held()); // la superficie se queda quieta mientras el tiempo está detenido
    if (!held()) {
      elapsed += dt;
      if (elapsed >= HOW_DURS[i] + (i === 2 ? HOW_HOLD : 0)) go(i + 1);
      else setLevel(level());
    }
    raf = requestAnimationFrame(loop);
  };
  if (auto) {
    sc.add(watchVisible(container, (v) => ((hold.off = !v), (last = 0))));
    if (isFine()) {
      sc.on(nav, 'pointerenter', () => (hold.hover = true));
      sc.on(nav, 'pointerleave', () => ((hold.hover = false), (last = 0)));
    }
    // 2026-11-30: el foco en el propio botón de pausa NO detiene: si no, al tocar «reproducir» el botón quedaba con el foco y el
    // agua seguía quieta (Simon: «pausa pero no reanuda»). El botón manda con hold.user.
    sc.on(container, 'focusin', (e) => (hold.focus = e.target !== pauseBtn));
    sc.on(container, 'focusout', (e) => !container.contains(e.relatedTarget) && (hold.focus = false));
    raf = requestAnimationFrame(loop);
    sc.add(() => cancelAnimationFrame(raf));
  }
  setText();
  paint();
  return () => sc.destroy();
}

/** Tease de las píldoras del hero («Llamado», elegido por Simon el 2026-11-22). El agua entra un poco en «Ver servicios» (.is-tease),
 *  sale y pasa a «Ver productos»; la píldora con agua crece un poco y brilla (.is-call). Al final un destello de luz cruza las dos,
 *  como cristal (.is-glint). Cada 7 s, máx. 2 veces. Para siempre al primer hover, foco o toque en una píldora; se pausa fuera de
 *  pantalla; nada con movimiento reducido. */
/** Diagrama del paso 3 de «Cómo trabajamos» (2026-11-25, Simon): Diagnóstico → Plan (Acción, Ejecución) → Seguimiento → Evaluación.
 *  Burbujas como las partículas del microscopio. `on` = es el paso visible (si no, ocupa su lugar invisible para fijar el alto). */
function howFlow(on) {
  const dot = (n, cls) => h('span', { class: 'hflow__dot' + (cls || ''), 'aria-hidden': 'true' }, String(n));
  const lbl = (k) => h('span', { class: 'hflow__lbl', 'data-k': k }, RK(k));
  const step = (n, k, kids) => h('li', { class: 'hflow__step', style: { '--d': n - 1 } }, dot(n), lbl(k), kids);
  return h(
    'ol',
    { class: 'hflow' + (on ? ' is-on' : ''), 'aria-hidden': on ? null : 'true' },
    step(1, 'inicio.como.3.f1'),
    step(
      2,
      'inicio.como.3.f2',
      h('ol', { class: 'hflow__subs' }, ['f2a', 'f2b'].map((x, j) => h('li', { class: 'hflow__sub', style: { '--d': 1.5 + j * 0.5 } }, dot(j + 1, ' hflow__dot--sub'), lbl('inicio.como.3.' + x))))
    ),
    step(3, 'inicio.como.3.f3'),
    step(4, 'inicio.como.3.f4')
  );
}

function heroTease(sc, pills) {
  if (pills.length < 2 || isReduced()) return;
  const EVERY = 7000;
  const MAX = 2;
  let done = 0;
  let stopped = false;
  let visible = false;
  const timers = new Set();
  const later = (fn, ms) => timers.add(setTimeout(fn, ms));
  pills.forEach((el) => el.append(h('span', { class: 'glint', 'aria-hidden': 'true' })));
  // el destello se anima con WAAPI (no con una clase): ningún cambio de clase lo puede cortar antes de verse
  // 2026-11-22 (Simon: «el destello se ve mal en móvil»): en celular la franja es más ancha y suave (CSS), va detrás del texto
  // y cruza la píldora de borde a borde más despacio, en vez de pasar en 2 cuadros
  const narrow = matchMedia('(hover: none), (max-width: 429px)');
  const glint = (el) =>
    $('.glint', el).animate(
      narrow.matches
        ? [
            { transform: 'translateX(-110%) skewX(-14deg)', opacity: 0 },
            { opacity: 1, offset: 0.25 },
            { opacity: 1, offset: 0.7 },
            { transform: 'translateX(210%) skewX(-14deg)', opacity: 0 },
          ]
        : [
            { transform: 'translateX(-140%) skewX(-18deg)', opacity: 0 },
            { opacity: 1, offset: 0.2 },
            { transform: 'translateX(360%) skewX(-18deg)', opacity: 0 },
          ],
      narrow.matches ? { duration: 1200, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' } : { duration: 900, easing: 'cubic-bezier(0.45, 0, 0.25, 1)' }
    );
  const cycle = () => {
    if (stopped) return;
    if (!visible) return later(cycle, 1000); // fuera de pantalla espera, no gasta repeticiones
    pills[0].classList.add('is-tease', 'is-call');
    later(() => {
      pills[0].classList.remove('is-tease', 'is-call');
      pills[1].classList.add('is-tease', 'is-call');
    }, 900);
    later(() => pills[1].classList.remove('is-tease', 'is-call'), 1900);
    // destello de cristal al final: izquierda y luego derecha
    later(() => glint(pills[0]), 2300);
    later(() => glint(pills[1]), 2450);
    if (++done < MAX) later(cycle, EVERY);
  };
  const stop = () => {
    stopped = true;
    timers.forEach(clearTimeout);
    timers.clear();
    pills.forEach((el) => el.classList.remove('is-tease', 'is-call', 'is-glint'));
  };
  pills.forEach((el) => ['pointerenter', 'focus', 'pointerdown'].forEach((ev) => sc.on(el, ev, stop)));
  sc.add(watchVisible(pills[0], (v) => (visible = v)));
  later(cycle, 1600);
  sc.add(stop);
}


/* ===== 52-pages-more.js ===== */
/* 52-pages-more.js — vistas Productos (§3.3), Nosotros (§3.4), Familia (§3.5) y 404 (§3.6). */

let catalogFilter = 'todos'; // el enrutador lo reinicia al cambiar de ruta

/* ============================= Productos ============================= */
/** v8 · Título del hero que alterna sus frases con fundido, sin fin (por defecto: las dos de Productos, cada 5 s; v11: también el Inicio).
 *  Las frases ocupan la MISMA celda de rejilla: el <h1> mide lo que la más larga y la página no salta al cambiar.
 *  Las frases ocultas llevan aria-hidden. Movimiento reducido (isReduced(), el mismo criterio de todo el sitio): cambia sin fundido. */
function rotatingTitle(sc, opts) {
  const o = Object.assign({ keys: ['productos.hero.t', 'productos.hero.t2'], cls: 'phero__title', every: 5000 }, opts);
  const keys = o.keys.filter((k) => t(kv('textos', k)).trim());
  const items = keys.map((k, i) => h('span', { class: 'rot__item' + (i === 0 ? ' is-on' : ''), 'data-k': k, 'aria-hidden': i === 0 ? null : 'true' }, RK(k)));
  const title = h('h1', { class: o.cls + ' rot', tabindex: '-1' }, items);
  if (items.length < 2) return title;
  let cur = 0;
  const id = setInterval(() => {
    title.classList.toggle('rot--instant', isReduced());
    items[cur].classList.remove('is-on');
    items[cur].setAttribute('aria-hidden', 'true');
    cur = (cur + 1) % items.length;
    items[cur].classList.add('is-on');
    items[cur].removeAttribute('aria-hidden');
  }, o.every);
  sc.add(() => clearInterval(id));
  return title;
}
/** Fase 2 · «Envíos fuera de Medellín: consulta términos y condiciones». La frase está en textos['productos.envios']; la parte que es
 *  enlace a #/terminos sale de textos['productos.envios.link'] (si no aparece dentro de la frase, el enlace va al final). */
function shipNote(cls) {
  const full = PK('productos.envios');
  const link = PK('productos.envios.link').trim();
  if (!full.trim()) return null;
  // 2026-11-30 (Simon): lleva directo a la sección «Envíos fuera de Medellín» de Términos (viewTerminos lee ?seccion=)
  const a = h('a', { class: 'ship-note__a', href: '#/terminos?seccion=envios', 'data-k': 'productos.envios.link' }, link || full);
  const cl = 'ship-note ' + (cls || '');
  if (!link) return h('p', { class: cl, 'data-k': 'productos.envios' }, a);
  const i = full.toLowerCase().indexOf(link.toLowerCase());
  if (i < 0) return h('p', { class: cl, 'data-k': 'productos.envios' }, full + ' ', a);
  return h('p', { class: cl, 'data-k': 'productos.envios' }, full.slice(0, i), a, full.slice(i + link.length));
}
/** Fase 2 · 700 vs 800: tabla de una fila («Diferencia»). Los textos son editables en el panel (productos.comparar.*). */
function compareTable() {
  const p7 = visibleProductById('700');
  const p8 = visibleProductById('800');
  if (!p7 || !p8) return null;
  return h(
    'div',
    { class: 'pdetail__blk cmp-wrap', 'data-k': 'productos.comparar.t' },
    h(
      'table',
      { class: 'cmp' },
      h('caption', { class: 'sr-only' }, PK('productos.comparar.t')),
      h('thead', null, h('tr', null, h('td', { class: 'cmp__corner' }), h('th', { scope: 'col' }, R(productName(p7))), h('th', { scope: 'col' }, R(productName(p8))))),
      h('tbody', null, h('tr', null, h('th', { scope: 'row', 'data-k': 'productos.comparar.diferencia' }, RK('productos.comparar.diferencia')), h('td', { 'data-k': 'productos.comparar.700' }, RK('productos.comparar.700')), h('td', { 'data-k': 'productos.comparar.800' }, RK('productos.comparar.800'))))
    )
  );
}
function viewProductos(sc, ctx) {
  const frag = document.createDocumentFragment();

  // B1 (Simon, 2026-11-21): sin hero; el catálogo va primero y su título es el <h1> de la página
  // P3 · Catálogo [A]
  const grid = h('div', { class: 'catalog' });
  // 2026-11-25 (Simon): tarjeta «Agua» (opción C de tres; A «Noche» y B «Clara» se descartaron)
  grid.dataset.card = 'c';
  const tabsEl = h('div', { class: 'tabs', role: 'tablist', 'aria-label': K('productos.catalogo.t') });
  const tabs = ['todos', 'hogar', 'industrial', 'kits'].map((f) =>
    h('button', { class: 'tab', type: 'button', role: 'tab', 'aria-selected': 'false', 'data-filter': f, onClick: () => paintCatalog(f) }, RK('productos.filtro.' + f))
  );
  tabsEl.append(...tabs);
  // 2026-11-25 (Simon): «Kits» ya filtra el catálogo (muestra los kits de KIT_CATALOG); antes bajaba a «Encuentra tu kit».
  const filtersEl = h('div', { class: 'tabs-row' }, tabsEl);
  let gridScope = null;
  function paintCatalog(f) {
    catalogFilter = f;
    tabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.filter === f)));
    if (gridScope) gridScope.destroy();
    gridScope = Scope();
    fill(grid);
    if (f !== 'kits')
      visibleProducts()
        .filter((p) => f === 'todos' || p.linea === f || p.linea === 'ambas')
        .forEach((p) => gridScope.mount(grid, ProductTiltCard, { p, instant: !!ctx.repaint }));
    if (f === 'kits' || f === 'todos') KIT_CATALOG.forEach((kit) => gridScope.mount(grid, KitTiltCard, { kit, instant: !!ctx.repaint }));
  }
  paintCatalog(catalogFilter);
  sc.add(() => gridScope && gridScope.destroy());
  frag.append(section('sec--light sec--catalog', h('div', Object.assign({ class: 'sec__head' }, rv(0)), h('h1', { class: 'h2', tabindex: '-1', 'data-k': 'productos.catalogo.t' }, RK('productos.catalogo.t')), shipNote('ship-note--head')), filtersEl, grid));

  // P2 · Selector de kits [D]. Con ?caso=<id> el caso se abre al cargar y la página baja aquí.
  // v9 parte 2 §1.2: el fondo es agua turbia que se purifica UNA vez, con la primera opción que la persona elige (KitWater, 36-kit.js)
  const kitHost = h('div', { class: 'kit' });
  let water = null;
  sc.mount(kitHost, KitSelector, {
    initial: ctx.query.get('caso') || kitSelected,
    onCase: (c) => setWaOverride(c ? kitMessage(c) : null),
    onPick: () => {
      if (kitPurified) return;
      kitPurified = true;
      water && water.purify();
    },
  });
  sc.add(() => setWaOverride(null));
  const kitSec = h('section', { class: 'sec sec--water sec--kit', id: 'kit' }, wrapEl('', h('div', Object.assign({ class: 'sec__head' }, rv(0)), kickerEl('productos.kit.k'), h2El('productos.kit.t'), subEl('productos.kit.sub')), kitHost));
  water = sc.mount(kitSec, KitWater, { pure: kitPurified });
  frag.append(kitSec);

  // P4 · Preguntas
  const faqHost = h('div');
  sc.mount(faqHost, Faq, { items: STATE.faq, dataK: 'faq' });
  frag.append(section('sec--light sec--faq', h('div', Object.assign({ class: 'sec__head' }, rv(0)), h2El('productos.faq.t')), faqHost));

  return { title: pageTitle(K('nav.productos')), dark: false, el: frag, scrollTo: ctx.query.get('caso') && caseById(ctx.query.get('caso')) ? '#kit' : null };
}

/** Ficha del producto (la de #/productos/:id). 2026-11-22: la comparten la página y la ventana que se abre desde el catálogo.
 *  opts: heading ('h1' en la página, 'h2' en la ventana), tipo (contexto hogar/industrial para el carrito), onAdded (la ventana se cierra). */
function productDetail(p, opts) {
  const o = Object.assign({ heading: 'h1' }, opts);
  const name = productName(p);
  let qty = 1;
  const qtyN = h('span', { class: 'qty__n', 'aria-live': 'polite' }, '1');
  const setQty = (n) => {
    qty = clamp(n, 1, 99);
    qtyN.textContent = String(qty);
  };
  const quote = mainWaHref(quoteMessage(p));
  const buy = Cart.canBuy(p);
  const list = (items) => h('ul', { class: 'checks' }, items.map((x) => h('li', null, R(x))));
  // 2026-11-22 (Simon): precio, cantidad, botones, envíos y calculadora van JUSTO DEBAJO de la imagen (columna izquierda);
  // en celular el orden es nombre → imagen → compra → descripción (37-cambios-2026-11-21.css)
  const cta = h(
    'div',
    { class: 'pdetail__cta' },
    h('div', { class: 'pdetail__price' }, typeof p.precio === 'number' ? fmtMoney(p.precio) : RU('precioPorDefinir')),
    h(
      'div',
      { class: 'pdetail__buy' },
      buy &&
        h(
          'div',
          { class: 'qty' },
          h('button', { class: 'qty__b', type: 'button', 'data-act': 'qty-dec', 'aria-label': '−1', onClick: () => setQty(qty - 1) }, '−'),
          qtyN,
          h('button', { class: 'qty__b', type: 'button', 'data-act': 'qty-inc', 'aria-label': '+1', onClick: () => setQty(qty + 1) }, '+')
        ),
      buy && h('button', { class: 'btn btn-navy', type: 'button', 'data-act': 'add', onClick: () => (CartUI.addProduct(p.id, qty, o.tipo), o.onAdded && o.onAdded()) }, RU('agregar')),
      buy && quote && h('a', { class: 'btn btn-soft', href: quote, target: '_blank', rel: 'noopener' }, RU('preguntar')),
      !buy && quote && h('a', { class: 'btn btn-soft', href: quote, target: '_blank', rel: 'noopener' }, RU('cotizar'))
    ),
    shipNote('ship-note--detail'),
    calcLink(CALC_BY_PRODUCT[p.id], 'link.save')
  );
  return h(
    'article',
    { class: 'pdetail', 'data-id': p.id, 'data-k': 'productos.' + p.id },
    h('div', { class: 'pdetail__media' }, h('div', { class: 'pdetail__img' }, prodImg(p.img, name)), cta),
    h(
      'div',
      { class: 'pdetail__info' },
      h('div', { class: 'pdetail__meta' }, h('span', { class: 'pdetail__tag' }, R(p.tag)), h('span', { class: 'pdetail__line' }, lineLabelKey(p.linea))),
      h(o.heading, { class: 'pdetail__title', tabindex: '-1' }, R(name)),
      h('p', { class: 'pdetail__desc' }, R(p.descripcion)),
      h('div', { class: 'pdetail__row' }, h('strong', null, RK('productos.detalle.presentacion'), ': '), R(p.presentacion)),
      p.aplicaciones.length > 0 && h('div', { class: 'pdetail__blk' }, h('h2', { class: 'h3' }, RK('productos.detalle.aplicaciones')), list(p.aplicaciones)),
      (p.id === '700' || p.id === '800') && compareTable(),
      p.beneficios.length > 0 && h('div', { class: 'pdetail__blk' }, h('h2', { class: 'h3' }, RK('productos.detalle.beneficios')), list(p.beneficios))
    )
  );
}

function viewProducto(sc, ctx) {
  const p = visibleProductById(ctx.params.id);
  if (!p) return view404(sc);
  const frag = document.createDocumentFragment();
  setWaOverride(quoteMessage(p)); // v10: la barra y el flotante también nombran el producto
  sc.add(() => setWaOverride(null));
  frag.append(
    section(
      'sec--light sec--pdetail',
      h('a', { class: 'backlink', href: '#/productos' }, h('span', { 'aria-hidden': 'true' }, '←'), ' ', RK('productos.detalle.volver')),
      productDetail(p)
    )
  );
  return { title: pageTitle(plainText(productName(p))), dark: false, el: frag };
}

/* ============================= Nosotros ============================= */
/** Hero de Nosotros (v7 §5.1): un único <h1> con dos líneas — «{desde}.» en el estilo del año gigante de B y
 *  «{anos} años cuidando el agua en Colombia.» con el número contando. El lector de pantalla lee el <h1> completo (aria-label). */
function nosotrosHero(sc, repaint) {
  const still = repaint || isReduced();
  const yearTxt = plainText(kv('textos', 'nosotros.portada.anio'));
  const lineRaw = plainText(kv('textos', 'nosotros.portada.t'), { anos: '{anos}' });
  const finalTxt = yearTxt + ' ' + plainText(kv('textos', 'nosotros.portada.t'));
  // Línea 1: cada carácter sube desde una máscara. v11: TODOS los dígitos se llenan de líquido de abajo hacia arriba (LiquidText,
  // 24-shared-fx.js, estilo «real»: filo brillante, balanceo y reflejo de vidrio), una sola vez, al entrar en pantalla; el punto sigue relleno.
  // Un solo disparador para los cuatro: con uno por dígito cada uno arrancaba en su momento, según cuándo saliera de su máscara.
  // Repintado o movimiento reducido: ya llenos.
  const chars = Array.from(yearTxt);
  const fills = [];
  const year = h(
    'span',
    { class: 'nos-y', 'aria-hidden': 'true', 'data-k': 'empresa.desde' },
    chars.map((c, i) => {
      if (/\d/.test(c)) {
        const span = h('span', { class: 'nos-y__c nos-y__c--liquid', style: { '--i': String(i) } });
        fills.push(sc.mount(span, LiquidText, { text: c, trigger: 'none', instant: still, dir: fills.length % 2 ? -1 : 1, from: 'bottom', className: 'lq-text--glass' }));
        return span;
      }
      return h('span', { class: 'nos-y__c nos-y__c--fill', style: { '--i': String(i) } }, c);
    })
  );
  if (!still) {
    let timer = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        // la intro de cada carácter dura 700 ms + 70 ms por posición: el líquido entra cuando ya llegaron todos
        timer = setTimeout(() => fills.forEach((f) => f.fill(true)), 1000);
      },
      { threshold: 0.3 }
    );
    io.observe(year);
    sc.add(() => (io.disconnect(), clearTimeout(timer)));
  }
  // Línea 2: las palabras salen del desenfoque; «{anos}» es el contador
  const line = h('span', { class: 'nos-line', 'aria-hidden': 'true', 'data-k': 'nosotros.portada.t' });
  let j = 0;
  lineRaw.split(/(\{anos\})/).forEach((seg) => {
    if (seg === '{anos}') {
      const w = h('span', { class: 'nos-w nos-n', style: { '--j': String(j++) } });
      sc.mount(w, Counter, { to: companyYears(), delay: 450, instant: still });
      line.append(w, ' ');
    } else seg.split(/\s+/).filter(Boolean).forEach((word) => line.append(h('span', { class: 'nos-w', style: { '--j': String(j++) } }, word), ' '));
  });
  const h1 = h('h1', { class: 'nos-h1' + (still ? ' nos-in' : ''), tabindex: '-1', 'aria-label': finalTxt }, year, line);
  if (!still) {
    let r1 = requestAnimationFrame(() => {
      r1 = requestAnimationFrame(() => h1.classList.add('nos-in'));
    });
    sc.add(() => cancelAnimationFrame(r1));
  }
  return h1;
}

function viewNosotros(sc, ctx) {
  const frag = document.createDocumentFragment();
  const aurora = ambient(sc, h('div', { class: 'hero__aurora' }));

  // N1 · Hero [B]: solo «{desde}.» y «{anos} años cuidando el agua en Colombia.»
  frag.append(h('section', { class: 'hero hero--short hero--nos sec--dark' }, aurora, h('div', { class: 'hero__fade' }), wrapEl('hero__in', nosotrosHero(sc, !!(ctx && ctx.repaint)))));

  // N1b · Lo que estaba en el hero pasa a una sección clara: kicker, título y párrafo
  frag.append(section('sec--light sec--intro', secHead('nosotros.intro', subEl('nosotros.intro.p'))));

  // N2 · Empresa y productos: dos tarjetas iguales
  const nameOp = t(STATE.empresa.nombreEmpresa);
  const nameBio = t(STATE.empresa.nombreProductos);
  const brand = (logo, name, key, i) =>
    h('article', Object.assign({ class: 'brand' }, rv(i)), h('div', { class: 'brand__logo' }, imgEl(logo, name)), h('p', { 'data-k': key }, RK(key)));
  frag.append(
    section(
      'sec--light',
      h('div', Object.assign({ class: 'sec__head' }, rv(0)), h2El('nosotros.marcas.t')),
      h('div', { class: 'brands' }, brand(STATE.imagenes.logoEmpresa, nameOp, 'nosotros.marcas.empresa', 0), brand(STATE.imagenes.logoProductos, nameBio, 'nosotros.marcas.productos', 1))
    )
  );

  // N3 · Pilares
  frag.append(
    section(
      'sec--light sec--pilares',
      h(
        'div',
        { class: 'pillars' },
        ['mision', 'objetivo', 'proposito'].map((k, i) => h('article', Object.assign({ class: 'pillar' }, rv(i)), h('h3', { 'data-k': `nosotros.pilares.${k}.t` }, RK(`nosotros.pilares.${k}.t`)), h('p', { 'data-k': `nosotros.pilares.${k}.p` }, RK(`nosotros.pilares.${k}.p`))))
      )
    )
  );

  // N5 · Clientes (el MISMO componente y estilo que la marquesina del Inicio)
  const marqHost = h('div', { class: 'since__marq' });
  sc.mount(marqHost, Marquee, { clientes: STATE.clientes });
  frag.append(section('sec--dark sec--clients', h('div', Object.assign({ class: 'kicker kicker--center', 'data-k': 'inicio.clientes.k' }, rv(0)), RK('inicio.clientes.k')), marqHost));

  // N6 · Contacto
  const contactHost = h('div');
  sc.mount(contactHost, ContactBlock, { showEmails: true });
  frag.append(section('sec--light sec--contact', secHead('contacto', subEl('contacto.sub')), contactHost));
  return { title: pageTitle(K('nav.nosotros')), dark: true, el: frag };
}

/* ============================= Historias BIOOMA (antes la página de la familia) =============================
   v9 parte 2 §3: la ruta es #/historias (#/familia redirige, 60-router.js). Orden: Historias de campo → Más historias en
   Instagram. La sección del equipo se eliminó. Las claves del contenido siguen llamándose familia.* (no se ven en el sitio y así
   la configuración guardada en el panel sigue valiendo). */
/* ============================= Términos y condiciones (Fase 2) =============================
   Página de texto: hero corto oscuro y una columna legible. No lleva cláusulas: cada sección es un marcador PENDIENTE editable en el panel
   (textos terminos.*). La razón social sale de empresa.razonSocial; el NIT no se pinta. */
const TERMS_SECS = ['razon', 'envios', 'precios', 'devoluciones', 'datos'];
function viewTerminos(sc, ctx) {
  const frag = document.createDocumentFragment();
  // ?seccion=envios abre la página en esa sección (solo nombres conocidos: nunca se arma un selector con texto de la dirección)
  const goTo = ctx && ctx.query ? ctx.query.get('seccion') : null;
  const aurora = ambient(sc, h('div', { class: 'hero__aurora' }));
  frag.append(
    h('section', { class: 'hero hero--short sec--dark' }, aurora, h('div', { class: 'hero__fade' }), wrapEl('hero__in', h('h1', { class: 'hero__title hero__title--sm', tabindex: '-1', 'data-k': 'terminos.t' }, RK('terminos.t'))))
  );
  const blk = (k, body) => h('section', Object.assign({ class: 'terms__sec', id: 'terminos-' + k, 'data-k': 'terminos.' + k }, rv(0)), h('h2', { class: 'h3', 'data-k': 'terminos.' + k + '.t' }, RK('terminos.' + k + '.t')), body);
  const p = (k) => h('p', { 'data-k': 'terminos.' + k + '.p' }, RK('terminos.' + k + '.p'));
  // 2026-11-27: textos largos con formato simple (editable en el panel): «### » = subtítulo, «• » = punto de lista, línea = párrafo
  const rich = (k) => {
    const out = [];
    let ul = null;
    t(kv('textos', 'terminos.' + k + '.p'))
      .split('\n')
      .map((l) => l.trim())
      .forEach((l) => {
        if (!l) return void (ul = null);
        if (l.startsWith('### ')) return void ((ul = null), out.push(h('h3', { class: 'terms__h' }, R(l.slice(4)))));
        if (l.startsWith('• ')) {
          if (!ul) out.push((ul = h('ul', { class: 'terms__list' })));
          return void ul.append(h('li', null, R(l.slice(2))));
        }
        ul = null;
        out.push(h('p', null, R(l)));
      });
    return h('div', { class: 'terms__body', 'data-k': 'terminos.' + k + '.p' }, out);
  };
  frag.append(
    section(
      'sec--light sec--terms',
      h(
        'div',
        { class: 'terms' },
        TERMS_SECS.map((k) => blk(k, rich(k))),
        h('p', { class: 'terms__upd', 'data-k': 'terminos.actualizacion' }, RK('terminos.actualizacion'))
      )
    )
  );
  return { title: pageTitle(K('terminos.t')), dark: true, el: frag, scrollTo: TERMS_SECS.includes(goTo) ? '#terminos-' + goTo : null };
}

/* ============================= 404 ============================= */
function view404() {
  const frag = document.createDocumentFragment();
  frag.append(
    h(
      'section',
      { class: 'hero hero--light nf' },
      wrapEl('nf__in', imgEl(STATE.imagenes.bioomy, t(STATE.empresa.nombreProductos), 'nf__img'), h('h1', { class: 'phero__title', tabindex: '-1', 'data-k': 'ui.noEncontrado' }, RU('noEncontrado')), h('a', { class: 'btn btn-navy btn-lg', href: '#/' }, RU('irInicio')))
    )
  );
  return { title: pageTitle(U('noEncontrado')), dark: false, el: frag };
}


/* ===== 53-calculadoras.js ===== */
/* 53-calculadoras.js — calculadoras de ahorro Hogar e Industria (Calculator feature).
   Fuente: biooma-web/calculadoras/*.html (el motor de líquido y los cálculos se copiaron tal cual). Textos en contenido.json
   (textos calc.*) y números en contenido.json (calculadoras), editables en el panel. El idioma y las animaciones son los del sitio:
   un cambio de idioma repinta la ruta, así que la calculadora se vuelve a montar ya llena (props.repaint) y sin perder lo escrito. */

/* Lo que la persona escribió sigue ahí si sale y vuelve durante la visita (ley 4 de v10). Solo en memoria, nunca en localStorage. */
const calcMemo = { hogar: null, industria: null, folds: {} };

const CALC_H = '#/calculadora/hogar';
const CALC_I = '#/calculadora/industria';
const CALC_BY_CASE = { pozo: CALC_H + '?sistema=septic', grasa: CALC_H + '?sistema=grease', ptar: CALC_I, laguna: CALC_I };
const CALC_BY_SERVICE = { pozos: CALC_H + '?sistema=septic', trampas: CALC_H + '?sistema=grease', redes: CALC_H + '?sistema=other', ptar: CALC_I, asesoria: CALC_I };
const CALC_BY_PRODUCT = { 'septic-s': CALC_H + '?sistema=septic', 'septic-l': CALC_H + '?sistema=septic', tg: CALC_H + '?sistema=grease', 700: CALC_I, 800: CALC_I, cbp: CALC_I };
/** Enlace de entrada: nivel 3 (texto), para no competir con el botón principal del bloque. */
// 2026-11-25 (Simon): la calculadora no está lista. Todos sus enlaces de entrada (servicios, kit, ficha de producto, pie) se ocultan
// con este interruptor; las rutas #/calculadora/* siguen funcionando. Para volver a mostrarlos: CALC_LINKS_ON = true.
const CALC_LINKS_ON = false;
const calcLink = (href, key) => (CALC_LINKS_ON && href ? h('a', { class: 'calc-link', href, 'data-k': 'calc.' + key }, RK('calc.' + key)) : null);

/* El motor se crea por montaje: necesita la raíz (colores, observador) y si hay movimiento. */
function calcEngine(root, STATIC) {
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ease = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2); // easeInOutCubic
  const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (hash(i) * (1 - u) + hash(i + 1) * u) * 2 - 1; };
  const RAF = window.requestAnimationFrame.bind(window);

  // Eased rise to 1 + os, then a damped oscillator released from rest: 1–2 swings, each smaller and slower.
  function fillCurve(t, rise, os) {
    if (t <= 0) return 0;
    if (t < rise) return (1 + os) * ease(t / rise);
    const s = t - rise, a = 3.4, w = 8.4 / (1 + 0.35 * s);
    return 1 + os * Math.exp(-a * s) * (Math.cos(w * s) + (a / w) * Math.sin(w * s));
  }

  // One animated value: 'fill' / 'drain' tweens for the choreography, a spring for input changes.
  class Chan {
    constructor(os = 0.03, z = 0.74) { this.x = 0; this.v = 0; this.to = 0; this.from = 0; this.os = os; this.z = z; this.mode = 'wait'; this.t = 0; this.rise = 1.5; this.eps = 1e-6; }
    set(to) {
      if (!isFinite(to) || to === this.to) return;
      this.from = this.shown(); this.to = to; this.hit = false;
      if (this.mode === 'idle' || (this.mode === 'fill' && this.t > 0)) this.mode = 'spring'; // blend, never restart
    }
    snap() { this.x = this.from = this.to; this.v = 0; this.mode = 'idle'; this.hit = true; }
    play(delay, rise, drain) {
      this.rise = rise; this.t = -delay; this.hit = false;
      if (drain && this.x > this.eps) { this.mode = 'drain'; this.d0 = this.x; this.td = 0; this.dd = drain; }
      else { this.mode = 'fill'; this.x = 0; this.v = 0; this.from = 0; }
    }
    step(dt) {
      const px = this.x;
      if (this.mode === 'drain') {
        this.td += dt; this.x = this.d0 * (1 - ease(Math.min(1, this.td / this.dd)));
        if (this.td >= this.dd) { this.mode = 'fill'; this.x = 0; this.from = 0; this.hit = false; }
      } else if (this.mode === 'fill') {
        this.t += dt;
        if (this.t > this.rise + 1.5) { this.x = this.to; this.mode = 'idle'; }
        else this.x = this.to * fillCurve(this.t, this.rise, this.os);
      } else if (this.mode === 'spring') {
        const w = TAU * 1.05, z = this.z; let n = Math.ceil(dt * 240); const h = dt / n;
        while (n--) { this.v += (-w * w * (this.x - this.to) - 2 * z * w * this.v) * h; this.x += this.v * h; }
        if (Math.abs(this.x - this.to) < this.eps && Math.abs(this.v) < this.eps * 4) this.snap();
        return true;
      } else return false;
      this.v = dt > 0 ? (this.x - px) / dt : 0;
      return true;
    }
    // number shown for this value: follows the liquid until it first reaches the target, then holds it —
    // the liquid may overshoot and settle, the number lands once and never goes backwards
    shown() {
      if (this.mode === 'drain') return this.x;
      if (!this.hit) { const d = this.to - this.from; this.hit = d > 0 ? this.x >= this.to : d < 0 ? this.x <= this.to : true; }
      return this.hit ? this.to : this.x;
    }
  }

  function pill(c, x, y, w, h) {
    const r = Math.min(w, h) / 2;
    c.beginPath(); c.moveTo(x + r, y);
    c.arc(x + w - r, y + r, r, -Math.PI / 2, 0); c.lineTo(x + w, y + h - r);
    c.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); c.lineTo(x + r, y + h);
    c.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); c.lineTo(x, y + r);
    c.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5); c.closePath();
  }
  function band(c, x, w, bot, ys, n, f) { // liquid below the surface scaled to fraction f of its depth
    c.beginPath(); c.moveTo(x - 2, bot + 2);
    for (let i = 0; i <= n; i++) c.lineTo(x + (i / n) * w, bot - (bot - ys[i]) * f);
    c.lineTo(x + w + 2, bot + 2); c.closePath();
  }
  function edge(c, x, w, bot, ys, n, f) {
    c.beginPath();
    for (let i = 0; i <= n; i++) { const px = x + (i / n) * w, py = bot - (bot - ys[i]) * f; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  }
  const fitFont = (c, text, weight, size, maxW, font) => { let s = size; do { c.font = `${weight} ${s}px ${font}`; } while (c.measureText(text).width > maxW && --s > 9); };

  // A pill-shaped vessel holding stacked liquid segments (bottom → top). Segments with clear:true are saved water.
  class Vessel {
    constructor(segs, dir, name) {
      this.segs = segs.map(s => Object.assign({ c: new Chan() }, s));
      this.dir = dir; this.name = name; this.k = dir > 0 ? 0.8 : 1.25; // neighbours lean opposite ways; asymmetric meniscus
      this.ph = rnd(0, TAU); this.sp = rnd(0.82, 1.18);
      this.tilt = 0; this.tv = 0; this.tiltTo = null; this.E = this.Ek = 0.12; this.rip = [];
      this.H = 0; this.hv = 0; this.lag = 0; this.fresh = true; this.x = this.y = this.w = this.h = 0;
      this.bub = []; for (let i = 3 + Math.floor(Math.random() * 4); i > 0; i--) this.bub.push(this.newBub(rnd(0, 220)));
    }
    newBub(y) { return { u: rnd(0.2, 0.8), y, sp: rnd(12, 30), r: rnd(1.1, 3), wf: rnd(1.3, 2.6), wp: rnd(0, TAU), wa: rnd(0.8, 2.4) }; }
    total() { let s = 0; for (const g of this.segs) s += Math.max(0, g.c.x); return s; }
    cost(target) { let s = 0; for (const g of this.segs) if (!g.clear) s += Math.max(0, target ? g.c.to : g.c.shown()); return s; }
    play(delay, rise, drain, savedDelay) { for (const g of this.segs) g.c.play(g.clear ? delay + savedDelay : delay, g.clear ? 1.25 : rise, drain); }
    kick(e, xp) { this.Ek = Math.max(this.Ek, e); if (xp != null && this.rip.length < 5) this.rip.push({ x: xp, age: 0, a: 1.6 + 2.4 * e }); }
    step(dt, T, scale) {
      let moving = false;
      for (const g of this.segs) { g.c.eps = scale * 2e-5; moving = g.c.step(dt) || moving; }
      const H = clamp(this.total() / scale, 0, 1) * this.h, hv = this.fresh || dt <= 0 ? 0 : (H - this.H) / dt; // fresh = just resized
      if (!this.fresh) this.tv -= this.dir * 0.0032 * (hv - this.hv); // the level's acceleration sloshes the surface
      this.fresh = false; this.H = H; this.hv = hv;
      const idle = 0.011 * Math.sin(T * 0.41 * this.sp + this.ph) + 0.006 * Math.sin(T * 0.93 * this.sp + this.ph * 2.3);
      const to = this.tiltTo == null ? idle : this.tiltTo, w = TAU * 1.25, z = 0.16;
      let n = Math.ceil(dt * 240); const h = dt / n;
      while (n--) { this.tv += (-w * w * (this.tilt - to) - 2 * z * w * this.tv) * h; this.tilt += this.tv * h; }
      this.tilt = clamp(this.tilt, -0.18, 0.18);
      this.Ek = 0.12 + (this.Ek - 0.12) * Math.exp(-dt / 2.4);       // energy decays slowly back to calm…
      this.E += (this.Ek - this.E) * (1 - Math.exp(-dt / 0.09));     // …but rises fast, never as a cut
      this.lag += (clamp(hv * 0.022, -3, 4.5) - this.lag) * (1 - Math.exp(-dt / 0.15)); // surface trails a rising level, then catches up
      for (let i = this.rip.length - 1; i >= 0; i--) { const r = this.rip[i]; r.age += dt; if (r.a * Math.exp(-r.age / 0.85) < 0.08) this.rip.splice(i, 1); }
      for (const b of this.bub) { b.y += b.sp * dt; if (b.y > H - 4) Object.assign(b, this.newBub(0)); }
      return moving;
    }
    surf(xp, T) { // upward displacement of the surface at xp (px from the vessel's left edge)
      const u = xp / this.w, E = this.E, m = 2.4 - this.lag;
      let d = this.tilt * (u - 0.5) * this.w + m * (0.65 - Math.sin(Math.PI * Math.pow(u, this.k)))
        + E * 2.4 * (0.6 * Math.sin(xp * 0.105 * this.sp + T * 2.1 * this.sp + this.ph) + 0.4 * Math.sin(xp * 0.171 - T * 1.37 * this.sp + this.ph * 1.7))
        + E * 1.4 * noise(xp * 0.045 + T * 0.33 + this.ph);
      for (const r of this.rip) {
        const a = r.a * Math.exp(-r.age / 0.85), dd = Math.abs(xp - r.x) - r.age * 75, s = 9 + 16 * r.age;
        d += a * Math.exp(-(dd * dd) / (s * s)) * Math.cos(dd * 0.3);
      }
      return d;
    }
    draw(c, T, C, o) {
      const { x, y, w, h } = this, bot = y + h, H = this.H;
      pill(c, x, y, w, h); c.fillStyle = C.glass; c.fill();
      c.save(); pill(c, x, y, w, h); c.clip();
      if (H > 0.4) {
        const n = Math.max(12, Math.round(w / 5));
        const ys = this.ys && this.ys.length === n + 1 ? this.ys : (this.ys = new Float32Array(n + 1));
        const damp = STATIC ? 0 : Math.min(1, H / 16);
        for (let i = 0; i <= n; i++) ys[i] = bot - H - this.surf((i / n) * w, T) * damp;
        const tot = this.total(); let cum = tot, costTot = 0;
        for (const g of this.segs) if (!g.clear) costTot += Math.max(0, g.c.x);
        for (let k = this.segs.length - 1; k >= 0 && cum > 0; k--) { // top layer first; each lower layer paints over it
          const g = this.segs[k];
          band(c, x, w, bot, ys, n, cum / tot);
          if (g.clear) { c.globalAlpha = 0.55; c.fillStyle = g.fill || C.saved; } else c.fillStyle = g.fill;
          c.fill(); c.globalAlpha = 1;
          cum -= Math.max(0, g.c.x);
        }
        const gr = c.createLinearGradient(0, bot - H, 0, bot); // depth: lighter near the surface, darker at the bottom
        gr.addColorStop(0, 'rgba(255,255,255,0.16)'); gr.addColorStop(0.4, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.2)');
        band(c, x, w, bot, ys, n, 1); c.fillStyle = gr; c.fill();
        if (!STATIC) for (const b of this.bub) {
          const a = clamp(b.y / 14, 0, 1) * clamp((H - 4 - b.y) / 16, 0, 1) * 0.8;
          if (a < 0.02) continue;
          c.globalAlpha = a; c.beginPath(); c.arc(x + b.u * w + Math.sin(T * b.wf + b.wp) * b.wa, bot - b.y, b.r, 0, TAU);
          c.fillStyle = 'rgba(255,255,255,0.22)'; c.fill(); c.lineWidth = 0.8; c.strokeStyle = 'rgba(255,255,255,0.75)'; c.stroke();
        }
        c.globalAlpha = 1;
        if (costTot > 0 && costTot < tot - tot * 1e-4) { edge(c, x, w, bot, ys, n, costTot / tot); c.lineWidth = 1.2; c.strokeStyle = 'rgba(255,255,255,0.7)'; c.stroke(); }
        edge(c, x, w, bot, ys, n, 1); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,0.14)'; c.stroke();
        c.lineWidth = 1.4; c.strokeStyle = 'rgba(255,255,255,0.8)'; c.stroke();
        if (o.inside) { // labels inside each band, only where the band is tall enough to read
          const depth = bot - ys[n >> 1]; let acc = 0;
          c.textAlign = 'center'; c.textBaseline = 'middle';
          for (const g of this.segs) {
            const val = Math.max(0, g.c.x); if (val <= 0) continue;
            const y1 = bot - depth * (acc / tot), y2 = bot - depth * ((acc + val) / tot), bh = y1 - y2; acc += val;
            const a = clamp((bh - 20) / 12, 0, 1); if (a <= 0) continue;
            const cy = (y1 + y2) / 2, two = bh >= 40, name = o.tr(g.short);
            c.globalAlpha = a; c.fillStyle = g.clear ? C.ink : g.ink || '#fff';
            c.font = `650 11px ${C.font}`;
            if (c.measureText(name).width <= w - 10) c.fillText(name, x + w / 2, two ? cy - 8 : cy);
            if (two) { const s = o.fmt(g.c.shown(), true); c.font = `750 12px ${C.font}`; if (c.measureText(s).width <= w - 8) c.fillText(s, x + w / 2, cy + 8); }
          }
          c.globalAlpha = 1;
        }
      }
      const gl = c.createLinearGradient(x, 0, x + w, 0); // glass gloss
      gl.addColorStop(0.08, 'rgba(255,255,255,0)'); gl.addColorStop(0.19, 'rgba(255,255,255,0.3)'); gl.addColorStop(0.3, 'rgba(255,255,255,0)');
      gl.addColorStop(0.8, 'rgba(255,255,255,0)'); gl.addColorStop(0.87, 'rgba(255,255,255,0.12)'); gl.addColorStop(0.94, 'rgba(255,255,255,0)');
      c.fillStyle = gl; c.fillRect(x, y, w, h);
      c.restore();
      pill(c, x + 0.5, y + 0.5, w - 1, h - 1); c.lineWidth = 1.2; c.strokeStyle = C.rim; c.stroke();
    }
  }

  // Shared bits of a chart canvas: size (DPR capped at 2), tooltip, pointer and keyboard.
  class Chart {
    constructor(cv, o) {
      this.cv = cv; this.ctx = cv.getContext('2d'); this.o = o; this.tip = cv.parentNode.querySelector('.bc-ttip');
      this.W = this.H = 0; this.cur = -1; this.kb = -1;
      const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.addEventListener('pointermove', e => { const [px, py] = at(e); this.point(px, py, e.buttons > 0); });
      cv.addEventListener('pointerdown', e => { const [px, py] = at(e); this.point(px, py, true, true); clearTimeout(this.tt); });
      cv.addEventListener('pointerup', e => { this.release(); if (e.pointerType !== 'mouse') this.later(); });
      cv.addEventListener('pointercancel', () => { this.release(); this.hide(); });
      cv.addEventListener('pointerleave', e => { this.release(); this.cur = -1; if (e.pointerType === 'mouse') this.hide(); });
      cv.addEventListener('focus', () => this.key(0));
      cv.addEventListener('blur', () => { this.kb = -1; this.hide(); });
      cv.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (d) { e.preventDefault(); this.key(d); } else if (e.key === 'Escape') this.hide(); else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.key(0, true); }
      });
    }
    fit() {
      const w = this.cv.clientWidth, h = this.cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
      if (!w || !h || (w === this.W && h === this.H && this.d === d)) return;
      this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); this.ctx.setTransform(d, 0, 0, d, 0, 0);
      this.W = w; this.H = h; this.d = d; this.layout();
    }
    show(html, px, py) {
      this.tip.innerHTML = html;
      const tw = this.tip.offsetWidth, th = this.tip.offsetHeight;
      const l = clamp(px - tw / 2, 0, this.W - tw), t = py - th - 14 < 0 ? py + 18 : py - th - 14;
      this.tip.style.transform = `translate(${l}px, ${t + this.cv.offsetTop}px)`; this.tip.classList.add('is-on');
    }
    hide() { this.tip.classList.remove('is-on'); }
    later() { clearTimeout(this.tt); this.tt = setTimeout(() => this.hide(), 3200); }
    release() {}
  }

  class Bars extends Chart {
    constructor(cv, vessels, o) { super(cv, o); this.vs = vessels; this.scale = new Chan(0, 1); }
    setScale(v) { v = Math.max(1, v); if (this.scale.mode === 'wait') { this.scale.to = v; this.scale.snap(); } else this.scale.set(v); }
    layout() {
      const n = this.vs.length, top = 12, h = this.H - top - 54;
      if (this.o.side) { const v = this.vs[0]; Object.assign(v, { x: 6, y: top, w: Math.min(118, this.W * 0.3), h, fresh: true }); return; }
      const three = n > 2, vw = Math.min(three ? 118 : 132, this.W * (three ? 0.29 : 0.3)), gap = this.gap = Math.min(three ? 56 : 80, this.W * (three ? 0.06 : 0.14)), x0 = (this.W - n * vw - (n - 1) * gap) / 2;
      this.vs.forEach((v, i) => Object.assign(v, { x: x0 + i * (vw + gap), y: top, w: vw, h, fresh: true }));
    }
    step(dt, T) { this.scale.eps = 1e-3; let m = this.scale.step(dt); for (const v of this.vs) m = v.step(dt, T, Math.max(1, this.scale.x)) || m; return m; }
    draw(T) {
      const c = this.ctx, C = this.o.colors; c.clearRect(0, 0, this.W, this.H);
      for (const v of this.vs) {
        v.draw(c, T, C, this.o);
        const cx = this.o.side ? v.x : v.x + v.w / 2, maxW = this.o.side ? this.W - 12 : v.w + this.gap - 8;
        c.textAlign = this.o.side ? 'left' : 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = C.muted;
        fitFont(c, this.o.tr(v.name), 650, 12.5, maxW, C.font); c.fillText(this.o.tr(v.name), cx, v.y + v.h + 21);
        const val = this.o.fmt(v.cost(false), this.o.short); c.fillStyle = C.ink;
        fitFont(c, val, 800, 15, maxW, C.font); c.fillText(val, cx, v.y + v.h + 41);
      }
      if (this.o.side) this.side(c, C);
    }
    side(c, C) { // labels to the right of a single stacked vessel, with leader lines
      const v = this.vs[0], sc = Math.max(1, this.scale.x), bot = v.y + v.h, lx = v.x + v.w + 26, items = [];
      let acc = 0, all = 0;
      for (const g of v.segs) all += Math.max(0, g.c.to);
      for (const g of v.segs) {
        const val = Math.max(0, g.c.x), bh = (val / sc) * v.h;
        if (g.c.to > 0) items.push({ g, yc: bot - ((acc + val / 2) / sc) * v.h, ly: 0, a: clamp(bh / 8, 0, 1) });
        acc += val;
      }
      items.sort((p, q) => p.yc - q.yc);
      items.forEach((it, i) => { it.ly = Math.max(it.yc, i ? items[i - 1].ly + 31 : v.y + 12); });
      const over = items.length ? items[items.length - 1].ly - (bot - 6) : 0;
      if (over > 0) for (const it of items) it.ly -= over;
      for (const it of items) {
        c.globalAlpha = it.a; c.strokeStyle = C.rim; c.lineWidth = 1;
        c.beginPath(); c.moveTo(v.x + v.w + 3, it.yc); c.lineTo(lx - 6, it.ly); c.stroke();
        c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = it.g.hl ? C.navy : C.ink;
        fitFont(c, this.o.tr(it.g.short), it.g.hl ? 750 : 600, 12, this.W - lx - 4, C.font); c.fillText(this.o.tr(it.g.short), lx, it.ly - 2);
        const pct = all > 0 ? Math.round((it.g.c.to / all) * 100) : 0, s = `${this.o.fmt(it.g.c.shown(), true)} · ${pct} %`;
        c.fillStyle = C.muted; fitFont(c, s, 650, 12, this.W - lx - 4, C.font); c.fillText(s, lx, it.ly + 13);
      }
      c.globalAlpha = 1;
    }
    hit(px) { return this.vs.findIndex(v => px >= v.x - 10 && px <= v.x + v.w + 10); }
    point(px, py, drag, tap) {
      const i = this.hit(px);
      if (i !== this.cur || tap) { this.cur = i; if (i >= 0) this.vs[i].kick(tap ? 1 : 0.7, px - this.vs[i].x); }
      this.vs.forEach((v, k) => { v.tiltTo = k === i ? clamp((px - v.x - v.w / 2) / (v.w / 2), -1, 1) * (drag ? 0.11 : 0.045) : null; });
      if (i < 0) return this.hide();
      this.show(this.tipHtml(this.vs[i], py), px, py); this.o.wake();
    }
    release() { for (const v of this.vs) v.tiltTo = null; }
    key(d, tap) {
      this.kb = this.kb < 0 ? 0 : (this.kb + d + this.vs.length) % this.vs.length;
      const v = this.vs[this.kb]; v.kick(tap ? 1 : 0.6, v.w / 2);
      this.show(this.tipHtml(v, v.y + v.h - v.H), v.x + v.w / 2, v.y + v.h - v.H); this.o.wake();
    }
    tipHtml(v, py) {
      const sc = Math.max(1, this.scale.x), bot = v.y + v.h; let acc = 0, seg = null;
      for (const g of v.segs) { const val = Math.max(0, g.c.to), y1 = bot - (acc / sc) * v.h, y2 = bot - ((acc + val) / sc) * v.h; if (val > 0 && py <= y1 && py >= y2) seg = g; acc += val; }
      const tr = (k) => esc(this.o.tr(k)), f = this.o.fmt, total = `${tr(v.name)}: ${f(v.cost(true))} ${tr('perYear')}`;
      return seg ? `<b>${tr(seg.long)}</b><span>${f(seg.c.to)}</span><span>${total}</span>` : `<b>${total}</b>`;
    }
  }

  class Line extends Chart {
    constructor(cv, o) { super(cv, o); this.a = new Chan(); this.b = new Chan(); this.ym = new Chan(0, 1); this.rev = new Chan(0); this.cla = new Chan(0); this.E = this.Ek = 0.12; this.rev.to = this.cla.to = 1; }
    set(a, b) {
      // axis top from 1, 2, 3, 4, 6, 8, 10 × 10ⁿ so its four ticks land on round values
      const top = Math.max(a, b) * this.o.years, p = Math.pow(10, Math.floor(Math.log10(Math.max(1, top)))), m = [1, 2, 3, 4, 6, 8, 10].find(k => k * p >= top) * p;
      for (const [ch, v] of [[this.a, a], [this.b, b], [this.ym, m]]) { if (ch.mode === 'wait') { ch.to = v; ch.snap(); } else ch.set(v); }
    }
    play(delay, drain) { this.rev.play(delay, 1.55, drain); this.cla.play(delay + 1.05, 0.9, drain); }
    layout() {}
    step(dt) {
      for (const ch of [this.a, this.b, this.ym]) ch.eps = Math.max(1, this.ym.x) * 1e-5;
      this.rev.eps = this.cla.eps = 1e-4;
      let m = false; for (const ch of [this.a, this.b, this.ym, this.rev, this.cla]) m = ch.step(dt) || m;
      this.Ek = 0.12 + (this.Ek - 0.12) * Math.exp(-dt / 2.4); this.E += (this.Ek - this.E) * (1 - Math.exp(-dt / 0.09));
      return m;
    }
    geo() { const L = 62, R = 26, Tp = 14, B = 28; return { L, R, Tp, B, pw: this.W - L - R, ph: this.H - Tp - B }; }
    draw(T) {
      const c = this.ctx, C = this.o.colors, N = this.o.years, { L, Tp, pw, ph } = this.geo(), ym = Math.max(1, this.ym.x);
      const X = yr => L + (yr / N) * pw, Y = v => Tp + ph - (v / ym) * ph;
      c.clearRect(0, 0, this.W, this.H);
      c.font = `550 11px ${C.font}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const v = (ym * i) / 4, py = Math.round(Y(v)) + 0.5;
        c.strokeStyle = C.grid; c.beginPath(); c.moveTo(L, py); c.lineTo(L + pw, py); c.stroke();
        c.fillStyle = C.muted; c.fillText(this.o.fmt(v, true), L - 8, py);
      }
      c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      for (let yr = 0; yr <= N; yr++) c.fillText(yr ? this.o.tr('yearN')(yr) : this.o.tr('now'), X(yr), this.H - 8);
      const rv = clamp(this.rev.x, 0, 1); if (rv <= 0) return;
      const F = 46, xf = L + rv * (pw + F), xe = Math.min(xf, L + pw), A = this.a.x, Bv = this.b.x, E = STATIC ? 0 : this.E;
      const n = Math.max(1, Math.ceil((xe - L) / 4)), xs = [], y1 = [], y2 = [];
      for (let i = 0; i <= n; i++) { // the liquid trails the drawing front, so it visibly flows in from the left
        const px = L + ((xe - L) * i) / n, yr = ((px - L) / pw) * N, q = clamp((xf - px) / F, 0, 1), mm = q * q * (3 - 2 * q);
        const vb = Bv * yr * mm, gap = Math.max(0, A - Bv) * yr * mm, t1 = Y(vb), t2 = Y(vb + gap);
        xs.push(px); y1.push(t1); y2.push(t2 - E * 1.6 * Math.sin(px * 0.06 + T * 1.7) * clamp((t1 - t2) / 14, 0, 1));
      }
      const area = (top, bottom) => { c.beginPath(); c.moveTo(xs[0], top[0]); for (let i = 1; i <= n; i++) c.lineTo(xs[i], top[i]); for (let i = n; i >= 0; i--) c.lineTo(xs[i], bottom ? bottom[i] : Tp + ph); c.closePath(); };
      const g1 = c.createLinearGradient(0, Tp, 0, Tp + ph); g1.addColorStop(0, C.teal); g1.addColorStop(1, C.navy);
      area(y1); c.globalAlpha = 0.85; c.fillStyle = g1; c.fill();
      const k = clamp(this.cla.x, 0, 1), mix = C.murkyRGB.map((m, i) => Math.round(m + (C.savedRGB[i] - m) * k)); // murky water clears into savings
      area(y2, y1); c.globalAlpha = 0.9; c.fillStyle = `rgb(${mix})`; c.fill();
      if (!STATIC && k > 0) { // slow sheen across the saved water
        c.save(); area(y2, y1); c.clip();
        const sx = L + (((T * 0.06) % 1.4) - 0.2) * pw, gs = c.createLinearGradient(sx - 60, 0, sx + 60, 0);
        gs.addColorStop(0, 'rgba(255,255,255,0)'); gs.addColorStop(0.5, `rgba(255,255,255,${0.22 * k})`); gs.addColorStop(1, 'rgba(255,255,255,0)');
        c.globalAlpha = 1; c.fillStyle = gs; c.fillRect(L, Tp, pw, ph); c.restore();
      }
      c.globalAlpha = 1;
      c.save(); c.beginPath(); c.rect(L - 6, 0, xf - L + 6, this.H); c.clip();
      for (const [v, col] of [[A, C.murky], [Bv, C.navy]]) {
        c.beginPath(); c.moveTo(X(0), Y(0)); c.lineTo(X(N), Y(v * N)); c.lineWidth = 2.5; c.strokeStyle = col; c.stroke();
        for (let yr = 1; yr <= N; yr++) { c.beginPath(); c.arc(X(yr), Y(v * yr), this.cur === yr ? 5 : 3.2, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 2; c.stroke(); }
      }
      c.restore();
      const ly = Math.max(0.5, N - 1.5), th = Y(Bv * ly) - Y(A * ly); // between two year markers, not on one
      const lab = this.o.tr('cumSaved'), room = pw / N - 10;
      fitFont(c, lab, 700, 11.5, room, C.font);
      if (k > 0.3 && th >= 22 && xf > X(ly) + 40 && c.measureText(lab).width <= room) { // too narrow: the legend names it
        c.globalAlpha = clamp((k - 0.3) / 0.4, 0, 1); c.fillStyle = C.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(lab, X(ly), (Y(Bv * ly) + Y(A * ly)) / 2); c.globalAlpha = 1;
      }
      if (this.cur > 0) { c.strokeStyle = C.rim; c.lineWidth = 1; c.beginPath(); c.moveTo(X(this.cur) + 0.5, Tp); c.lineTo(X(this.cur) + 0.5, Tp + ph); c.stroke(); }
    }
    point(px, py, drag, tap) {
      const { L, pw } = this.geo(), yr = Math.round(clamp((px - L) / pw, 0, 1) * this.o.years);
      if (yr !== this.cur || tap) { this.cur = yr; this.Ek = Math.max(this.Ek, tap ? 1 : 0.7); }
      if (yr < 1) return this.hide();
      this.tipAt(yr, px, py);
    }
    tipAt(yr, px, py) {
      const tr = (k) => esc(this.o.tr(k)), f = this.o.fmt, a = this.a.to * yr, b = this.b.to * yr;
      this.show(`<b>${esc(this.o.tr('cum')(yr))}</b><span>${tr('without')}: ${f(a)}</span><span>${tr('with')}: ${f(b)}</span><span>${tr('saved')}: ${f(Math.max(0, a - b))}</span>`, px, py);
      this.o.wake();
    }
    key(d, tap) {
      const N = this.o.years; this.kb = this.kb < 1 ? N : ((this.kb - 1 + d + N) % N) + 1; this.cur = this.kb; this.Ek = Math.max(this.Ek, tap ? 1 : 0.6);
      const { L, Tp, pw, ph } = this.geo(); this.tipAt(this.kb, L + (this.kb / N) * pw, Tp + ph / 2);
    }
    hide() { this.cur = -1; super.hide(); }
  }

  // One requestAnimationFrame loop for every chart; paused off-screen and in hidden tabs.
  function makeLoop(charts, onFrame) {
    let on = false, last = 0, T = 0, inView = true, dead = false;
    const shown = ch => !ch.cv.closest('details:not([open])'); // a folded chart keeps its values but draws nothing
    const tick = now => {
      if (dead || !inView || document.hidden) { on = false; return; }
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; T += dt; // delta time; long gaps are clamped
      for (const ch of charts) { const s = shown(ch); if (s) ch.fit(); ch.step(dt, T); if (s) ch.draw(T); }
      onFrame();
      RAF(tick);
    };
    const wake = () => { if (dead || on || STATIC || !inView || document.hidden) return; on = true; last = performance.now(); RAF(tick); };
    const drawStatic = () => { for (const ch of charts) { const s = shown(ch); if (s) ch.fit(); ch.step(0, T); if (s) ch.draw(T); } onFrame(); };
    const io = new IntersectionObserver(es => { inView = es[0].isIntersecting; wake(); });
    io.observe(root);
    document.addEventListener('visibilitychange', wake);
    const destroy = () => { dead = true; io.disconnect(); document.removeEventListener('visibilitychange', wake); };
    return { wake, drawStatic, destroy };
  }
  const cssVar = n => getComputedStyle(root).getPropertyValue(n).trim();
  const rgb = hex => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex) || [0, '80', '80', '80']; return [1, 2, 3].map(i => parseInt(m[i], 16)); };
  function colors() {
    const C = { font: getComputedStyle(root).fontFamily, ink: cssVar('--bc-ink'), muted: cssVar('--bc-muted'), navy: cssVar('--bc-navy'), teal: cssVar('--bc-teal'), sky: cssVar('--bc-sky'), glass: cssVar('--bc-glass'), rim: cssVar('--bc-rim'), saved: cssVar('--bc-saved'), murky: cssVar('--bc-murky-1'), grid: 'rgba(43,46,130,0.08)' };
    C.murkyRGB = rgb(C.murky); C.savedRGB = rgb(C.saved);
    return C;
  }
  return { Vessel, Bars, Line, makeLoop, colors, cssVar, rnd };
}

/** Lo común de las dos calculadoras: textos, formato de números, ayudas y desplegables. */
function calcBase(kind, root, sc) {
  const pre = kind === 'hogar' ? 'calc.h.' : 'calc.i.';
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => Array.from(root.querySelectorAll(s));
  // t() y no plainText(): la nota de la tabla usa «*» como llamada al pie, no como énfasis
  const raw = (k) => t(kv('textos', (kv('textos', pre + k) !== undefined ? pre : 'calc.') + k));
  const fillT = (k, vars) => raw(k).replace(/\{(\w+)\}/g, (m, n) => (vars[n] != null ? String(vars[n]) : m));
  const FN = { yearN: (n) => fillT('yearN', { n }), cum: (n) => (n === 1 ? raw('cum1') : fillT('cum', { n })) };
  const tr = (k) => FN[k] || raw(k);
  const nfs = {};
  function num(v, compact, dec) {
    const key = LANG + (compact ? 'c' : '') + (dec ? 'd' : '');
    if (!nfs[key]) {
      const loc = LANG === 'es' ? 'es-CO' : 'en-US';
      nfs[key] = new Intl.NumberFormat(loc, compact ? { notation: 'compact', maximumFractionDigits: 1 } : { maximumFractionDigits: dec ? 2 : 0 });
    }
    return nfs[key].format(v);
  }
  const money = (v, compact) => (v < -0.5 ? '−' : '') + '$' + num(Math.abs(compact ? v : Math.round(v)), compact) + (compact ? '' : ' COP');
  /** Solo dígitos (sin negativos); un final ",dd" (ES) o ".dd" (EN) se lee como decimales. */
  function parseNum(str) {
    const s = String(str).replace(/[^\d.,]/g, '');
    if (!/\d/.test(s)) return null;
    const i = s.lastIndexOf(LANG === 'es' ? ',' : '.');
    const dec = i >= 0 && /^\d{1,2}$/.test(s.slice(i + 1));
    const v = parseFloat((dec ? s.slice(0, i) : s).replace(/\D/g, '') + (dec ? '.' + s.slice(i + 1) : ''));
    return isFinite(v) ? v : null;
  }
  const out = {};
  $$('[data-out]').forEach((el) => {
    out[el.dataset.out] = el;
  });
  function applyText() {
    $$('[data-i18n]').forEach((el) => {
      el.textContent = tr(el.dataset.i18n);
    });
    $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', tr(el.dataset.i18nAria)));
    $$('.bc-tip').forEach((b) => b.setAttribute('aria-label', tr('tipAria')));
  }
  /** Ayudas de los campos: al pasar, enfocar o tocar. */
  function bindTips() {
    const tipbox = $('.bc-tipbox');
    let owner = null;
    const show = (b) => {
      owner = b;
      tipbox.textContent = tr(b.dataset.tip);
      b.setAttribute('aria-describedby', tipbox.id);
      const r = b.getBoundingClientRect();
      const w = tipbox.offsetWidth;
      tipbox.style.left = clamp(r.left + r.width / 2 - w / 2, 16, window.innerWidth - w - 16) + 'px';
      tipbox.style.top = r.bottom + 8 + 'px';
      tipbox.classList.add('is-on');
    };
    const hide = () => {
      if (owner) owner.removeAttribute('aria-describedby');
      owner = null;
      tipbox.classList.remove('is-on');
    };
    $$('.bc-tip').forEach((b) => {
      b.addEventListener('mouseenter', () => show(b));
      b.addEventListener('mouseleave', hide);
      b.addEventListener('focus', () => show(b));
      b.addEventListener('blur', hide);
      b.addEventListener('click', () => (owner === b && tipbox.classList.contains('is-on') ? hide() : show(b)));
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hide();
    });
    sc.on(window, 'scroll', hide, { passive: true });
  }
  /** Desplegables: un repintado (idioma, panel) los deja como estaban; entrar a la ruta los deja cerrados. `onOpen` llena el gráfico. */
  function bindFolds(repaint, onOpen) {
    $$('details[data-fold]').forEach((d) => {
      const id = kind + ':' + d.dataset.fold;
      let quiet = false;
      if (repaint && calcMemo.folds[id]) {
        quiet = true;
        d.open = true;
      } else calcMemo.folds[id] = false;
      d.addEventListener('toggle', () => {
        calcMemo.folds[id] = d.open;
        if (quiet) quiet = false;
        else if (d.open && onOpen) onOpen(d.dataset.fold);
      });
    });
  }
  return { $, $$, raw, fillT, tr, num, money, parseNum, out, applyText, bindTips, bindFolds };
}

/* ============================== Hogar ============================== */
const CALC_HTML_HOGAR = `<header class="bc-head">
  <div>
    <p class="bc-kicker" data-i18n="kicker"></p>
    <h1 class="bc-title" tabindex="-1" data-i18n="title"></h1>
    <p class="bc-sub" data-i18n="sub"></p>
  </div>
</header>

<div class="bc-grid">
  <form class="bc-card bc-inputs" novalidate>
    <h3 class="bc-h3" data-i18n="inputs"></h3>
    <fieldset class="bc-field" style="--i:1">
      <legend class="bc-label"><span data-i18n="system"></span><button type="button" class="bc-tip" data-tip="system_tip">i</button></legend>
      <div class="bc-seg">
        <label><input type="radio" name="bch-system" value="septic"><span data-i18n="sys_septic"></span></label>
        <label><input type="radio" name="bch-system" value="grease"><span data-i18n="sys_grease"></span></label>
        <label><input type="radio" name="bch-system" value="other"><span data-i18n="sys_other"></span></label>
      </div>
    </fieldset>
    <div class="bc-field" style="--i:2">
      <div class="bc-label"><label for="bch-people" data-i18n="people"></label><button type="button" class="bc-tip" data-tip="people_tip">i</button></div>
      <div class="bc-range"><input type="range" id="bch-people" min="1" step="1"><output id="bch-people-out" for="bch-people"></output></div>
    </div>
    <div class="bc-field" style="--i:3">
      <div class="bc-label"><label for="bch-years" data-i18n="years"></label><button type="button" class="bc-tip" data-tip="years_tip">i</button></div>
      <div class="bc-range"><input type="range" id="bch-years" min="0" step="1"><output id="bch-years-out" for="bch-years"></output></div>
    </div>
    <div class="bc-field" style="--i:4">
      <div class="bc-label"><label for="bch-cost-extraction" data-i18n="costExtraction"></label><button type="button" class="bc-tip" data-tip="costExtraction_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bch-cost-extraction" data-money="extraction" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="extraction"></p>
    </div>
    <div class="bc-field" style="--i:5">
      <div class="bc-label"><label for="bch-cost-unclog" data-i18n="costUnclog"></label><button type="button" class="bc-tip" data-tip="costUnclog_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bch-cost-unclog" data-money="unclog" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="unclog"></p>
    </div>
  </form>

  <section class="bc-card bc-results" aria-labelledby="bch-hero-label">
    <div class="bc-res-head">
      <div>
        <p class="bc-hero-label" id="bch-hero-label" data-i18n="headline"></p>
        <p class="bc-hero" aria-hidden="true" data-out="hero"></p>
        <p class="bc-hero-sub" aria-hidden="true" data-out="heroSub"></p>
        <p class="bc-feeline" data-out="feeLine"></p>
      </div>
      <button type="button" class="bc-replay" data-act="replay" data-i18n-aria="replay"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>
    </div>
    <p class="bc-sr" aria-live="polite" data-out="live"></p>
    <p class="bc-note" data-out="note"></p>

    <div class="bc-chart">
      <h4 data-i18n="barsTitle"></h4>
      <canvas data-chart="bars" tabindex="0" role="img" style="height:320px"></canvas>
      <div class="bc-ttip" aria-hidden="true"></div>
    </div>

    <div class="bc-disclaimer">
      <p data-i18n="discShort"></p>
      <details class="bc-more" data-fold="more"><summary><span class="bc-moretxt" data-i18n="more"></span><span class="bc-less" data-i18n="less"></span></summary><p data-i18n="discLong"></p></details>
    </div>

    <details class="bc-fold" data-fold="line">
      <summary data-i18n="lineTitle"></summary>
      <div class="bc-chart">
        <canvas data-chart="line" tabindex="0" role="img" style="height:240px"></canvas>
        <div class="bc-ttip" aria-hidden="true"></div>
        <ul class="bc-legend">
          <li><i style="background:var(--bc-murky-1)"></i><span data-i18n="without"></span></li>
          <li><i style="background:linear-gradient(var(--bc-teal),var(--bc-navy))"></i><span data-i18n="with"></span></li>
          <li><i style="background:var(--bc-saved)"></i><span data-i18n="cumSaved"></span></li>
        </ul>
      </div>
    </details>

    <details class="bc-fold" data-fold="table">
      <summary data-i18n="tableTitle"></summary>
      <div class="bc-chart">
      <p class="bc-tnote" data-out="tableNote"></p>
      <div class="bc-tablewrap">
      <table class="bc-table" role="table">
        <caption class="bc-sr" data-i18n="tableTitle"></caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" data-i18n="colConcept"></th><th role="columnheader" data-i18n="without"></th><th role="columnheader" data-i18n="with"></th><th role="columnheader" data-i18n="colDiff"></th></tr></thead>
        <tbody role="rowgroup" data-out="table"></tbody>
      </table>
      </div>
      </div>
    </details>

    <div class="bc-after bc-actions">
      <a class="btn btn-navy" data-out="cta" target="_blank" rel="noopener"><span data-i18n="cta"></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <a class="btn btn-outline liquid" data-out="products" href="#/productos" data-i18n="products"></a>
    </div>
  </section>
</div>
<div class="bc-tipbox" role="tooltip" id="bch-tipbox"></div>`;
const CALC_CATS_HOGAR = ['extraction', 'unclog', 'repair', 'visit'];
const calcFin = (v) => (isFinite(v) && v > 0 ? v : 0);
function calcHogar(CONFIG, s) {
  const CATS = CALC_CATS_HOGAR;
  const fin = calcFin;
  // personas: hasta refPeople el multiplicador es 1; de ahí en adelante sube peopleExtraPerPerson por persona, sin tope
  const pm = s.people <= CONFIG.refPeople ? 1 : 1 + CONFIG.peopleExtraPerPerson * (s.people - CONFIG.refPeople);
  const f = pm * CONFIG.problemFactorFixed * Math.min(CONFIG.ageFactorMax, 1 + CONFIG.ageFactorPerYear * s.years);
  const cost = { extraction: s.extraction ?? CONFIG.costCop.extraction, unclog: s.unclog ?? CONFIG.costCop.unclog, repair: CONFIG.costCop.repair, visit: CONFIG.costCop.visit };
  const cats = CATS.map(k => { const now = fin(CONFIG.eventsPerYear[s.system][k] * f * cost[k]); return { k, now, with: fin(now * (1 - CONFIG.reduction[k])) }; });
  // programa: la misma mensualidad para todo sistema; hasta includedPeople personas es la base y cada persona de más suma su cuota
  const P = CONFIG.program, feeMonthly = fin(P.monthlyBaseCop + P.perExtraPersonMonthlyCop * Math.max(0, s.people - P.includedPeople));
  const fee = 12 * feeMonthly;
  const without = cats.reduce((a, c) => a + c.now, 0), residual = cats.reduce((a, c) => a + c.with, 0);
  return { cats, fee, feeMonthly, residual, without, with: residual + fee, savings: without - residual - fee };
}

function CalcHogar(container, props) {
  const sc = Scope();
  const CONFIG = STATE.calculadoras.hogar;
  const YEARS = STATE.calculadoras.years;
  const root = h('div', { class: 'bc-root', id: 'biooma-calc-hogar' });
  root.innerHTML = CALC_HTML_HOGAR;
  container.append(root);
  const B = calcBase('hogar', root, sc);
  const { $, $$, raw, fillT, tr, num, money, parseNum, out } = B;
  const S = (calcMemo.hogar = calcMemo.hogar || { system: 'septic', people: CONFIG.defaults.people, years: CONFIG.defaults.years, extraction: null, unclog: null });
  const sistema = props.query && props.query.get('sistema');
  if (sistema && Object.prototype.hasOwnProperty.call(CONFIG.eventsPerYear, sistema)) S.system = sistema;
  B.applyText();

  /* La vista se monta antes de entrar al documento: los colores (CSS) y las medidas se leen ya adentro. */
  let alive = true;
  let stop = null;
  queueMicrotask(() => {
    if (alive) stop = start();
  });

  function start() {
    const STATIC = isReduced();
    const { Vessel, Bars, Line, makeLoop, colors, cssVar, rnd } = calcEngine(root, STATIC);
    const C = colors();
    const M = [1, 2, 3, 4].map((i) => cssVar('--bc-murky-' + i));
    const CATS = CALC_CATS_HOGAR;
    const vWithout = new Vessel(CATS.map((k, i) => ({ key: k, short: 's_' + k, long: k, fill: M[i], ink: '#fff' })), 1, 'without');
    const vWith = new Vessel([
      { key: 'fee', short: 's_fee', long: 'fee', fill: C.sky, ink: C.ink },
      { key: 'residual', short: 's_residual', long: 'residual', fill: C.teal, ink: C.ink },
      { key: 'saved', short: 'saved', long: 'saved', clear: true },
    ], -1, 'with');
    const opt = { colors: C, tr, fmt: (v, compact) => money(v, compact), years: YEARS, wake: () => loop.wake() };
    const bars = new Bars($('[data-chart="bars"]'), [vWithout, vWith], Object.assign({ inside: true }, opt));
    const line = new Line($('[data-chart="line"]'), opt);
    const lineFold = $('[data-fold="line"]');
    let R = calcHogar(CONFIG, S);
    let played = false;
    let liveTimer = 0;
    const loop = makeLoop([bars, line], () => {
      const sv = vWith.segs[2].c.shown();
      const hero = R.without > 0 ? money(sv) : '—';
      const sub = R.without > 0 ? fillT('inYears', { n: YEARS, v: money(sv * YEARS) }) : '';
      if (out.hero.textContent !== hero) out.hero.textContent = hero;
      if (out.heroSub.textContent !== sub) out.heroSub.textContent = sub;
    });

    function update() {
      R = calcHogar(CONFIG, S);
      R.cats.forEach((c, i) => vWithout.segs[i].c.set(c.now));
      vWith.segs[0].c.set(R.fee);
      vWith.segs[1].c.set(R.residual);
      vWith.segs[2].c.set(Math.max(0, R.savings));
      bars.setScale(Math.max(R.without, R.with) * 1.06);
      line.set(R.without, R.with);
      paintText();
      if (STATIC) settle();
      else loop.wake();
    }
    /** Estado final sin olas, burbujas ni balanceo: movimiento reducido y repintados. */
    function settle() {
      for (const v of [vWithout, vWith]) for (const g of v.segs) g.c.snap();
      for (const ch of [line.a, line.b, line.ym, line.rev, line.cla, bars.scale]) ch.snap();
      loop.drawStatic();
    }
    function paintText() {
      const r = R;
      const N = YEARS;
      const cell = (v) => money(v).replace(' COP', '').replace('$', ''); // la moneda se nombra en la nota
      const row = (label, a, b, cls = '') => `<tr role="row" class="${cls}"><td role="rowheader">${esc(label)}</td><td role="cell">${cell(a)}</td><td role="cell">${cell(b)}</td><td role="cell">${cell(a - b)}</td></tr>`;
      let html = r.cats.map((c) => row(tr(c.k), c.now, c.with)).join('') + row(tr('fee'), 0, r.fee) + row(tr('annualCost'), r.without, r.with, 'is-total');
      for (let y = 1; y <= N; y++) html += row(tr('cum')(y), r.without * y, r.with * y, (y === 1 ? 'is-sep ' : '') + (y === N ? 'is-total' : ''));
      out.table.innerHTML = html;
      out.tableNote.textContent = tr('tableNote');
      out.feeLine.textContent = r.without > 0 ? fillT('feeLine', { v: '$' + num(Math.round(r.feeMonthly)) }) : '';
      out.note.textContent = r.without <= 0 ? tr('empty') : r.savings <= 0 ? tr('noSaving') : '';
      bars.cv.setAttribute('aria-label', fillT('ariaBars', { a: money(r.without), b: money(r.with) }));
      line.cv.setAttribute('aria-label', fillT('ariaLine', { n: N, a: money(r.without * N), b: money(r.with * N) }));
      clearTimeout(liveTimer); // se anuncia cuando la persona deja de cambiar datos
      liveTimer = setTimeout(() => {
        out.live.textContent = fillT('live', { v: money(Math.max(0, r.savings)), n: N, w: money(Math.max(0, r.savings) * N) });
      }, 700);
      for (const k of ['extraction', 'unclog']) {
        const inp = $(`[data-money="${k}"]`);
        inp.placeholder = num(Math.round(CONFIG.costCop[k]));
        if (document.activeElement !== inp) inp.value = S[k] == null ? '' : num(Math.round(S[k]));
      }
      // Fase 2: el mensaje lleva el caso de la persona (lo ve y lo envía ella); «Ver productos» abre su caso en el selector
      const msg = r.savings > 0 ? fillT('msg', { sistema: tr('sys_' + S.system), personas: S.people, v: money(r.savings) }) : tr('msg0');
      const href = mainWaHref(msg);
      out.cta.hidden = !href;
      if (href) out.cta.href = href;
      setWaOverride(msg);
      out.products.href = { septic: '#/productos?caso=pozo', grease: '#/productos?caso=grasa' }[S.system] || '#/productos';
    }
    const busy = (on) => $('.bc-results').setAttribute('aria-busy', String(on));
    function ripple() {
      for (const v of [vWithout, vWith]) v.kick(0.5, v.w / 2);
      line.Ek = Math.max(line.Ek, 0.5);
    }
    function play(replay) {
      if (STATIC) {
        root.classList.add('is-landed');
        return settle();
      }
      const d = replay ? 0.5 : 0;
      const t0 = 0.2 + rnd(0, 0.04);
      vWithout.play(t0, rnd(1.45, 1.7), d, 0);
      vWith.play(t0 + rnd(0.08, 0.16), rnd(1.45, 1.7), d, 1.05); // el agua ahorrada entra cuando el costo va en ~70 %
      if (lineFold.open) line.play(1.5, d);
      busy(true);
      sc.timeout(() => {
        root.classList.add('is-landed');
        busy(false);
      }, (d + 2.3) * 1000);
      loop.wake();
    }

    // Controles
    const people = $('#bch-people');
    const years = $('#bch-years');
    people.max = CONFIG.limits.peopleMax;
    years.max = CONFIG.limits.yearsMax;
    people.value = S.people;
    years.value = S.years;
    const yearsOut = (n) => (n >= CONFIG.limits.yearsMax ? fillT('yearsMax', { n }) : n === 1 ? raw('year1') : fillT('yearsOut', { n }));
    function syncRanges() {
      for (const el of [people, years]) el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min)) * 100 + '%');
      $('#bch-people-out').textContent = S.people;
      $('#bch-years-out').textContent = yearsOut(S.years);
    }
    people.addEventListener('input', () => {
      S.people = clamp(Math.round(+people.value) || 1, 1, CONFIG.limits.peopleMax);
      syncRanges();
      update();
    });
    years.addEventListener('input', () => {
      S.years = clamp(Math.round(+years.value) || 0, 0, CONFIG.limits.yearsMax);
      syncRanges();
      update();
    });
    $$('[name="bch-system"]').forEach((el) => {
      el.checked = el.value === S.system;
      el.addEventListener('change', () => {
        S.system = el.value;
        update();
      });
    });
    $$('[data-money]').forEach((inp) => {
      const k = inp.dataset.money;
      const hint = $(`[data-hint="${k}"]`);
      inp.addEventListener('input', () => {
        const v = parseNum(inp.value);
        const max = CONFIG.limits.moneyMaxCop;
        S[k] = v == null ? null : Math.min(v, max);
        hint.textContent = v != null && v > max ? fillT('max', { v: money(max) }) : v == null ? fillT('ref', { v: money(CONFIG.costCop[k]) }) : '';
        update();
      });
      inp.addEventListener('blur', paintText);
    });
    $('form').addEventListener('submit', (e) => e.preventDefault());
    // En celular el botón puede tocarse antes de que el resultado entre lo suficiente en pantalla: ahí el toque arranca el llenado
    $('[data-act="replay"]').addEventListener('click', () => (played ? play(true) : begin()));
    B.bindTips();
    B.bindFolds(props.repaint, () => {
      if (STATIC) settle();
      else {
        line.play(0.1, 0);
        loop.wake();
      }
    });

    root.classList.add('bc-js');
    if (STATIC) root.classList.add('bc-static');
    // La entrada de los botones solo se ve si están en pantalla al cargar; más abajo (celular) ya están listos cuando la persona llega
    if ($('.bc-after').getBoundingClientRect().top > window.innerHeight) root.classList.add('is-landed');
    syncRanges();
    update();
    const begin = () => {
      if (played) return;
      played = true;
      io.disconnect();
      play(false);
    };
    const io = new IntersectionObserver((es) => es[0].isIntersecting && begin(), { threshold: 0.2 });
    if (props.repaint) {
      played = true;
      root.classList.add('is-landed');
      settle();
      ripple();
      loop.wake();
    } else io.observe($('.bc-results'));
    const ro = new ResizeObserver(() => (STATIC ? loop.drawStatic() : loop.wake()));
    ro.observe(root);
    return () => {
      clearTimeout(liveTimer);
      io.disconnect();
      ro.disconnect();
      loop.destroy();
    };
  }

  return () => {
    alive = false;
    if (stop) stop();
    sc.destroy();
    root.remove();
  };
}

/* ============================== Industria ============================== */
const CALC_HTML_INDUSTRIA = `<header class="bc-head">
  <div>
    <p class="bc-kicker" data-i18n="kicker"></p>
    <h1 class="bc-title" tabindex="-1" data-i18n="title"></h1>
    <p class="bc-sub" data-i18n="sub"></p>
  </div>
</header>

<div class="bc-grid">
  <form class="bc-card bc-inputs" novalidate>
    <h3 class="bc-h3" data-i18n="inputs"></h3>
    <p class="bc-group" style="--i:1" data-i18n="g_op"></p>
    <div class="bc-field" style="--i:2">
      <div class="bc-label"><label for="bci-sector" data-i18n="sector"></label><button type="button" class="bc-tip" data-tip="sector_tip">i</button></div>
      <div class="bc-input"><select id="bci-sector">
        <option value="food" data-i18n="sec_food"></option>
        <option value="agro" data-i18n="sec_agro"></option>
        <option value="textile" data-i18n="sec_textile"></option>
        <option value="hotel" data-i18n="sec_hotel"></option>
        <option value="other" data-i18n="sec_other"></option>
      </select></div>
    </div>
    <div class="bc-row" style="--i:3">
      <div class="bc-field">
        <div class="bc-label"><label for="bci-flow" data-i18n="flow"></label><button type="button" class="bc-tip" data-tip="flow_tip">i</button></div>
        <div class="bc-input"><input type="text" inputmode="decimal" id="bci-flow" data-num="flow" data-max="flowM3Day" autocomplete="off"><span class="bc-unit bc-unit--post" data-i18n="u_flow"></span></div>
        <p class="bc-hint" data-hint="flow"></p>
      </div>
      <div class="bc-field">
        <div class="bc-label"><label for="bci-days" data-i18n="days"></label><button type="button" class="bc-tip" data-tip="days_tip">i</button></div>
        <div class="bc-input"><input type="text" inputmode="numeric" id="bci-days" data-num="days" data-max="days" autocomplete="off"><span class="bc-unit bc-unit--post" data-i18n="u_days"></span></div>
        <p class="bc-hint" data-hint="days"></p>
      </div>
    </div>

    <p class="bc-group" style="--i:4" data-i18n="g_load"></p>
    <label class="bc-check" style="--i:5"><input type="checkbox" id="bci-unknown"><span data-i18n="unknown"></span></label>
    <a class="calc-link" data-out="carac" href="#/servicios/caracterizacion" data-i18n="carac" style="--i:5"></a>
    <div class="bc-row" style="--i:6">
      <div class="bc-field">
        <div class="bc-label"><label for="bci-bod" data-i18n="bod"></label><button type="button" class="bc-tip" data-tip="bod_tip">i</button></div>
        <div class="bc-input"><input type="text" inputmode="decimal" id="bci-bod" data-num="bod" data-max="mgL" autocomplete="off"><span class="bc-unit bc-unit--post">mg/L</span></div>
        <p class="bc-hint" data-hint="bod"></p>
      </div>
      <div class="bc-field">
        <div class="bc-label"><label for="bci-tss" data-i18n="tss"></label><button type="button" class="bc-tip" data-tip="tss_tip">i</button></div>
        <div class="bc-input"><input type="text" inputmode="decimal" id="bci-tss" data-num="tss" data-max="mgL" autocomplete="off"><span class="bc-unit bc-unit--post">mg/L</span></div>
        <p class="bc-hint" data-hint="tss"></p>
      </div>
    </div>

    <p class="bc-group" style="--i:7" data-i18n="g_spend"></p>
    <div class="bc-field" style="--i:8">
      <div class="bc-label"><label for="bci-chemicals" data-i18n="chemicals"></label><button type="button" class="bc-tip" data-tip="chemicals_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bci-chemicals" data-money="chemicals" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="chemicals"></p>
    </div>
    <div class="bc-field" style="--i:9">
      <div class="bc-label"><label for="bci-energy" data-i18n="energy"></label><button type="button" class="bc-tip" data-tip="energy_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bci-energy" data-money="energy" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="energy"></p>
    </div>
    <div class="bc-field" style="--i:10">
      <div class="bc-label"><label for="bci-labor" data-i18n="labor"></label><button type="button" class="bc-tip" data-tip="labor_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bci-labor" data-money="labor" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="labor"></p>
    </div>
    <div class="bc-field" style="--i:11">
      <div class="bc-label"><label for="bci-sludge" data-i18n="sludge"></label><button type="button" class="bc-tip" data-tip="sludge_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bci-sludge" data-money="sludge" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="sludge"></p>
    </div>
    <div class="bc-field" style="--i:12">
      <div class="bc-label"><label for="bci-thirdParty" data-i18n="thirdParty"></label><button type="button" class="bc-tip" data-tip="thirdParty_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bci-thirdParty" data-money="thirdParty" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="thirdParty"></p>
    </div>

    <p class="bc-group" style="--i:13" data-i18n="g_comp"></p>
    <div class="bc-field" style="--i:14">
      <div class="bc-label"><label for="bci-trPaid" data-i18n="trPaid"></label><button type="button" class="bc-tip" data-tip="trPaid_tip">i</button></div>
      <div class="bc-input"><span class="bc-unit bc-unit--pre">$</span><input type="text" inputmode="decimal" id="bci-trPaid" data-money="trPaid" autocomplete="off"><span class="bc-unit bc-unit--post">COP</span></div>
      <p class="bc-hint" data-hint="trPaid"></p>
    </div>
    <div class="bc-field" style="--i:15">
      <div class="bc-label"><label for="bci-fines" data-i18n="fines"></label><button type="button" class="bc-tip" data-tip="fines_tip">i</button></div>
      <div class="bc-input"><input type="text" inputmode="numeric" id="bci-fines" data-num="fines" data-max="fines" autocomplete="off" placeholder="0"><span class="bc-unit bc-unit--post" data-i18n="u_fines"></span></div>
      <p class="bc-hint" data-hint="fines"></p>
    </div>
  </form>

  <section class="bc-card bc-results" aria-labelledby="bci-hero-label">
    <div class="bc-res-head">
      <h3 class="bc-h3" data-i18n="sumTitle"></h3>
      <button type="button" class="bc-replay" data-act="replay" data-i18n-aria="replay"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>
    </div>
    <div class="bc-chart" style="margin-top:6px">
      <canvas data-chart="sum" tabindex="0" role="img" style="height:340px"></canvas>
      <div class="bc-ttip" aria-hidden="true"></div>
    </div>

    <div style="margin-top:22px">
      <p class="bc-hero-label" id="bci-hero-label" data-i18n="headline"></p>
      <p class="bc-hero" aria-hidden="true" data-out="hero"></p>
      <p class="bc-hero-sub" aria-hidden="true" data-out="heroSub"></p>
      <p class="bc-chip" data-out="chip"></p>
    </div>
    <p class="bc-sr" aria-live="polite" data-out="live"></p>
    <p class="bc-note" data-out="note"></p>

    <div class="bc-disclaimer">
      <p data-i18n="discShort"></p>
      <details class="bc-more" data-fold="more"><summary><span class="bc-moretxt" data-i18n="more"></span><span class="bc-less" data-i18n="less"></span></summary><p data-i18n="discLong"></p></details>
    </div>

    <details class="bc-fold" data-fold="now">
      <summary data-i18n="nowTitle"></summary>
      <div class="bc-chart">
        <canvas data-chart="now" tabindex="0" role="img" style="height:340px"></canvas>
        <div class="bc-ttip" aria-hidden="true"></div>
      </div>
    </details>

    <details class="bc-fold" data-fold="bars">
      <summary data-i18n="barsTitle"></summary>
      <div class="bc-chart">
        <canvas data-chart="bars" tabindex="0" role="img" style="height:320px"></canvas>
        <div class="bc-ttip" aria-hidden="true"></div>
      </div>
    </details>

    <details class="bc-fold" data-fold="line">
      <summary data-i18n="lineTitle"></summary>
      <div class="bc-chart">
        <canvas data-chart="line" tabindex="0" role="img" style="height:240px"></canvas>
        <div class="bc-ttip" aria-hidden="true"></div>
        <ul class="bc-legend">
          <li><i style="background:var(--bc-murky-1)"></i><span data-i18n="without"></span></li>
          <li><i style="background:linear-gradient(var(--bc-teal),var(--bc-navy))"></i><span data-i18n="with"></span></li>
          <li><i style="background:var(--bc-saved)"></i><span data-i18n="cumSaved"></span></li>
        </ul>
      </div>
    </details>

    <details class="bc-fold" data-fold="table">
      <summary data-i18n="tableTitle"></summary>
      <div class="bc-chart">
      <p class="bc-tnote" data-out="tableNote"></p>
      <div class="bc-tablewrap">
      <table class="bc-table" role="table">
        <caption class="bc-sr" data-i18n="tableTitle"></caption>
        <thead role="rowgroup"><tr role="row"><th role="columnheader" data-i18n="colConcept"></th><th role="columnheader" data-i18n="without"></th><th role="columnheader" data-i18n="with"></th><th role="columnheader" data-i18n="colDiff"></th></tr></thead>
        <tbody role="rowgroup" data-out="table"></tbody>
      </table>
      </div>
      </div>
    </details>

    <div class="bc-after bc-actions">
      <a class="btn btn-navy" data-out="cta" target="_blank" rel="noopener"><span data-i18n="cta"></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <a class="btn btn-outline liquid" data-out="products" href="#/productos?caso=ptar" data-i18n="products"></a>
    </div>
  </section>
</div>
<div class="bc-tipbox" role="tooltip" id="bci-tipbox"></div>`;
const CALC_OPS = ['chemicals', 'energy', 'labor', 'sludge', 'thirdParty'];
const CALC_CATS_INDUSTRIA = [...CALC_OPS, 'corrective', 'tr', 'fines'];
function calcIndustria(CONFIG, s) {
  const OPS = CALC_OPS;
  const CATS = CALC_CATS_INDUSTRIA;
  const fin = calcFin;
  const sec = CONFIG.sectors[s.sector], TR = CONFIG.tasaRetributiva, r = CONFIG.reduction;
  const flow = fin(s.flow), days = s.days ?? CONFIG.defaults.daysPerYear, m3 = flow * days;
  const bod = s.unknown || s.bod == null ? sec.bodMgL : s.bod, tss = s.unknown || s.tss == null ? sec.tssMgL : s.tss;
  const kgBod = (flow * bod * days) / 1000, kgTss = (flow * tss * days) / 1000; // m³/día × mg/L (= g/m³) × días → g → kg
  const estBod = TR.minRateBodCopPerKg * TR.regionalFactor * kgBod, estTss = TR.minRateTssCopPerKg * TR.regionalFactor * kgTss;
  let trBod = estBod, trTss = estTss;
  if (s.trPaid != null) { // lo pagado se reparte entre DBO₅ y SST en la misma proporción de la estimación
    const share = estBod + estTss > 0 ? estBod / (estBod + estTss) : TR.bodShareIfNoEstimate;
    trBod = s.trPaid * share; trTss = s.trPaid - trBod;
  }
  const cat = (k, now, red, est) => ({ k, now: fin(now), with: fin(now * (1 - red)), est });
  const cats = OPS.map(k => cat(k, s[k] != null ? s[k] * 12 : CONFIG.opexCopPerM3[k] * m3, r[k], s[k] == null && CONFIG.opexCopPerM3[k] > 0));
  cats.push(cat('corrective', CONFIG.opexCopPerM3.corrective * m3, r.corrective, true));
  cats.push({ k: 'tr', now: fin(trBod + trTss), with: fin(trBod * (1 - r.bod) + trTss * (1 - r.tss)), est: s.trPaid == null });
  cats.push(cat('fines', (s.fines || 0) * CONFIG.finePerEventCop, r.fines, false));
  const empty = flow <= 0;
  const fee = empty ? 0 : fin(CONFIG.program.baseAnnualCop + CONFIG.program.perM3Cop * m3);
  const without = cats.reduce((a, c) => a + c.now, 0), withB = cats.reduce((a, c) => a + c.with, 0) + fee;
  const trCat = cats[CATS.indexOf('tr')];
  return { cats, fee, without, with: withB, savings: without - withB, trSav: trCat.now - trCat.with, trEst: estBod + estTss, kgBod, kgTss, m3, empty };
}

function CalcIndustria(container, props) {
  const sc = Scope();
  const CONFIG = STATE.calculadoras.industria;
  const YEARS = STATE.calculadoras.years;
  const root = h('div', { class: 'bc-root', id: 'biooma-calc-industrial' });
  root.innerHTML = CALC_HTML_INDUSTRIA;
  container.append(root);
  const B = calcBase('industria', root, sc);
  const { $, $$, raw, fillT, tr, num, money, parseNum, out } = B;
  const S = (calcMemo.industria = calcMemo.industria || {
    sector: 'food', flow: CONFIG.defaults.flowM3Day, days: CONFIG.defaults.daysPerYear, unknown: true, bod: null, tss: null,
    chemicals: null, energy: null, labor: null, sludge: null, thirdParty: null, trPaid: null, fines: null,
  });
  B.applyText();

  let alive = true;
  let stop = null;
  queueMicrotask(() => {
    if (alive) stop = start();
  });

  function start() {
    const STATIC = isReduced();
    const { Vessel, Bars, Line, makeLoop, colors, cssVar, rnd } = calcEngine(root, STATIC);
    const C = colors();
    const CATS = CALC_CATS_INDUSTRIA;
    const M = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => cssVar('--bc-murky-' + i));
    const vNow = new Vessel(CATS.map((k, i) => ({ key: k, short: 's_' + k, long: k + '_l', fill: M[i], ink: '#fff', hl: k === 'tr' })), 1, 'now_name');
    const vWithout = new Vessel([
      { key: 'ops', short: 's_ops', long: 'ops_l', fill: M[0], ink: '#fff' },
      { key: 'tr', short: 's_trBar', long: 'tr_l', fill: M[6], ink: '#fff' },
    ], 1, 'without');
    const vWith = new Vessel([
      { key: 'cost', short: 's_cost', long: 'cost_l', fill: C.sky, ink: C.ink },
      { key: 'trSaved', short: 's_trSaved', long: 'trSaved_l', clear: true, fill: C.teal },
      { key: 'saved', short: 'saved', long: 'otherSaved_l', clear: true },
    ], -1, 'with');
    // gráfico fusionado, siempre a la vista: lo que gastas hoy (por categoría), operación, ahorro
    const vSum = new Vessel(CATS.map((k, i) => ({ key: k, short: 's_' + k, long: k + '_l', fill: M[i], ink: '#fff' })), 1, 'p_now');
    const vOp = new Vessel([{ key: 'op', short: 'p_op', long: 'cost_l', fill: C.sky, ink: C.ink }], -1, 'p_op');
    const vSav = new Vessel([
      { key: 'trSaved', short: 's_trSaved', long: 'trSaved_l', fill: C.teal, ink: C.ink },
      { key: 'saved', short: 'saved', long: 'otherSaved_l', fill: C.saved, ink: C.ink },
    ], 1, 'saved');
    const opt = { colors: C, tr, fmt: (v, compact) => money(v, compact), years: YEARS, wake: () => loop.wake() };
    const sum = new Bars($('[data-chart="sum"]'), [vSum, vOp, vSav], Object.assign({ inside: true, short: true }, opt));
    const now = new Bars($('[data-chart="now"]'), [vNow], Object.assign({ side: true }, opt));
    const bars = new Bars($('[data-chart="bars"]'), [vWithout, vWith], Object.assign({ inside: true }, opt));
    const line = new Line($('[data-chart="line"]'), opt);
    const foldLine = $('[data-fold="line"]');
    const foldNow = $('[data-fold="now"]');
    const foldBars = $('[data-fold="bars"]');
    let R = calcIndustria(CONFIG, S);
    let played = false;
    let liveTimer = 0;
    const loop = makeLoop([sum, now, bars, line], () => {
      const sv = vSav.segs[0].c.shown() + vSav.segs[1].c.shown();
      const hero = R.empty ? '—' : money(sv);
      const sub = R.empty ? '' : fillT('inYears', { n: YEARS, v: money(sv * YEARS) });
      if (out.hero.textContent !== hero) out.hero.textContent = hero;
      if (out.heroSub.textContent !== sub) out.heroSub.textContent = sub;
    });

    function update() {
      R = calcIndustria(CONFIG, S);
      const r = R;
      const z = r.empty ? 0 : 1;
      const sav = Math.max(0, r.savings) * z;
      const trPart = Math.min(sav, Math.max(0, r.trSav));
      r.cats.forEach((c, i) => {
        vNow.segs[i].c.set(c.now * z);
        vSum.segs[i].c.set(c.now * z);
      });
      vOp.segs[0].c.set(r.with * z);
      vSav.segs[0].c.set(trPart);
      vSav.segs[1].c.set(sav - trPart);
      sum.setScale(Math.max(r.without, r.with) * z * 1.06);
      const trNow = r.cats[CATS.indexOf('tr')].now;
      vWithout.segs[0].c.set((r.without - trNow) * z);
      vWithout.segs[1].c.set(trNow * z);
      vWith.segs[0].c.set(r.with * z);
      vWith.segs[1].c.set(trPart);
      vWith.segs[2].c.set(sav - trPart);
      now.setScale(r.without * z * 1.04);
      bars.setScale(Math.max(r.without, r.with) * z * 1.06);
      line.set(r.without * z, r.with * z);
      paintText();
      if (STATIC) settle();
      else loop.wake();
    }
    function settle() {
      for (const v of [vSum, vOp, vSav, vNow, vWithout, vWith]) for (const g of v.segs) g.c.snap();
      for (const ch of [line.a, line.b, line.ym, line.rev, line.cla, sum.scale, now.scale, bars.scale]) ch.snap();
      loop.drawStatic();
    }
    function paintText() {
      const r = R;
      const N = YEARS;
      const cell = (v) => money(v).replace(' COP', '').replace('$', ''); // la moneda se nombra en la nota
      const row = (label, a, b, cls = '') => `<tr role="row" class="${cls}"><td role="rowheader">${esc(label)}</td><td role="cell">${cell(a)}</td><td role="cell">${cell(b)}</td><td role="cell">${cell(a - b)}</td></tr>`;
      let html = '';
      if (!r.empty) {
        html = r.cats.filter((c) => c.now > 0).map((c) => row(tr(c.k + '_l') + (c.est ? ' *' : ''), c.now, c.with, c.k === 'tr' ? 'is-hl' : '')).join('') +
          row(tr('fee'), 0, r.fee) + row(tr('annualCost'), r.without, r.with, 'is-total');
        for (let y = 1; y <= N; y++) html += row(tr('cum')(y), r.without * y, r.with * y, (y === 1 ? 'is-sep ' : '') + (y === N ? 'is-total' : ''));
      }
      out.table.innerHTML = html;
      out.tableNote.textContent = fillT('tableNote', { a: num(Math.round(r.kgBod)), b: num(Math.round(r.kgTss)) });
      out.note.textContent = r.empty ? tr('empty') : r.savings <= 0 ? tr('noSaving') : '';
      out.chip.textContent = !r.empty && r.trSav > 0 ? fillT('trChip', { v: money(r.trSav) }) : '';
      sum.cv.setAttribute('aria-label', fillT('ariaSum', { a: money(r.without), b: money(r.with), c: money(Math.max(0, r.savings)) }));
      now.cv.setAttribute('aria-label', fillT('ariaNow', { v: money(r.without) }));
      bars.cv.setAttribute('aria-label', fillT('ariaBars', { a: money(r.without), b: money(r.with) }));
      line.cv.setAttribute('aria-label', fillT('ariaLine', { n: N, a: money(r.without * N), b: money(r.with * N) }));
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => {
        const sv = r.empty ? 0 : Math.max(0, r.savings);
        out.live.textContent = r.empty ? tr('empty') : fillT('live', { v: money(sv), n: N, w: money(sv * N) });
      }, 700);
      const sec = CONFIG.sectors[S.sector];
      $$('[data-money]').forEach((inp) => {
        const k = inp.dataset.money;
        const est = k === 'trPaid' ? r.trEst : (CONFIG.opexCopPerM3[k] * r.m3) / 12;
        inp.placeholder = est > 0 ? '≈ ' + num(Math.round(est)) : '0';
        if (document.activeElement !== inp) inp.value = S[k] == null ? '' : num(Math.round(S[k]));
      });
      $$('[data-num]').forEach((inp) => {
        const k = inp.dataset.num;
        const load = k === 'bod' || k === 'tss';
        if (load) {
          inp.disabled = S.unknown;
          inp.placeholder = num(k === 'bod' ? sec.bodMgL : sec.tssMgL);
        }
        if (k === 'days') inp.placeholder = num(CONFIG.defaults.daysPerYear);
        if (document.activeElement !== inp) inp.value = S[k] == null || (load && S.unknown) ? '' : num(S[k], false, true);
      });
      // Fase 2: el mensaje lleva el caso de la persona; sin datos de DBO₅/SST se sugiere la caracterización
      const msg = !r.empty && r.savings > 0 ? fillT('msg', { sector: tr('sec_' + S.sector), caudal: num(S.flow, false, true), v: money(r.savings) }) : tr('msg0');
      const href = mainWaHref(msg);
      out.cta.hidden = !href;
      if (href) out.cta.href = href;
      setWaOverride(msg);
      out.carac.hidden = !S.unknown;
    }
    const busy = (on) => $('.bc-results').setAttribute('aria-busy', String(on));
    function ripple() {
      for (const v of [vSum, vOp, vSav, vNow, vWithout, vWith]) v.kick(0.5, v.w / 2);
      line.Ek = Math.max(line.Ek, 0.5);
    }
    const playNow = (d) => vNow.play(0.1, rnd(1.45, 1.65), d, 0);
    const playBars = (d) => {
      vWithout.play(0.1, rnd(1.45, 1.7), d, 0);
      vWith.play(0.1 + rnd(0.08, 0.16), rnd(1.45, 1.7), d, 1.05);
    };
    function play(replay) {
      if (STATIC) {
        root.classList.add('is-landed');
        return settle();
      }
      const d = replay ? 0.5 : 0;
      const t0 = 0.2 + rnd(0, 0.04);
      vSum.play(t0, rnd(1.45, 1.65), d, 0);
      vOp.play(t0 + rnd(0.08, 0.16), rnd(1.45, 1.7), d, 0);
      vSav.play(t0 + 1.05, 1.25, d, 0); // el ahorro entra cuando los otros dos van en ~70 %
      if (foldLine.open) line.play(1.7, d);
      if (foldNow.open) playNow(d);
      if (foldBars.open) playBars(d);
      busy(true);
      sc.timeout(() => {
        root.classList.add('is-landed');
        busy(false);
      }, (d + 2.5) * 1000);
      loop.wake();
    }

    // Controles
    const sector = $('#bci-sector');
    const unknown = $('#bci-unknown');
    sector.value = S.sector;
    unknown.checked = S.unknown;
    sector.addEventListener('change', () => {
      S.sector = sector.value;
      update();
    });
    unknown.addEventListener('change', () => {
      S.unknown = unknown.checked;
      update();
    });
    $$('[data-num]').forEach((inp) => {
      const k = inp.dataset.num;
      const max = CONFIG.limits[inp.dataset.max];
      const hint = $(`[data-hint="${k}"]`);
      inp.addEventListener('input', () => {
        let v = parseNum(inp.value);
        hint.textContent = v != null && v > max ? fillT('max', { v: num(max) }) : '';
        if (v != null) v = Math.min(v, max);
        if (v != null && (k === 'days' || k === 'fines')) v = Math.round(v);
        if (k === 'days' && v === 0) v = null; // cero días no es un dato real: se usa el valor por defecto
        S[k] = v;
        update();
      });
      inp.addEventListener('blur', paintText);
    });
    $$('[data-money]').forEach((inp) => {
      const k = inp.dataset.money;
      const hint = $(`[data-hint="${k}"]`);
      const max = CONFIG.limits.moneyMaxCop;
      inp.addEventListener('input', () => {
        const v = parseNum(inp.value);
        hint.textContent = v != null && v > max ? fillT('max', { v: money(max) }) : '';
        S[k] = v == null ? null : Math.min(v, max);
        update();
      });
      inp.addEventListener('blur', paintText);
    });
    $('form').addEventListener('submit', (e) => e.preventDefault());
    // En celular el botón puede tocarse antes de que el resultado entre lo suficiente en pantalla: ahí el toque arranca el llenado
    $('[data-act="replay"]').addEventListener('click', () => (played ? play(true) : begin()));
    B.bindTips();
    B.bindFolds(props.repaint, (fold) => {
      if (STATIC) return settle();
      if (fold === 'now') playNow(0);
      else if (fold === 'bars') playBars(0);
      else if (fold === 'line') line.play(0.1, 0);
      else return;
      loop.wake();
    });

    root.classList.add('bc-js');
    if (STATIC) root.classList.add('bc-static');
    // La entrada de los botones solo se ve si están en pantalla al cargar; más abajo (celular) ya están listos cuando la persona llega
    if ($('.bc-after').getBoundingClientRect().top > window.innerHeight) root.classList.add('is-landed');
    update();
    const begin = () => {
      if (played) return;
      played = true;
      io.disconnect();
      play(false);
    };
    const io = new IntersectionObserver((es) => es[0].isIntersecting && begin(), { threshold: 0.15 });
    if (props.repaint) {
      played = true;
      root.classList.add('is-landed');
      settle();
      ripple();
      loop.wake();
    } else io.observe($('.bc-results'));
    const ro = new ResizeObserver(() => (STATIC ? loop.drawStatic() : loop.wake()));
    ro.observe(root);
    return () => {
      clearTimeout(liveTimer);
      io.disconnect();
      ro.disconnect();
      loop.destroy();
    };
  }

  return () => {
    alive = false;
    if (stop) stop();
    sc.destroy();
    root.remove();
  };
}

/* ============================== Vista ============================== */
function viewCalculadora(sc, ctx) {
  const kind = ctx.params.id;
  const comp = kind === 'hogar' ? CalcHogar : kind === 'industria' ? CalcIndustria : null;
  if (!comp) return view404(sc);
  const page = h('section', { class: 'calc-page' });
  sc.mount(page, comp, { repaint: !!ctx.repaint, query: ctx.query });
  sc.add(() => setWaOverride(null));
  return { title: pageTitle(PK(kind === 'hogar' ? 'calc.h.kicker' : 'calc.i.kicker')), dark: true, el: page };
}


/* ===== 54-calc-home.js ===== */
/* 54-calc-home.js — «Haz la cuenta»: la calculadora corta del Inicio (2026-11-12). Reemplazó al destacado del Inicio, que se quitó.
   Usa lo que ya hay: cálculos y motor de líquido de 53-calculadoras.js, MetaBalls del hero y la píldora .liquid.
   Textos en contenido.json (calc.home.* y los calc.* de las calculadoras); números en contenido.json (calculadoras). Estilos: 36-calc-home.css.
     sc.mount(seccion, CalcHome, { repaint }) → destroy */
const CALC_HTML_HOME = `<div class="wrap fx__in">
  <header class="fx__head">
    <p class="kicker kicker--center" data-t="footer"></p>
    <h2 class="h2" data-t="home.titulo"></h2>
    <p class="sub" data-t="home.sub"></p>
  </header>
  <div class="fx__grid">
    <div class="fx__col">
    <form class="fx__glass fx__panel" novalidate>
      <div class="fx-seg fx__mode" data-seg="mode" data-keys="h,i" data-pre="band." role="radiogroup" data-aria="home.modo"></div>
      <div class="fx__fields" data-mode="h">
        <fieldset><legend data-t="h.system"></legend><div class="fx-seg" data-seg="system" data-keys="septic,grease,other" data-pre="h.sys_"></div></fieldset>
        <label><span data-t="h.people"></span> <output data-o="people"></output><input type="range" name="people" min="1" step="1"></label>
      </div>
      <div class="fx__fields" data-mode="i" hidden>
        <fieldset><legend data-t="i.sector"></legend><div class="fx-seg" data-seg="sector" data-keys="food,agro,textile,hotel,other" data-pre="i.sec_"></div></fieldset>
        <label><span data-t="i.flow"></span> <output data-o="flow"></output><input type="range" name="flow" min="10" max="1000" step="10"></label>
        <p class="fx__hint" data-t="home.hint"></p>
      </div>
      <p class="fx__mini"><span data-t="headline"></span><b data-o="mini"></b></p>
    </form>
    <div class="fx__act">
        <a class="btn btn-navy btn-lg" data-o="full" data-t="home.full"></a>
        <div class="fx__pair">
          <a class="btn btn-teal btn-lg liquid" href="#/productos" data-t="products"></a>
          <a class="btn btn-teal btn-lg liquid" href="#/servicios" data-o="svc"></a>
        </div>
      </div>
    </div>
    <div class="fx__glass fx__card bc-root">
      <div class="fx__top">
        <div>
          <p class="fx__lab" data-t="headline"></p>
          <p class="fx__big" aria-hidden="true" data-o="hero"></p>
          <p class="fx__note" data-o="note"></p>
          <p class="fx__fee" data-o="fee"></p>
        </div>
        <button type="button" class="fx__replay" data-o="replay" data-aria="replay"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>
      </div>
      <p class="bc-sr" aria-live="polite" data-o="live"></p>
      <div class="bc-chart">
        <h4 data-t="barsTitle"></h4>
        <canvas data-o="bars" tabindex="0" role="img" style="height:300px"></canvas>
        <div class="bc-ttip" aria-hidden="true"></div>
      </div>
      <ul class="fx__roi" data-o="roi">
        <li><b data-o="per1"></b><span data-t="home.t1"></span></li>
        <li><b data-o="months"></b><span data-t="home.t2"></span></li>
        <li><b data-o="pct"></b><span data-t="home.t3"></span></li>
      </ul>
      <div class="bc-disclaimer">
        <p data-t="discShort"></p>
        <details class="bc-more"><summary><span class="bc-moretxt" data-t="more"></span><span class="bc-less" data-t="less"></span></summary><p data-o="discLong"></p></details>
      </div>
    </div>
  </div>
</div>`;

function CalcHome(sec, props) {
  const sc = Scope();
  const CFG = STATE.calculadoras;
  const N = CFG.years;
  const T = (k) => t(kv('textos', 'calc.' + k));
  const fillT = (k, vars) => T(k).replace(/\{(\w+)\}/g, (m, n) => (vars[n] != null ? String(vars[n]) : m));
  sec.innerHTML = CALC_HTML_HOME;
  const o = {};
  $$('[data-o]', sec).forEach((el) => (o[el.dataset.o] = el));
  // Textos: editables en el panel (data-k). R() escapa y convierte *x* en <em>.
  $$('[data-t]', sec).forEach((el) => {
    el.dataset.k = 'calc.' + el.dataset.t;
    fill(el, RK('calc.' + el.dataset.t));
  });
  $$('[data-aria]', sec).forEach((el) => el.setAttribute('aria-label', T(el.dataset.aria)));
  fill(o.svc, RK('inicio.hero.ctaServicios'));

  const loc = () => (LANG === 'es' ? 'es-CO' : 'en-US');
  const cf = new Intl.NumberFormat(loc(), { notation: 'compact', maximumFractionDigits: 1 });
  const nf = new Intl.NumberFormat(loc(), { maximumFractionDigits: 0 });
  const money = (v, compact) => (v < -0.5 ? '−' : '') + '$' + (compact ? cf : nf).format(Math.abs(compact ? v : Math.round(v)));

  /* Lo que la persona movió sigue ahí si sale y vuelve durante la visita, igual que en las calculadoras completas. */
  const S = (calcMemo.home = calcMemo.home || { mode: 'h', system: 'septic', people: CFG.hogar.defaults.people, sector: 'food', flow: CFG.industria.defaults.flowM3Day });
  const calc = () =>
    S.mode === 'h'
      ? calcHogar(CFG.hogar, { system: S.system, people: S.people, years: CFG.hogar.defaults.years, extraction: null, unclog: null })
      : calcIndustria(CFG.industria, { sector: S.sector, flow: S.flow, days: null, unknown: true });
  let R0 = calc();

  // Fondo: las meta balls del hero en agua clara. reachY las deja lejos de las uniones; la máscara (CSS) disuelve las ondas.
  sc.mount(sec, MetaBalls, { reachY: 0.62, count: 9, size: 0.032, speed: 0.5, glow: 0.12, rings: 0.22, clear: () => [0.01, 0.01], c1: [0.44, 0.75, 0.78], c2: [0.62, 0.84, 0.93], c3: [0.82, 0.95, 0.97] });

  // Controles: se pintan ya, sin esperar al gráfico
  $$('[data-keys]', sec).forEach((b) => {
    b.innerHTML = b.dataset.keys.split(',').map((k) => `<label><input type="radio" name="fx-${b.dataset.seg}" value="${k}"${S[b.dataset.seg] === k ? ' checked' : ''}><span>${esc(T(b.dataset.pre + k))}</span></label>`).join('');
  });
  const ranges = $$('input[type=range]', sec);
  const syncRanges = () => ranges.forEach((el) => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min)) * 100 + '%'));
  $('[name=people]', sec).max = CFG.hogar.limits.peopleMax;
  ranges.forEach((el) => (el.value = S[el.name]));
  const showMode = () => $$('[data-mode]', sec).forEach((el) => (el.hidden = el.dataset.mode !== S.mode));
  showMode();
  syncRanges();

  /* La vista se monta antes de entrar al documento: los colores (CSS) y las medidas se leen ya adentro. */
  let alive = true;
  let stop = null;
  queueMicrotask(() => {
    if (alive) stop = start();
  });

  function start() {
    const STATIC = isReduced();
    const E = calcEngine($('.fx__card', sec), STATIC);
    const C = E.colors();
    const tr = (k) => (/^c\d$/.test(k) ? (R0.cats[k[1]] ? T(S.mode + '.s_' + R0.cats[k[1]].k) : '') : k === 'fee' ? T('h.s_fee') : k === 'residual' ? T(S.mode === 'h' ? 'h.s_residual' : 'i.s_ops') : T(k));
    const vNow = new E.Vessel([1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ short: 'c' + (i - 1), long: 'c' + (i - 1), fill: E.cssVar('--bc-murky-' + i), ink: '#fff' })), 1, 'without');
    const vWith = new E.Vessel([{ short: 'fee', long: 'fee', fill: C.sky, ink: C.ink }, { short: 'residual', long: 'residual', fill: C.teal, ink: C.ink }, { short: 'saved', long: 'saved', clear: true }], -1, 'with');
    const bars = new E.Bars(o.bars, [vNow, vWith], { inside: true, colors: C, tr, fmt: money, years: N, wake: () => loop.wake() });
    // el número grande sigue al líquido: sube con él y se detiene una sola vez en el valor final
    const loop = E.makeLoop([bars], () => {
      const v = R0.savings > 0 ? money(vWith.segs[2].c.shown()) : '—';
      if (o.hero.textContent !== v) o.hero.textContent = v;
    });
    const settle = () => {
      for (const v of [vNow, vWith]) for (const g of v.segs) g.c.snap();
      bars.scale.snap();
      loop.drawStatic();
    };
    let seen = false;
    let liveTimer = 0;
    let busyTimer = 0;
    const card = $('.fx__card', sec);
    function play(replay) {
      if (STATIC) return settle();
      if (!seen) return;
      const d = replay ? 0.5 : 0;
      vNow.play(0.2, 1.55, d, 0);
      vWith.play(0.32, 1.55, d, 1.05); // el agua ahorrada entra cuando el costo va en ~70 %
      card.setAttribute('aria-busy', 'true'); // como en las calculadoras completas: el resultado se está llenando
      clearTimeout(busyTimer);
      busyTimer = setTimeout(() => card.setAttribute('aria-busy', 'false'), (d + 2.6) * 1000);
      loop.wake();
    }
    function update() {
      R0 = calc();
      const r = R0;
      const ok = r.savings > 0;
      const gross = r.savings + r.fee;
      vNow.segs.forEach((g, i) => g.c.set(r.cats[i] ? r.cats[i].now : 0));
      vWith.segs[0].c.set(r.fee);
      vWith.segs[1].c.set(r.with - r.fee);
      vWith.segs[2].c.set(Math.max(0, r.savings));
      bars.setScale(Math.max(r.without, r.with) * 1.06);
      o.people.textContent = S.people;
      o.flow.textContent = nf.format(S.flow) + ' ' + T('i.u_flow');
      o.note.textContent = ok ? fillT('inYears', { n: N, v: money(r.savings * N) }) : T(r.without > 0 ? 'noSaving' : 'i.empty');
      o.fee.textContent = S.mode === 'h' && r.without > 0 ? fillT('h.feeLine', { v: '$' + nf.format(Math.round(r.feeMonthly)) }) : ''; // el programa se muestra por mes; las barras llevan el total anual
      o.mini.textContent = ok ? money(r.savings) : '—'; // el panel no espera al líquido: en celular el gráfico está más abajo
      o.roi.hidden = !ok; // sin ahorro no se muestra retorno
      if (ok) {
        const mo = Math.ceil((12 * r.fee) / gross);
        o.per1.textContent = '$' + new Intl.NumberFormat(loc(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(gross / r.fee);
        o.months.textContent = fillT(mo === 1 ? 'home.mes' : 'home.meses', { n: mo });
        o.pct.textContent = '−' + Math.round((r.savings / r.without) * 100) + ' %';
      }
      o.bars.setAttribute('aria-label', fillT('ariaBars', { a: money(r.without), b: money(r.with) }));
      o.discLong.textContent = T(S.mode + '.discLong');
      o.full.href = S.mode === 'h' ? CALC_H : CALC_I;
      clearTimeout(liveTimer); // se anuncia cuando la persona deja de mover los controles
      liveTimer = setTimeout(() => (o.live.textContent = fillT('live', { v: money(Math.max(0, r.savings)), n: N, w: money(Math.max(0, r.savings) * N) })), 700);
      if (STATIC) settle();
      else loop.wake();
    }
    const onInput = (e) => {
      const k = e.target.name.replace('fx-', '');
      S[k] = e.target.type === 'range' ? +e.target.value : e.target.value;
      syncRanges();
      if (k === 'mode') showMode();
      update();
      if (k === 'mode') play(true); // otro caso: el líquido se vacía y vuelve a llenar
    };
    const form = $('form', sec);
    form.addEventListener('input', onInput);
    form.addEventListener('submit', (e) => e.preventDefault());
    // El botón queda a la vista antes que el gráfico (escritorio y celular): si se toca antes de que el gráfico entre en pantalla, el toque arranca el llenado, igual que en las calculadoras completas
    o.replay.addEventListener('click', () => {
      if (seen) return play(true);
      seen = true;
      io.disconnect();
      play(false);
    });
    update();
    // el gráfico se llena la primera vez que entra en pantalla; en un repintado (idioma, panel) ya aparece lleno
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      seen = true;
      play(false);
    }, { threshold: 0.3 });
    if (props && props.repaint) {
      seen = true;
      settle();
      loop.wake();
    } else io.observe(o.bars);
    const ro = new ResizeObserver(() => (STATIC ? loop.drawStatic() : loop.wake()));
    ro.observe(sec);
    return () => {
      clearTimeout(liveTimer);
      clearTimeout(busyTimer);
      io.disconnect();
      ro.disconnect();
      loop.destroy();
    };
  }

  return () => {
    alive = false;
    if (stop) stop();
    sc.destroy();
  };
}


/* ===== 55-historias.js ===== */
/* 55-historias.js — Historias BIOOMA, diseño «Expediente» (Simon lo eligió el 2026-11-27 entre tres; reemplaza la página de v9).
   Textos cortos: el relato se abre con «Ver más». Cada caso es una ficha a dos columnas (antes/después grande + texto), alternando
   lados; Instagram va en tarjetas verticales que se deslizan. */

const HX_CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6 8 10.5 12.5 6"/></svg>';
/** Texto que empieza recortado a `lines` líneas y se abre con «Ver más» (solo si de verdad quedó cortado). */
function moreText(sc, content, lines, cls) {
  const body = h('div', { class: 'hx-more__body' + (cls ? ' ' + cls : ''), style: { '--lines': String(lines) } }, content);
  const btn = h('button', { class: 'hx-more__btn', type: 'button', 'aria-expanded': 'false' }, h('span', null, RU('verMas')), svgIcon(HX_CHEV, 'hx-more__chev'));
  const wrap = h('div', { class: 'hx-more' }, body, btn);
  // ¿quedó cortado? se mide el alto sin el recorte (scrollHeight no basta: con chips [Pendiente] en línea no crece)
  const fit = () => {
    if (wrap.classList.contains('is-open')) return;
    const cut = body.getBoundingClientRect().height;
    body.classList.add('is-measure');
    const full = body.getBoundingClientRect().height;
    body.classList.remove('is-measure');
    btn.hidden = full <= cut + 2;
  };
  btn.addEventListener('click', () => {
    const open = !wrap.classList.contains('is-open');
    wrap.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    fill(btn.firstChild, RU(open ? 'verMenos' : 'verMas'));
  });
  const ro = new ResizeObserver(fit);
  ro.observe(body);
  sc.add(() => ro.disconnect());
  // al cargar la tipografía el texto ocupa más, pero el alto recortado no cambia: se vuelve a medir
  if (document.fonts) document.fonts.ready.then(fit);
  return wrap;
}

/** Datos de una historia listos para pintar (los marcadores [Pendiente: …] del relato siguen saliendo como chips). */
function storyBits(sc, x) {
  const slider = h('div', { class: 'hx-slider' });
  sc.mount(slider, CompareSlider, { antes: x.antes, despues: x.despues, alt: t(x.titulo) });
  const link = x.enlace ? (typeof x.enlace === 'string' ? h('a', { class: 'btn btn-teal btn-sm', href: x.enlace, target: '_blank', rel: 'noopener' }, RU('verDetalle')) : h('p', { class: 'hx-link' }, R(x.enlace))) : null;
  return {
    year: x.anio != null ? String(x.anio) : U('pendienteAnio'),
    place: R(x.lugar),
    title: R(x.titulo),
    slider,
    photo: imgSrc(x.accion) ? h('div', { class: 'hx-photo' }, imgEl(x.accion, t(x.titulo))) : null,
    quote: x.cita && t(x.cita).trim() ? h('blockquote', { class: 'hx-quote' }, R(x.cita)) : null,
    body: (lines) => moreText(sc, h('p', null, R(x.relato)), lines),
    link,
  };
}

/** Instagram: tarjetas verticales (9:16) en una fila que se desliza; la etiqueta dice si es reel o carrusel.
 *  `cards` = [{ img: <nodo>, title: <nodo o texto>, url, tipo }]. */
function igCards(cards) {
  if (!cards.length) return null;
  return h(
    'div',
    { class: 'hx-ig', role: 'list' },
    cards.map((x) =>
      h(
        'a',
        { class: 'hx-ig__card', role: 'listitem', href: x.url, target: '_blank', rel: 'noopener' },
        x.img,
        h('span', { class: 'hx-ig__type' }, x.tipo === 'REEL' ? 'Reel' : 'Carrusel'),
        x.title && h('span', { class: 'hx-ig__t' }, x.title)
      )
    )
  );
}
/** Feed en vivo (2026-11-27): la tarea diaria de GitHub deja ig/feed.json con las últimas publicaciones. Solo se aceptan enlaces de
 *  instagram.com, portadas ig/<id>.jpg del mismo sitio y texto plano; si falta o está mal, se queda lo que trae el sitio. */
function igLiveCards(feed) {
  const items = feed && Array.isArray(feed.items) ? feed.items : [];
  return items
    .map((x) => {
      const url = x && safeInstagramUrl(x.url);
      if (!url || !IG_FEED_IMG.test(String(x.img || '')) || !['REEL', 'CARRUSEL'].includes(x.tipo)) return null;
      const title = typeof x.titulo === 'string' ? x.titulo.slice(0, 80) : '';
      return { url, tipo: x.tipo, title, img: h('img', { src: SITE_BASE + x.img, alt: title || 'Instagram', decoding: 'async', loading: 'lazy' }) };
    })
    .filter(Boolean)
    .slice(0, 12);
}
function igSection(sc, dark) {
  const list = STATE.instagram.filter(igComplete);
  const cards = igCards(list.map((x) => ({ url: safeInstagramUrl(x.url), tipo: x.tipo, title: R(x.titulo), img: imgEl(x.img, t(x.titulo)) })));
  const url = igProfileUrl();
  const note = list.some((x) => x.portadaReal === false) ? h('p', { class: 'ig__note', 'data-k': 'familia.ig.nota' }, RK('familia.ig.nota')) : null;
  const sec = section(
    (dark ? 'sec--dark' : 'sec--light') + ' hx-igsec',
    h('div', Object.assign({ class: 'sec__head hx-head' }, rv(0)), h2El('familia.ig.t'), url && h('a', { class: 'btn btn-teal liquid hx-ig__cta', href: url, target: '_blank', rel: 'noopener' }, RK('familia.ig.cta'))),
    cards,
    note
  );
  if (/^https?:$/.test(location.protocol) && window.fetch) {
    let alive = true;
    sc.add(() => (alive = false));
    fetch(SITE_BASE + 'ig/feed.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((feed) => {
        const live = igLiveCards(feed);
        if (!alive || !live.length) return;
        const fresh = igCards(live);
        const old = $('.hx-ig', sec);
        if (old) old.replaceWith(fresh);
        else sec.querySelector('.wrap').append(fresh);
        if (note) note.remove(); // las portadas ya son las reales
      })
      .catch(() => {}); // sin feed (local, sin conexión): queda lo del sitio
  }
  return sec;
}
function hxHero(cls) {
  return h(
    'section',
    { class: 'hx-hero ' + cls },
    wrapEl('', h('h1', { class: 'hx-hero__t', tabindex: '-1', 'data-k': 'familia.hero.t' }, RK('familia.hero.t')), h('p', { class: 'hx-hero__sub', 'data-k': 'familia.hero.sub' }, RK('familia.hero.sub')))
  );
}

function viewHistorias(sc) {
  const frag = document.createDocumentFragment();
  const root = h('div', { class: 'hx hx--a' });
  frag.append(root);
  root.append(hxHero('hx-hero--light'));
  const list = h('div', { class: 'hx-cases' });
  STATE.historias.forEach((x, i) => {
    const b = storyBits(sc, x);
    list.append(
      h(
        'article',
        Object.assign({ class: 'hx-case' + (i % 2 ? ' hx-case--rev' : ''), 'data-id': x.id, 'data-k': 'historias.' + x.id }, rv(0)),
        h('div', { class: 'hx-case__media' }, b.slider, b.photo),
        h(
          'div',
          { class: 'hx-case__txt' },
          h('div', { class: 'hx-chips' }, h('span', { class: 'hx-chip hx-chip--year' }, b.year), h('span', { class: 'hx-chip' }, b.place)),
          h('h2', { class: 'hx-case__t' }, b.title),
          b.body(3),
          b.quote,
          b.link
        )
      )
    );
  });
  // 2026-11-27 (Simon): sin el título «Historias de campo»; la primera historia va justo debajo del encabezado
  root.append(section('sec--light hx-sec', list));
  root.append(igSection(sc, false));
  return { title: pageTitle(K('nav.familia')), dark: false, el: frag };
}


/* ===== 60-router.js ===== */
/* 60-router.js — enrutador por hash (§1.3) y repintado. Las rutas funcionan en file:// y los parámetros van después de "?" dentro del hash. */

let routePath = '/';
let routeQuery = new URLSearchParams();
let viewScope = null;
let chromeScope = null;

const ROUTES = [
  { re: /^\/$/, view: viewHome },
  { re: /^\/servicios$/, view: viewServicios },
  { re: /^\/servicios\/([^/]+)$/, view: viewServicio },
  { re: /^\/productos$/, view: viewProductos },
  { re: /^\/productos\/([^/]+)$/, view: viewProducto },
  { re: /^\/nosotros$/, view: viewNosotros },
  { re: /^\/historias$/, view: viewHistorias }, // v9 parte 2: antes /familia
  { re: /^\/terminos$/, view: viewTerminos }, // Fase 2
  { re: /^\/calculadora\/([^/]+)$/, view: viewCalculadora },
];
/** Rutas viejas que siguen funcionando: se reemplazan (sin dejar entrada en el historial) por la nueva. */
const REDIRECTS = { '/familia': '/historias' };

/* ---- Modo web: direcciones reales -------------------------------------------------------------------------------------- */
/** '#/productos/x?caso=1' → '<base>[en/]productos/x/?caso=1' */
function webUrl(hashHref, lang) {
  const raw = String(hashHref).replace(/^#/, '') || '/';
  const qi = raw.indexOf('?');
  const p = (qi >= 0 ? raw.slice(0, qi) : raw).replace(/^\/+|\/+$/g, '');
  return WEB.base + ((lang || LANG) === 'en' ? 'en/' : '') + (p ? p + '/' : '') + (qi >= 0 ? raw.slice(qi) : '');
}
function parseWeb() {
  // Un #/ruta (enlace viejo, o código que escribe location.hash) se convierte en la dirección real, sin dejar el # en la barra
  if (/^#\//.test(location.hash)) history.replaceState(null, '', webUrl(location.hash));
  let p = location.pathname.startsWith(WEB.base) ? location.pathname.slice(WEB.base.length) : location.pathname.replace(/^\//, '');
  p = p.replace(/(^|\/)index\.html$/, '$1');
  if (p === 'en' || p.startsWith('en/')) p = p.slice(3);
  return { path: '/' + p.replace(/^\/+|\/+$/g, ''), query: new URLSearchParams(location.search) };
}
/** <title> lo pone renderRoute; aquí van la descripción, la dirección canónica y las alternativas por idioma de la página actual. */
function webHead() {
  const meta = (WEB.meta[routePath] || WEB.meta['/'] || {})[LANG] || {};
  const abs = (l) => WEB.origin + webUrl('#' + routePath, l);
  const set = (sel, attr, val) => {
    const e = document.head.querySelector(sel);
    if (e && val != null) e.setAttribute(attr, val);
  };
  set('meta[name="description"]', 'content', meta.d);
  set('link[rel="canonical"]', 'href', abs(LANG));
  set('link[hreflang="es"]', 'href', abs('es'));
  set('link[hreflang="en"]', 'href', abs('en'));
  set('link[hreflang="x-default"]', 'href', abs('es'));
  set('meta[property="og:url"]', 'content', abs(LANG));
  set('meta[property="og:title"]', 'content', document.title);
  set('meta[property="og:description"]', 'content', meta.d);
  set('meta[property="og:locale"]', 'content', LANG === 'en' ? 'en_US' : 'es_CO');
}
/** Pinta la dirección actual; si el idioma de la dirección cambió (/en/ ↔ /), repinta también encabezado y pie. */
function webRender() {
  const l = webPathLang();
  if (l !== LANG) {
    setLang(l);
    Store.set(KEYS.lang, LANG);
    renderChrome();
  }
  renderRoute({ repaint: false });
}

function parseHash() {
  if (WEB) return parseWeb();
  const raw = location.hash.replace(/^#/, '') || '/';
  const qi = raw.indexOf('?');
  let path = qi >= 0 ? raw.slice(0, qi) : raw;
  const query = new URLSearchParams(qi >= 0 ? raw.slice(qi + 1) : '');
  if (!path.startsWith('/')) path = '/' + path;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return { path, query };
}
const safeDecode = (s) => {
  try {
    return decodeURIComponent(s);
  } catch (e) {
    return s;
  }
};

function renderChrome() {
  if (chromeScope) chromeScope.destroy();
  chromeScope = Scope();
  fill($('#demo-banner'), RU('demoBanner'));
  const hd = $('#site-header');
  fill(hd);
  chromeScope.mount(hd, Header);
  const ft = $('#site-footer');
  fill(ft);
  chromeScope.mount(ft, Footer);
  const fl = $('#floats');
  fill(fl);
  chromeScope.mount(fl, Floats);
  updateCartCounts();
}

/** Monta la vista de la ruta actual. `repaint` = repintado por un cambio de datos/idioma: no mueve el scroll ni anima. */
function renderRoute(opts) {
  const repaint = !!(opts && opts.repaint);
  const { path, query } = parseHash();
  if (REDIRECTS[path]) {
    const qs = query.toString();
    location.replace('#' + REDIRECTS[path] + (qs ? '?' + qs : '')); // el hashchange vuelve a llamar a renderRoute
    return;
  }
  routePath = path;
  routeQuery = query;
  if (!repaint) {
    kitSelected = null; // el caso del selector y el filtro del catálogo viven mientras dure la ruta
    catalogFilter = 'todos';
    kitPurified = false; // v9 parte 2: el agua del selector vuelve a estar turbia en la próxima visita
  }
  const main = $('#main');
  if (repaint) main.style.minHeight = main.offsetHeight + 'px'; // evita que el scroll se recorte mientras se repinta
  if (viewScope) viewScope.destroy();
  viewScope = Scope();

  let params = {};
  let view = view404;
  for (const r of ROUTES) {
    const m = path.match(r.re);
    if (m) {
      view = r.view;
      params = { id: m[1] != null ? safeDecode(m[1]) : null };
      break;
    }
  }
  const result = view(viewScope, { params, query, repaint });
  fill(main, result.el);
  document.title = result.title;
  document.body.dataset.top = result.dark ? 'dark' : 'light';
  if (repaint) $$('[data-reveal]', main).forEach((e) => e.classList.add('in')); // sin parpadeo al repintar
  else revealAll(viewScope, main);

  if (repaint) {
    main.style.minHeight = '';
  } else {
    const target = result.scrollTo ? $(result.scrollTo) : null;
    if (target) target.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
    // §8.1-3: la ruta entra desde opacity 0 + translateY(8px) en 220 ms, sin animación de salida
    animateEl(main, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: EASE_OUT });
    // El foco pasa al <h1> (§1.3), salvo si quien navega es el panel: ahí la persona está escribiendo en un campo
    const h1 = $('h1', main);
    const typingInPanel = document.activeElement && document.activeElement.closest && document.activeElement.closest('.panel');
    if (h1 && !typingInPanel) h1.focus({ preventScroll: true });
  }
  if (WEB) webHead();
  Bus.emit('route', { path, query });
  if (!repaint && query.get('admin') === '1') Panel.open();
}

function repaintAll() {
  renderChrome();
  renderRoute({ repaint: true });
}

const Router = {
  /** Navega y resuelve cuando la vista ya está montada. */
  go(hash) {
    return new Promise((resolve) => {
      if (WEB ? webUrl(hash) === location.pathname + location.search : location.hash === hash) return resolve();
      const off = Bus.on('route', () => {
        off();
        resolve();
      });
      location.hash = hash;
    });
  },
};

// Enlaces internos: el clic en un enlace a la página actual también vuelve a montarla (y sube al inicio)
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (WEB) {
    // Enlaces internos con dirección real: se navega sin recargar la página
    const w = e.target.closest && e.target.closest('a[href]');
    if (!w || w.target === '_blank' || w.hasAttribute('download')) return;
    const raw = w.getAttribute('href');
    const internal = raw.startsWith('#/') || (w.origin === location.origin && w.pathname.startsWith(WEB.base) && !/\.[a-z0-9]+$/i.test(w.pathname));
    if (!internal) return;
    e.preventDefault();
    const url = raw.startsWith('#/') ? webUrl(raw) : w.pathname + w.search;
    if (url !== location.pathname + location.search) history.pushState(null, '', url);
    webRender();
    return;
  }
  const a = e.target.closest && e.target.closest('a[href^="#/"]');
  if (!a) return;
  e.preventDefault();
  const href = a.getAttribute('href');
  if (location.hash === href) renderRoute({ repaint: false });
  else location.hash = href;
});
window.addEventListener('hashchange', () => (WEB ? webRender() : renderRoute({ repaint: false })));
if (WEB) {
  window.addEventListener('popstate', () => webRender());
  // Los enlaces #/ruta que crea el sitio se reescriben a su dirección real (para que se puedan copiar, abrir en otra pestaña y rastrear)
  const fix = (a) => {
    const v = a.getAttribute('href');
    if (v && v.startsWith('#/')) a.setAttribute('href', webUrl(v));
  };
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'attributes') m.target.matches('a') && fix(m.target);
      else m.addedNodes.forEach((n) => n.nodeType === 1 && (n.matches('a[href^="#/"]') && fix(n), n.querySelectorAll('a[href^="#/"]').forEach(fix)));
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
}


/* ===== 70-panel-core.js ===== */
/* 70-panel-core.js — AdminPanel (§4.21, §6): carcasa, avisos, campos y listas editables.
   El panel va solo en español (§0.2-5). Sin autenticación: dice en su encabezado que los cambios solo viven en este navegador. */

const PANEL_TABS = [
  ['textos', 'Textos'],
  ['inicio', 'Inicio'],
  ['imagenes', 'Imágenes'],
  ['productos', 'Productos'],
  ['servicios', 'Servicios'],
  ['selector', 'Selector'],
  ['historias', 'Historias'],
  ['instagram', 'Instagram'],
  ['contacto', 'Contacto'],
  ['pedidos', 'Pedidos'],
  ['calculadoras', 'Calculadoras'],
  ['config', 'Configuración'],
];

/* ---- Imágenes subidas (§6.3): FileReader → canvas ≤ 1200 px (logos 600) → WebP .82 (JPEG si no hay WebP) → ≤ 400 KB ---- */
const MAX_IMG_BYTES = 400 * 1024;
async function processImage(file, maxSide) {
  if (!file || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return { ok: false, reason: 'Formato no permitido: usa PNG, JPEG o WebP.' };
  const dataUrl = await new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => rej(new Error('No se pudo leer el archivo.'));
    fr.readAsDataURL(file);
  }).catch((e) => e);
  if (dataUrl instanceof Error) return { ok: false, reason: dataUrl.message };
  const img = new Image();
  const loaded = await new Promise((res) => {
    img.onload = () => res(true);
    img.onerror = () => res(false);
    img.src = dataUrl;
  });
  if (!loaded || !img.naturalWidth) return { ok: false, reason: 'No se pudo abrir la imagen.' };
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const hh = Math.max(1, Math.round(img.naturalHeight * scale));
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = hh;
  cv.getContext('2d').drawImage(img, 0, 0, w, hh);
  let out = cv.toDataURL('image/webp', 0.82);
  if (!out.startsWith('data:image/webp')) out = cv.toDataURL('image/jpeg', 0.82);
  const bytes = Math.round(((out.length - out.indexOf(',') - 1) * 3) / 4);
  if (bytes > MAX_IMG_BYTES) return { ok: false, reason: `La imagen pesa ${Math.round(bytes / 1024)} KB y el máximo es 400 KB. Usa una imagen más pequeña.` };
  if (!DATA_IMG_RE.test(out)) return { ok: false, reason: 'No se pudo convertir la imagen.' };
  return { ok: true, data: out, bytes };
}

/* ---- Búsqueda del elemento en pantalla que corresponde a un dato (§6.1) ------------------------------------------------------ */
const pathOf = (hash) => (hash || '').replace(/^#/, '').split('?')[0] || '/';
function findVisible(sel) {
  return $$(sel, $('#main')).find((e) => !e.closest('.kit-ghost') && e.getClientRects().length > 0) || $$(sel, $('#site-header')).concat($$(sel, $('#site-footer'))).find((e) => e.getClientRects().length > 0) || null;
}
/** "Al tocar un campo, el panel lleva la página a la ruta donde se ve ese dato y resalta el elemento 1,2 s." */
let lastLoc = '';
async function revealLoc(loc) {
  if (!loc) return;
  const sig = JSON.stringify(loc);
  if (sig === lastLoc) return;
  lastLoc = sig;
  if (loc.open === 'cart') return CartUI.open({ focus: false });
  if (loc.open === 'checkout') return Cart.lines().length ? CheckoutUI.open({ focus: false }) : CartUI.open({ focus: false });
  if (loc.open === 'agent') return Agent.open({ focus: false });
  if (loc.route && pathOf(loc.route) !== routePath) await Router.go(loc.route);
  if (loc.sel) setTimeout(() => highlightEl(findVisible(loc.sel)), 40);
}
const CART_KEYS = ['carrito', 'tuCarrito', 'carritoVacio', 'quitar', 'total', 'precioPorDefinir', 'porDefinir', 'finalizar'];
const CHECKOUT_KEYS = ['checkoutTitulo', 'checkoutNota', 'nombre', 'telefono', 'email', 'dirFactura', 'dirEnvio', 'envioCobro', 'envioGratis', 'envioDireccion', 'errResumen', 'pagar', 'pagoSimulado', 'aprobar', 'rechazar', 'paso', 'pedidoOk', 'pedidoRechazado'];
function locText(key) {
  const pre = key.split('.')[0];
  const sel = `[data-k="${key}"]`;
  if (pre === 'nav') return { sel };
  if (pre === 'calc') return key.startsWith('calc.band') ? { route: '#/', sel } : { route: key.startsWith('calc.i.') ? CALC_I : CALC_H, sel: '.bc-root' };
  if (pre === 'servicios' && key.startsWith('servicios.detalle')) return { route: STATE.servicios[0] ? serviceHref(STATE.servicios[0].id) : '#/servicios', sel };
  if (pre === 'productos' && key.startsWith('productos.detalle')) return { route: visibleProducts()[0] ? productHref(visibleProducts()[0].id) : '#/productos', sel };
  if (key.startsWith('productos.comparar')) return { route: '#/productos/700', sel };
  if (key === 'nosotros.portada.anio') return { route: '#/nosotros', sel: '.nos-y' };
  const route = { inicio: '#/', servicios: '#/servicios', productos: '#/productos', nosotros: '#/nosotros', familia: '#/historias', contacto: '#/', terminos: '#/terminos' }[pre];
  return { route, sel };
}
const locUi = (key) => (CART_KEYS.includes(key) ? { open: 'cart' } : CHECKOUT_KEYS.includes(key) ? { open: 'checkout' } : { route: '#/productos', sel: `[data-k="ui.${key}"]` });

/* ---- Constructores de campos ---------------------------------------------------------------------------------------------------- */
const deepEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let panelAfterEdit = () => {};

/** Marca el cambio: actualiza STATE (ya hecho por el campo), programa guardar + repintar (300 ms). */
function edited() {
  Commit.edit();
  panelAfterEdit();
}
function fieldShell(o, ...kids) {
  const reset = h('button', { class: 'pf__reset is-na', type: 'button', 'data-act': 'reset', 'aria-label': 'Volver al valor por defecto', title: 'Volver al valor por defecto' }, '↺');
  const el = h('div', { class: 'pf' + (o.cls ? ' ' + o.cls : ''), 'data-fid': o.fid }, h('div', { class: 'pf__top' }, h('label', { class: 'pf__label' }, o.label), reset), kids);
  el.addEventListener('focusin', () => revealLoc(o.loc));
  return { el, reset };
}
function setResetState(reset, o) {
  const modified = o.def !== undefined && !deepEq(o.get(), o.def());
  reset.classList.toggle('is-na', !modified);
}

/** Campo {es,en}: dos entradas, ES sobre EN, y un "↺" para volver al valor por defecto. */
function bilField(o) {
  // o: {fid, label, obj, key, def?: () => {es,en}, multi?, hint?, loc?}
  const cur = () => {
    const v = o.obj[o.key];
    return isBilingual(v) ? v : { es: typeof v === 'string' ? v : '', en: typeof v === 'string' ? v : '' };
  };
  const mk = (lang) => {
    const Tag = o.multi ? 'textarea' : 'input';
    const el = h(Tag, { class: 'pf__in' + (o.multi ? ' pf__in--multi' : ''), 'data-f': `${o.fid}.${lang}`, 'data-lang': lang, type: o.multi ? null : 'text', rows: o.multi ? '3' : null, spellcheck: 'false' });
    el.value = cur()[lang];
    el.addEventListener('input', () => {
      o.obj[o.key] = Object.assign({}, cur(), { [lang]: el.value });
      if (o.after) o.after();
      setResetState(reset, o2);
      edited();
    });
    return h('div', { class: 'pf__row' }, h('span', { class: 'pf__lang' }, lang.toUpperCase()), el);
  };
  const o2 = { def: o.def, get: cur, loc: o.loc };
  const { el, reset } = fieldShell(o, mk('es'), mk('en'), o.hint && h('div', { class: 'pf__hint' }, o.hint));
  reset.addEventListener('click', () => {
    if (!o.def) return;
    o.obj[o.key] = clone(o.def());
    $$('[data-lang]', el).forEach((i) => (i.value = cur()[i.dataset.lang]));
    setResetState(reset, o2);
    edited();
  });
  setResetState(reset, o2);
  return el;
}

/** Nombre propio (§6.1): UNA sola entrada. Si lo guardado es un marcador {es,en}, la entrada aparece vacía con el marcador como placeholder. */
function nameField(o) {
  // o: {fid, label, obj, key, marker?: {es,en}, def?, loc?, after?}
  const isMarker = () => isObj(o.obj[o.key]);
  const get = () => o.obj[o.key];
  const input = h('input', { class: 'pf__in', 'data-f': o.fid, type: 'text', spellcheck: 'false', placeholder: isMarker() ? o.obj[o.key].es : o.marker ? o.marker.es : '' });
  input.value = isMarker() ? '' : String(o.obj[o.key] == null ? '' : o.obj[o.key]);
  const o2 = { def: o.def, get, loc: o.loc };
  const { el, reset } = fieldShell(o, h('div', { class: 'pf__row' }, input));
  input.addEventListener('input', () => {
    o.obj[o.key] = input.value; // lo que se escriba se guarda como texto plano
    setResetState(reset, o2);
    edited();
  });
  reset.addEventListener('click', () => {
    if (!o.def) return;
    o.obj[o.key] = clone(o.def());
    input.value = isMarker() ? '' : String(o.obj[o.key]);
    input.placeholder = isMarker() ? o.obj[o.key].es : '';
    setResetState(reset, o2);
    edited();
  });
  setResetState(reset, o2);
  return el;
}

/** Texto simple con validación: `validate(v) → true | mensaje`. Si no valida, no se guarda y se marca en rojo. */
function textField(o) {
  // o: {fid, label, obj, key, def?, validate?, parse?, format?, type?, hint?, loc?, placeholder?}
  const fmt = o.format || ((v) => (v == null ? '' : String(v)));
  const input = h('input', { class: 'pf__in', 'data-f': o.fid, type: o.type || 'text', spellcheck: 'false', placeholder: o.placeholder || '', inputmode: o.inputmode || null });
  input.value = fmt(o.obj[o.key]);
  const msg = h('div', { class: 'pf__err', role: 'alert' });
  const o2 = { def: o.def, get: () => o.obj[o.key], loc: o.loc };
  const { el, reset } = fieldShell(o, h('div', { class: 'pf__row' }, input), msg, o.hint && h('div', { class: 'pf__hint' }, o.hint));
  input.addEventListener('input', () => {
    const raw = input.value;
    const parsed = o.parse ? o.parse(raw) : raw;
    const ok = o.validate ? o.validate(parsed, raw) : true;
    if (ok !== true) {
      input.setAttribute('aria-invalid', 'true');
      msg.textContent = ok;
      return; // no se guarda un valor inválido
    }
    input.removeAttribute('aria-invalid');
    msg.textContent = '';
    o.obj[o.key] = parsed;
    setResetState(reset, o2);
    edited();
  });
  reset.addEventListener('click', () => {
    if (!o.def) return;
    o.obj[o.key] = clone(o.def());
    input.value = fmt(o.obj[o.key]);
    input.removeAttribute('aria-invalid');
    msg.textContent = '';
    setResetState(reset, o2);
    edited();
  });
  setResetState(reset, o2);
  return el;
}

function selectField(o) {
  // o: {fid, label, obj, key, options: [[value,label]], def?, loc?, parse?}
  const sel = h('select', { class: 'pf__in', 'data-f': o.fid }, o.options.map(([v, l]) => h('option', { value: v == null ? '' : v }, l)));
  const val = (v) => (v == null ? '' : String(v));
  sel.value = val(o.obj[o.key]);
  const o2 = { def: o.def, get: () => o.obj[o.key], loc: o.loc };
  const { el, reset } = fieldShell(o, h('div', { class: 'pf__row' }, sel));
  sel.addEventListener('change', () => {
    o.obj[o.key] = sel.value === '' ? null : sel.value;
    setResetState(reset, o2);
    if (o.onChange) o.onChange();
    edited();
  });
  reset.addEventListener('click', () => {
    if (!o.def) return;
    o.obj[o.key] = clone(o.def());
    sel.value = val(o.obj[o.key]);
    setResetState(reset, o2);
    if (o.onChange) o.onChange();
    edited();
  });
  setResetState(reset, o2);
  return el;
}

function checkField(o) {
  // o: {fid, label, obj, key, check?: (checked) => true | msg, loc?}
  const input = h('input', { type: 'checkbox', 'data-f': o.fid, class: 'pf__chk' });
  input.checked = !!o.obj[o.key];
  if (o.disabled && o.disabled()) input.disabled = true;
  const msg = h('div', { class: 'pf__err', role: 'alert' });
  const el = h('div', { class: 'pf pf--check', 'data-fid': o.fid }, h('label', { class: 'pf__chkrow' }, input, h('span', null, o.label)), msg);
  el.addEventListener('focusin', () => revealLoc(o.loc));
  input.addEventListener('change', () => {
    if (o.check) {
      const ok = o.check(input.checked);
      if (ok !== true) {
        input.checked = !input.checked;
        msg.textContent = ok;
        return;
      }
    }
    msg.textContent = '';
    o.obj[o.key] = input.checked;
    if (o.onChange) o.onChange();
    edited();
  });
  return el;
}

/** Imagen: vista previa, "Reemplazar" (etiqueta + input[type=file], sin <button>) y "↺". `maxSide` 1200 (logos 600). */
function imageField(o) {
  // o: {fid, label, obj, key, def?, maxSide?, loc?, nullable?}
  const preview = h('div', { class: 'pf__prev' });
  const paint = () => {
    fill(preview, imgSrc(o.obj[o.key]) ? h('img', { src: imgSrc(o.obj[o.key]), alt: '' }) : h('span', { class: 'pf__noimg' }, 'Sin imagen'));
  };
  paint();
  const msg = h('div', { class: 'pf__err', role: 'alert' });
  const file = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', class: 'pf__file', 'data-f': o.fid, 'aria-label': 'Reemplazar: ' + o.label });
  const o2 = { def: o.def, get: () => o.obj[o.key], loc: o.loc };
  const { el, reset } = fieldShell(
    o,
    h('div', { class: 'pf__imgrow' }, preview, h('label', { class: 'pf__btn' }, h('span', null, 'Reemplazar'), file)),
    msg,
    o.hint && h('div', { class: 'pf__hint' }, o.hint)
  );
  file.addEventListener('change', async () => {
    const f = file.files && file.files[0];
    file.value = '';
    if (!f) return;
    const r = await processImage(f, o.maxSide || 1200);
    if (!r.ok) {
      msg.textContent = r.reason;
      panelNotice('warn', r.reason);
      return;
    }
    msg.textContent = '';
    o.obj[o.key] = r.data;
    paint();
    setResetState(reset, o2);
    edited();
  });
  reset.addEventListener('click', () => {
    if (!o.def) return;
    o.obj[o.key] = clone(o.def());
    paint();
    setResetState(reset, o2);
    edited();
  });
  setResetState(reset, o2);
  return el;
}

/* ---- Listas: ordenar con ▲▼, agregar y eliminar (siempre con ConfirmDialog) ------------------------------------------------------------ */
const openRows = {}; // lista → clave del elemento abierto
/** o: {name, items, key(it, i), title(it,i) → nodo|texto, badge?(it) → texto, body(it,i) → nodo, onAdd?, addLabel?, remove(i) → texto del aviso | true, move?(i, d), confirm?: {title, text}, max?, min? (con ese mínimo, «Eliminar» queda deshabilitado), noReorder?} */
function listEditor(o, rerender) {
  const wrap = h('div', { class: 'pl', 'data-list': o.name });
  const rows = h('div', { class: 'pl__rows' });
  o.items.forEach((it, i) => {
    const k = String(o.key(it, i));
    const isOpen = openRows[o.name] === k;
    const body = h('div', { class: 'pl__body', hidden: isOpen ? null : '' }, isOpen ? o.body(it, i) : null);
    const toggle = h(
      'button',
      {
        class: 'pl__toggle',
        type: 'button',
        'aria-expanded': String(isOpen),
        'data-act': 'toggle',
        'data-id': k,
        onClick: () => {
          const now = body.hidden;
          openRows[o.name] = now ? k : null;
          rerender();
        },
      },
      h('span', { class: 'pl__caret', 'aria-hidden': 'true' }, '▸'),
      h('span', { class: 'pl__title' }, o.title(it, i)),
      o.badge && o.badge(it) && h('span', { class: 'pl__badge' }, o.badge(it))
    );
    const mv = (d, glyph, label) =>
      h(
        'button',
        { class: 'pl__mv' + ((d < 0 && i === 0) || (d > 0 && i === o.items.length - 1) ? ' is-na' : ''), type: 'button', 'data-act': d < 0 ? 'up' : 'down', 'data-id': k, 'aria-label': label, onClick: () => (o.move ? o.move(i, d) : swapItems(o.items, i, i + d), edited(), rerender()) },
        glyph
      );
    const atMin = o.min != null && o.items.length <= o.min;
    const del = h('button', { class: 'pl__del', type: 'button', 'data-act': 'del', 'data-id': k, disabled: atMin ? '' : null, title: atMin ? 'Debe quedar al menos ' + o.min + '.' : null, onClick: () => confirmDelete(o, it, i, rerender) }, 'Eliminar');
    rows.append(h('div', { class: 'pl__row' + (isOpen ? ' is-open' : ''), 'data-id': k }, h('div', { class: 'pl__head' }, toggle, !o.noReorder && mv(-1, '▲', 'Subir'), !o.noReorder && mv(1, '▼', 'Bajar'), del), body));
  });
  wrap.append(rows);
  if (o.onAdd) {
    const atMax = o.max != null && o.items.length >= o.max;
    wrap.append(
      h(
        'button',
        {
          class: 'pl__add',
          type: 'button',
          'data-act': 'add-' + o.name,
          onClick: () => {
            if (atMax) return panelNotice('warn', `Máximo ${o.max} elementos en esta lista.`);
            const k = o.onAdd();
            if (k != null) openRows[o.name] = String(k);
            edited();
            rerender();
          },
        },
        '+ ' + o.addLabel
      )
    );
    if (atMax) wrap.append(h('div', { class: 'pf__hint' }, `Máximo ${o.max}.`));
  }
  return wrap;
}
function swapItems(arr, i, j) {
  if (j < 0 || j >= arr.length) return;
  [arr[i], arr[j]] = [arr[j], arr[i]];
}
function confirmDelete(o, it, i, rerender) {
  ConfirmDialog({
    title: (o.confirm && o.confirm.title) || 'Eliminar',
    text: (o.confirm && o.confirm.text) || '¿Eliminar este elemento? Esta acción no se puede deshacer.',
    actionLabel: 'Eliminar',
    danger: true,
    onConfirm: () => {
      const info = o.remove(i);
      if (typeof info === 'string' && info) panelNotice('ok', info);
      if (openRows[o.name] === String(o.key(it, i))) openRows[o.name] = null;
      edited();
      rerender();
    },
  });
}

/** <n> en los ids = el menor entero ≥ 1 que no use ya otro id con ese prefijo (§6.4). */
function nextId(prefix, list) {
  const used = new Set(list.map((x) => x.id));
  let n = 1;
  while (used.has(`${prefix}-${n}`)) n++;
  return `${prefix}-${n}`;
}
const newBil = (marker) => ({ es: marker.es, en: marker.en });
const defItem = (list, id) => (DEFAULTS[list] || []).find((x) => x.id === id);

/* ---- Avisos del panel -------------------------------------------------------------------------------------------------------------------- */
let noticeEl = null;
function panelNotice(kind, content) {
  if (!noticeEl) return;
  const items = Array.isArray(content) ? content : [content];
  fill(noticeEl, h('div', { class: 'panel__n panel__n--' + kind, 'data-notice': kind }, items.length === 1 ? items[0] : h('ul', null, items.map((x) => h('li', null, x))), h('button', { class: 'panel__nx', type: 'button', 'aria-label': 'Cerrar aviso', onClick: () => fill(noticeEl) }, '✕')));
}


/* ===== 72-panel-tabs.js ===== */
/* 72-panel-tabs.js — las 10 pestañas del panel (§6.2). Cada una es `(host, rerender) → void`. */

const HINT_TOKENS = 'Tokens: ' + TOKENS_AYUDA + ' · *énfasis* · [Pendiente: …] se ve como marcador';
const TXT_GROUPS = [
  ['nav', 'Navegación', (k) => k.startsWith('nav.')],
  ['inicio', 'Inicio', (k) => k.startsWith('inicio.')],
  ['servicios', 'Servicios', (k) => k.startsWith('servicios.')],
  ['productos', 'Productos', (k) => k.startsWith('productos.')],
  ['nosotros', 'Nosotros', (k) => k.startsWith('nosotros.')],
  ['familia', 'Historias BIOOMA', (k) => k.startsWith('familia.')],
  ['contacto', 'Contacto', (k) => k.startsWith('contacto.')],
  ['calc', 'Calculadoras', (k) => k.startsWith('calc.')],
  ['footer', 'Pie de página', (k) => k.startsWith('footer.')],
  ['terminos', 'Términos y condiciones', (k) => k.startsWith('terminos.')],
];
const openGroups = new Set();
let searchQuery = '';

/** Lista de textos {es,en} simples (sectores, incluye, aplicaciones…) con ▲▼, agregar y eliminar. */
function bilListEditor(name, arr, marker, label, rerender, fidPrefix, loc) {
  return listEditor(
    {
      name,
      items: arr,
      key: (it, i) => String(i),
      title: (it) => t(it).slice(0, 70) || '(vacío)',
      body: (it, i) => bilField({ fid: `${fidPrefix}.${i}`, label, obj: arr, key: i, multi: true, hint: HINT_TOKENS, loc }),
      onAdd: () => {
        arr.push(newBil(marker));
        return arr.length - 1;
      },
      addLabel: 'Agregar',
      remove: (i) => {
        arr.splice(i, 1);
      },
    },
    rerender
  );
}

/* ============================== Textos ============================== */
function tabTextos(host, rerender) {
  const defT = (key) => () => DEFAULTS.textos[key];
  const textFields = (pred) =>
    Object.keys(DEFAULTS.textos)
      .filter(pred)
      .map((key) => {
        const cur = STATE.textos[key] || DEFAULTS.textos[key];
        const long = Math.max(t2(cur, 'es').length, t2(cur, 'en').length) > 64;
        return bilField({ fid: `textos.${key}`, label: key, obj: STATE.textos, key, def: defT(key), multi: long, hint: HINT_TOKENS, loc: locText(key) });
      });
  const empresaFields = () => {
    const e = STATE.empresa;
    const d = DEFAULTS.empresa;
    const numField = (key, label, loc) =>
      textField({ fid: `empresa.${key}`, label, obj: e, key, def: () => d[key], type: 'number', parse: (s) => (s.trim() === '' ? NaN : Number(s)), validate: (v) => (Number.isFinite(v) && v >= 0 ? true : 'Debe ser un número ≥ 0'), loc });
    return [
      nameField({ fid: 'empresa.nombreEmpresa', label: 'nombreEmpresa', obj: e, key: 'nombreEmpresa', def: () => d.nombreEmpresa, loc: { sel: '.hdr__logo--op' } }),
      nameField({ fid: 'empresa.nombreProductos', label: 'nombreProductos', obj: e, key: 'nombreProductos', def: () => d.nombreProductos, loc: { sel: '.hdr__logo--bio' } }),
      numField('desde', 'desde', { route: '#/', sel: '[data-k="empresa.desde"]' }),
      // v9: los años ya no se editan: se calculan solos (año actual − desde)
      h('div', { class: 'pf', 'data-fid': 'empresa.anos' }, h('div', { class: 'pf__top' }, h('span', { class: 'pf__label' }, 'anos')), h('div', { class: 'pf__hint' }, `Automático: ${companyYears()} (año actual − desde). Cambia solo cada 1 de enero.`)),
      ...['eslogan', 'razonSocial', 'nit', 'ciudad'].map((k) => bilField({ fid: `empresa.${k}`, label: k, obj: e, key: k, def: () => d[k], hint: k === 'nit' ? 'Dato guardado: el sitio no lo muestra.' : HINT_TOKENS, loc: k === 'nit' ? null : { sel: `[data-k="empresa.${k}"]` } })),
    ];
  };
  const faqGroup = (name, list, markerBase, loc) => () => [
    listEditor(
      {
        name,
        items: STATE[list],
        key: (it, i) => String(i),
        title: (it) => t(it.p).slice(0, 70) || '(vacío)',
        body: (it, i) => h('div', null, bilField({ fid: `${list}.${i}.p`, label: 'Pregunta', obj: it, key: 'p', hint: HINT_TOKENS, loc: { route: loc, sel: `[data-k="${list}.${i}"]` } }), bilField({ fid: `${list}.${i}.r`, label: 'Respuesta', obj: it, key: 'r', multi: true, hint: HINT_TOKENS, loc: { route: loc, sel: `[data-k="${list}.${i}"]` } })),
        onAdd: () => {
          STATE[list].push({ p: newBil(DEFAULTS.nuevos.pregunta.p), r: newBil(DEFAULTS.nuevos.pregunta.r) });
          return STATE[list].length - 1;
        },
        addLabel: 'Agregar pregunta',
        remove: (i) => {
          STATE[list].splice(i, 1);
        },
      },
      rerender
    ),
  ];
  const groups = [
    ...TXT_GROUPS.map(([id, title, pred]) => [id, title, () => textFields((k) => pred(k))]),
    ['empresa', 'Empresa', empresaFields],
    ['faq', 'Preguntas de productos', faqGroup('faq', 'faq', 'nuevos', '#/productos')],
    ['faqServicios', 'Preguntas de servicios', faqGroup('faqServicios', 'faqServicios', 'nuevos', '#/servicios')],
    ['sectores', 'Sectores', () => [bilListEditor('sectores', STATE.sectores, DEFAULTS.nuevos.sector, 'Sector', rerender, 'sectores', { route: '#/servicios', sel: '[data-k="sectores"]' })]],
    [
      'ui',
      'Interfaz',
      () =>
        Object.keys(DEFAULTS.ui).map((key) => {
          const cur = STATE.ui[key] || DEFAULTS.ui[key];
          return bilField({ fid: `ui.${key}`, label: 'ui.' + key, obj: STATE.ui, key, def: () => DEFAULTS.ui[key], multi: Math.max(t2(cur, 'es').length, t2(cur, 'en').length) > 64, hint: HINT_TOKENS, loc: locUi(key) });
        }),
    ],
    [
      'agente',
      'Asistente',
      () =>
        Object.keys(DEFAULTS.agente).map((key) => {
          const loc = { open: 'agent' };
          if (Array.isArray(DEFAULTS.agente[key])) {
            return textField({
              fid: `agente.${key}`,
              label: 'agente.' + key + ' (separadas por comas)',
              obj: STATE.agente,
              key,
              def: () => DEFAULTS.agente[key],
              format: (v) => (Array.isArray(v) ? v.join(', ') : ''),
              parse: (s) => s.split(',').map((x) => x.trim()).filter(Boolean),
              loc,
            });
          }
          const cur = STATE.agente[key] || DEFAULTS.agente[key];
          return bilField({ fid: `agente.${key}`, label: 'agente.' + key, obj: STATE.agente, key, def: () => DEFAULTS.agente[key], multi: Math.max(t2(cur, 'es').length, t2(cur, 'en').length) > 64, hint: HINT_TOKENS, loc });
        }),
    ],
  ];

  const search = h('input', { class: 'pf__in panel__search', type: 'search', placeholder: 'Buscar por clave o texto…', 'aria-label': 'Buscar texto', 'data-f': 'textos-search', value: searchQuery });
  search.value = searchQuery;
  host.append(search);
  const built = new Map(); // id → {box, fields:[el]}
  const groupEls = groups.map(([id, title, build]) => {
    const box = h('div', { class: 'pg__body' });
    const btn = h('button', { class: 'pg__head', type: 'button', 'aria-expanded': 'false', 'data-group': id }, h('span', { class: 'pl__caret', 'aria-hidden': 'true' }, '▸'), title);
    const wrap = h('section', { class: 'pg', 'data-group': id }, btn, box);
    const ensure = () => {
      if (!built.has(id)) {
        const fields = build();
        fill(box, fields);
        built.set(id, fields);
      }
    };
    const setOpen = (v) => {
      if (v) {
        ensure();
        openGroups.add(id);
      } else openGroups.delete(id);
      btn.setAttribute('aria-expanded', String(v));
      box.hidden = !v;
      wrap.classList.toggle('is-open', v);
    };
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    setOpen(openGroups.has(id));
    return { id, wrap, ensure, setOpen, box };
  });
  host.append(...groupEls.map((g) => g.wrap));

  // Buscador: filtra campos por clave o texto; mientras hay búsqueda se abren los grupos con coincidencias
  const applySearch = () => {
    searchQuery = search.value.trim().toLowerCase();
    groupEls.forEach((g) => {
      if (!searchQuery) {
        g.wrap.hidden = false;
        $$('.pf, .pl', g.box).forEach((f) => (f.hidden = false));
        g.setOpen(openGroups.has(g.id));
        return;
      }
      g.ensure();
      let any = false;
      $$('.pf', g.box).forEach((f) => {
        const text = (f.getAttribute('data-fid') + ' ' + $$('input,textarea', f).map((i) => i.value).join(' ')).toLowerCase();
        const hit = text.includes(searchQuery);
        f.hidden = !hit;
        any = any || hit;
      });
      g.wrap.hidden = !any;
      if (any) {
        g.box.hidden = false;
        $('.pg__head', g.wrap).setAttribute('aria-expanded', 'true');
        g.wrap.classList.add('is-open');
      }
    });
  };
  search.addEventListener('input', applySearch);
  if (searchQuery) applySearch();
}

/* ============================== Inicio (v7 §6.1) ============================== */
/** Casillas de selección múltiple por id con tope (carpetas del Inicio). Mismo mensaje que productChecks al pasar del tope. */
function idChecks(o) {
  // o: {fidBase, title, items: [{id, nombre (nodo), hidden?}], list, max, noun, loc, note?}
  const msg = h('div', { class: 'pf__err', role: 'alert' });
  const wrap = h('div', { class: 'pf pf--checks' }, h('div', { class: 'pf__label' }, o.title), msg, o.note && h('div', { class: 'pf__hint' }, o.note));
  o.items.forEach((it) => {
    const input = h('input', { type: 'checkbox', class: 'pf__chk', 'data-f': `${o.fidBase}.${it.id}` });
    input.checked = o.list.includes(it.id);
    input.addEventListener('change', () => {
      if (input.checked && o.list.length >= o.max) {
        input.checked = false;
        msg.textContent = `Máximo ${o.max} ${o.noun}.`;
        return;
      }
      msg.textContent = '';
      const i = o.list.indexOf(it.id);
      if (input.checked && i < 0) o.list.push(it.id);
      else if (!input.checked && i >= 0) o.list.splice(i, 1);
      edited();
    });
    wrap.append(h('label', { class: 'pf__chkrow' }, input, h('span', null, it.nombre, it.hidden && ' (oculto)')));
  });
  wrap.addEventListener('focusin', () => revealLoc(o.loc));
  return wrap;
}

function tabInicio(host, rerender) {
  const locHero = { route: '#/', sel: '.hero--home' };

  // 1. Hero: imagen de BIOOMY y su posición
  host.append(h('h3', { class: 'panel__h' }, 'Hero'));
  host.append(
    imageField({ fid: 'imagenes.bioomyHero', label: 'Imagen de BIOOMY (hero del Inicio)', obj: STATE.imagenes, key: 'bioomyHero', def: () => DEFAULTS.imagenes.bioomyHero, maxSide: 800, hint: 'PNG o WebP con fondo transparente.', loc: locHero }),
    selectField({
      fid: 'ajustes.bioomyHero',
      label: 'Posición de BIOOMY',
      obj: STATE.ajustes,
      key: 'bioomyHero',
      options: [['derecha', 'Derecha'], ['izquierda', 'Izquierda'], ['arriba', 'Arriba'], ['oculto', 'Oculto']],
      def: () => DEFAULTS.ajustes.bioomyHero,
      loc: locHero,
    })
  );

  // 2. Carpetas del Inicio
  host.append(h('h3', { class: 'panel__h' }, 'Carpetas del Inicio'));
  host.append(
    idChecks({ fidBase: 'carpetas.servicios', title: 'Servicios en la carpeta (máx. 4)', items: STATE.servicios.map((s) => ({ id: s.id, nombre: R(s.nombre) })), list: STATE.carpetas.servicios, max: 4, noun: 'servicios', loc: { route: '#/', sel: '[data-k="carpetas.servicios"]' } }),
    idChecks({ fidBase: 'carpetas.productos', title: 'Productos en la carpeta (máx. 4)', items: STATE.productos.map((p) => ({ id: p.id, nombre: R(productName(p)), hidden: !p.visible })), list: STATE.carpetas.productos, max: 4, noun: 'productos', note: 'Los productos marcados (oculto) no se muestran en la carpeta.', loc: { route: '#/', sel: '[data-k="carpetas.productos"]' } })
  );
}

/* ============================== Imágenes ============================== */
function tabImagenes(host, rerender) {
  const items = [
    ['logoEmpresa', 'Logo de la empresa (BiomaOP)', 600, { sel: '.hdr__logo--op' }],
    ['logoProductos', 'Logo de los productos (BIOOMA)', 600, { sel: '.hdr__logo--bio' }],
    ['bioomy', 'BIOOMY', 1200, { route: '#/productos', sel: '[data-k="imagenes.bioomy"]' }],
  ];
  host.append(h('h3', { class: 'panel__h' }, 'Imágenes del sitio'), h('p', { class: 'panel__help' }, 'La imagen de BIOOMY del hero del Inicio está en la pestaña Inicio.'));
  items.forEach(([key, label, maxSide, loc]) => host.append(imageField({ fid: `imagenes.${key}`, label, obj: STATE.imagenes, key, def: () => DEFAULTS.imagenes[key], maxSide, loc })));
  host.append(h('h3', { class: 'panel__h' }, 'Clientes (marquesina)'));
  host.append(
    listEditor(
      {
        name: 'clientes',
        items: STATE.clientes,
        key: (c) => c.id,
        title: (c) => R(clientName(c)),
        badge: (c) => (clientComplete(c) ? '' : 'incompleto'),
        body: (c) =>
          h(
            'div',
            null,
            nameField({ fid: `clientes.${c.id}.nombre`, label: 'Nombre', obj: c, key: 'nombre', marker: DEFAULTS.nuevos.cliente.nombre, def: defItem('clientes', c.id) ? () => defItem('clientes', c.id).nombre : undefined, loc: { route: '#/', sel: '[data-k="clientes"]' } }),
            imageField({ fid: `clientes.${c.id}.img`, label: 'Logo', obj: c, key: 'img', maxSide: 600, def: defItem('clientes', c.id) ? () => defItem('clientes', c.id).img : undefined, loc: { route: '#/', sel: '[data-k="clientes"]' } })
          ),
        onAdd: () => {
          const id = nextId('cliente', STATE.clientes);
          STATE.clientes.push({ id, nombre: newBil(DEFAULTS.nuevos.cliente.nombre), img: null });
          return id;
        },
        addLabel: 'Agregar cliente',
        remove: (i) => {
          STATE.clientes.splice(i, 1);
        },
      },
      rerender
    )
  );
}

/* ============================== Productos ============================== */
const LINEA_OPTS = [
  [null, '— elegir línea —'],
  ['hogar', 'Hogar'],
  ['industrial', 'Industrial'],
  ['ambas', 'Hogar e Industrial'],
];
function productBody(p, rerender) {
  const d = defItem('productos', p.id);
  const dd = (key) => (d ? () => d[key] : undefined);
  const loc = { route: '#/productos', sel: `[data-k="productos.${p.id}"]` };
  const f = (key, label, multi) => bilField({ fid: `productos.${p.id}.${key}`, label, obj: p, key, def: dd(key), multi, hint: HINT_TOKENS, loc });
  return h(
    'div',
    null,
    nameField({ fid: `productos.${p.id}.nombre`, label: 'Nombre', obj: p, key: 'nombre', marker: DEFAULTS.nuevos.producto.nombre, def: dd('nombre'), loc }),
    selectField({
      fid: `productos.${p.id}.linea`,
      label: 'Línea',
      obj: p,
      key: 'linea',
      options: LINEA_OPTS,
      def: d ? () => d.linea : undefined,
      loc,
      onChange: () => {
        if (!p.linea) p.visible = false; // sin línea no puede estar visible
        rerender();
      },
    }),
    f('tag', 'Categoría (tag)'),
    f('corto', 'Descripción corta', true),
    f('descripcion', 'Descripción', true),
    f('presentacion', 'Presentación'),
    h('div', { class: 'pf' }, h('div', { class: 'pf__label' }, 'Aplicaciones'), bilListEditor(`apl-${p.id}`, p.aplicaciones, DEFAULTS.nuevos.producto.descripcion, 'Aplicación', rerender, `productos.${p.id}.aplicaciones`, loc)),
    h('div', { class: 'pf' }, h('div', { class: 'pf__label' }, 'Beneficios'), bilListEditor(`ben-${p.id}`, p.beneficios, DEFAULTS.nuevos.producto.descripcion, 'Beneficio', rerender, `productos.${p.id}.beneficios`, loc)),
    imageField({ fid: `productos.${p.id}.img`, label: 'Imagen', obj: p, key: 'img', def: d ? () => d.img : undefined, maxSide: 1200, loc }),
    textField({
      fid: `productos.${p.id}.precio`,
      label: 'Precio (COP)',
      obj: p,
      key: 'precio',
      type: 'number',
      def: d ? () => d.precio : undefined,
      parse: (s) => (s.trim() === '' ? null : Number(s)),
      validate: (v) => (v === null || (Number.isFinite(v) && v >= 0) ? true : 'Debe ser un número ≥ 0 o estar vacío'),
      hint: 'Vacío = precio por definir.',
      loc,
    }),
    checkField({ fid: `productos.${p.id}.cartable`, label: 'Se vende en línea', obj: p, key: 'cartable', loc }),
    checkField({
      fid: `productos.${p.id}.visible`,
      label: 'Visible en el sitio',
      obj: p,
      key: 'visible',
      disabled: () => !p.linea, // el interruptor queda deshabilitado hasta que se elija la línea
      check: (c) => (c && !p.linea ? 'Elige primero la línea.' : true),
      loc,
    })
  );
}
function tabProductos(host, rerender) {
  host.append(
    h('p', { class: 'panel__help' }, 'Un producto nuevo nace oculto y sin línea: no sale en el sitio hasta que elijas la línea y lo actives.'),
    listEditor(
      {
        name: 'productos',
        items: STATE.productos,
        key: (p) => p.id,
        title: (p) => [imgSrc(p.img) ? h('img', { class: 'pl__thumb', src: imgSrc(p.img), alt: '' }) : null, R(productName(p))],
        badge: (p) => (p.visible ? '' : 'oculto'),
        body: (p) => productBody(p, rerender),
        onAdd: () => {
          const id = nextId('producto', STATE.productos);
          const n = DEFAULTS.nuevos.producto;
          STATE.productos.push({ id, nombre: newBil(n.nombre), linea: null, img: null, cartable: false, visible: false, precio: null, tag: newBil(n.tag), corto: newBil(n.corto), descripcion: newBil(n.descripcion), presentacion: newBil(n.presentacion), aplicaciones: [], beneficios: [] });
          return id;
        },
        addLabel: 'Agregar producto',
        confirm: { title: 'Eliminar producto', text: '¿Eliminar este producto? También se quita de los casos del selector, de los servicios, de los carritos y de las carpetas del Inicio. No se puede deshacer.' },
        remove: (i) => {
          const id = STATE.productos[i].id;
          STATE.productos.splice(i, 1);
          let casos = 0;
          let servicios = 0;
          STATE.casosKit.forEach((c) => {
            if (c.productos.includes(id)) {
              c.productos = c.productos.filter((x) => x !== id);
              casos++;
            }
          });
          STATE.servicios.forEach((s) => {
            if (s.productos.includes(id)) {
              s.productos = s.productos.filter((x) => x !== id);
              servicios++;
            }
          });
          const lineas = Cart.prune();
          // v7 §6.4: también sale de las carpetas del Inicio
          const enCarpeta = STATE.carpetas.productos.includes(id);
          STATE.carpetas.productos = STATE.carpetas.productos.filter((x) => x !== id);
          return `Se eliminó el producto y se cambiaron ${casos} caso(s) del selector, ${servicios} servicio(s) y ${lineas} línea(s) de carrito${enCarpeta ? '; se quitó de las carpetas del Inicio' : ''}.`;
        },
      },
      rerender
    )
  );
}

/* Casillas de selección múltiple de productos (servicios y casos del selector) */
function productChecks(fidBase, list, max, loc) {
  const msg = h('div', { class: 'pf__err', role: 'alert' });
  const wrap = h('div', { class: 'pf pf--checks' }, h('div', { class: 'pf__label' }, 'Productos'), msg);
  STATE.productos.forEach((p) => {
    const input = h('input', { type: 'checkbox', class: 'pf__chk', 'data-f': `${fidBase}.${p.id}` });
    input.checked = list.includes(p.id);
    input.addEventListener('change', () => {
      if (input.checked && max != null && list.length >= max) {
        input.checked = false;
        msg.textContent = `Máximo ${max} productos.`;
        return;
      }
      msg.textContent = '';
      const i = list.indexOf(p.id);
      if (input.checked && i < 0) list.push(p.id);
      else if (!input.checked && i >= 0) list.splice(i, 1);
      edited();
    });
    wrap.append(h('label', { class: 'pf__chkrow' }, input, h('span', null, R(productName(p)), !p.visible && ' (oculto)')));
  });
  wrap.addEventListener('focusin', () => revealLoc(loc));
  return wrap;
}

/* ============================== Servicios ============================== */
function tabServicios(host, rerender) {
  host.append(
    listEditor(
      {
        name: 'servicios',
        items: STATE.servicios,
        key: (s) => s.id,
        title: (s) => R(s.nombre),
        body: (s) => {
          const d = defItem('servicios', s.id);
          const dd = (key) => (d ? () => d[key] : undefined);
          const loc = { route: '#/servicios', sel: `[data-k="servicios.${s.id}"]` };
          const f = (key, label, multi) => bilField({ fid: `servicios.${s.id}.${key}`, label, obj: s, key, def: dd(key), multi, hint: HINT_TOKENS, loc });
          return h(
            'div',
            null,
            f('nombre', 'Nombre'),
            selectField({ fid: `servicios.${s.id}.icono`, label: 'Vector', obj: s, key: 'icono', options: SVC_ICON_KEYS.map((k) => ['svg:' + k, SVC_ICON_NAMES[k]]), def: d ? () => d.icono : () => 'svg:gota', loc }),
            imageField({ fid: `servicios.${s.id}.iconoImg`, label: 'Imagen propia (reemplaza el vector)', obj: s, key: 'iconoImg', maxSide: 400, def: () => null, loc }),
            f('gancho', 'Gancho (una frase)', true),
            f('resumen', 'Resumen', true),
            h('div', { class: 'pf' }, h('div', { class: 'pf__label' }, 'Qué incluye'), bilListEditor(`inc-${s.id}`, s.incluye, DEFAULTS.nuevos.servicio.resumen, 'Elemento', rerender, `servicios.${s.id}.incluye`, loc)),
            productChecks(`servicios.${s.id}.productos`, s.productos, null, loc),
            f('mensajeWA', 'Mensaje de WhatsApp', true)
          );
        },
        onAdd: () => {
          const id = nextId('servicio', STATE.servicios);
          const n = DEFAULTS.nuevos.servicio;
          STATE.servicios.push({ id, icono: n.icono || 'svg:gota', iconoImg: null, nombre: newBil(n.nombre), gancho: newBil(n.gancho), resumen: newBil(n.resumen), incluye: [], productos: [], mensajeWA: clone(STATE.contacto.mensajeWA) });
          return id;
        },
        addLabel: 'Agregar servicio',
        confirm: { title: 'Eliminar servicio', text: '¿Eliminar este servicio? También se quita de los casos del selector que lo usan y de las carpetas del Inicio. No se puede deshacer.' },
        remove: (i) => {
          const id = STATE.servicios[i].id;
          STATE.servicios.splice(i, 1);
          let casos = 0;
          STATE.casosKit.forEach((c) => {
            if (c.servicio === id) {
              c.servicio = null;
              casos++;
            }
          });
          // v7 §6.4: también sale de las carpetas del Inicio
          const enCarpeta = STATE.carpetas.servicios.includes(id);
          STATE.carpetas.servicios = STATE.carpetas.servicios.filter((x) => x !== id);
          return `Se eliminó el servicio y se cambiaron ${casos} caso(s) del selector${enCarpeta ? '; se quitó de las carpetas del Inicio' : ''}.`;
        },
      },
      rerender
    )
  );
}

/* ============================== Selector ============================== */
function tabSelector(host, rerender) {
  host.append(
    listEditor(
      {
        name: 'selector',
        items: STATE.casosKit,
        key: (c) => c.id,
        title: (c) => [kitIconEl(c, 'pl__kitico'), ' ', R(c.label)], // v8: el vector del caso (antes, el emoji)
        body: (c) => {
          const d = defItem('casosKit', c.id);
          const dd = (key) => (d ? () => d[key] : undefined);
          const loc = { route: '#/productos?caso=' + encodeURIComponent(c.id), sel: '[data-k="casosKit"]' };
          const f = (key, label, multi) => bilField({ fid: `casosKit.${c.id}.${key}`, label, obj: c, key, def: dd(key), multi, hint: HINT_TOKENS, loc });
          if (!c.servicioTexto) c.servicioTexto = newBil(DEFAULTS.nuevos.caso.servicioTexto);
          return h(
            'div',
            null,
            selectField({ fid: `casosKit.${c.id}.icono`, label: 'Vector', obj: c, key: 'icono', options: SVC_ICON_KEYS.map((k) => ['svg:' + k, SVC_ICON_NAMES[k]]), def: d ? () => d.icono : () => 'svg:gota', loc }),
            f('label', 'Nombre del caso'),
            f('titulo', 'Título', true),
            f('texto', 'Explicación', true),
            selectField({ fid: `casosKit.${c.id}.servicio`, label: 'Servicio relacionado', obj: c, key: 'servicio', options: [[null, '— ninguno —'], ...STATE.servicios.map((s) => [s.id, t(s.nombre)])], def: d ? () => d.servicio : undefined, loc }),
            f('servicioTexto', 'Texto cuando no hay servicio'),
            productChecks(`casosKit.${c.id}.productos`, c.productos, 3, loc),
            textField({
              fid: `casosKit.${c.id}.claves`,
              label: 'Palabras clave del asistente (separadas por comas)',
              obj: c,
              key: 'claves',
              def: d ? () => d.claves : undefined,
              format: (v) => (Array.isArray(v) ? v.join(', ') : ''),
              parse: (s) => s.split(',').map((x) => x.trim()).filter(Boolean),
              loc,
            })
          );
        },
        onAdd: () => {
          const id = nextId('caso', STATE.casosKit);
          const n = DEFAULTS.nuevos.caso;
          STATE.casosKit.push({ id, icono: n.icono || 'svg:gota', label: newBil(n.label), titulo: newBil(n.titulo), texto: newBil(n.texto), servicio: null, servicioTexto: newBil(n.servicioTexto), productos: [], claves: [] });
          return id;
        },
        addLabel: 'Agregar caso',
        confirm: { title: 'Eliminar caso', text: '¿Eliminar este caso del selector? No se puede deshacer.' },
        remove: (i) => {
          STATE.casosKit.splice(i, 1);
        },
      },
      rerender
    )
  );
}

/* ============================== Historias ============================== */
function tabHistorias(host, rerender) {
  host.append(
    listEditor(
      {
        name: 'historias',
        items: STATE.historias,
        key: (x) => x.id,
        title: (x) => [x.anio != null ? String(x.anio) + ' · ' : '', R(x.titulo)],
        badge: (x) => (x.anio == null ? 'sin año' : ''),
        body: (x) => {
          const d = defItem('historias', x.id);
          const dd = (key) => (d ? () => d[key] : undefined);
          const loc = { route: '#/historias', sel: `[data-k="historias.${x.id}"]` };
          const f = (key, label, multi, after) => bilField({ fid: `historias.${x.id}.${key}`, label, obj: x, key, def: dd(key), multi, hint: HINT_TOKENS, loc, after });
          const img = (key, label) => imageField({ fid: `historias.${x.id}.${key}`, label, obj: x, key, def: d ? () => d[key] : undefined, maxSide: 1200, loc });
          return h(
            'div',
            null,
            textField({
              fid: `historias.${x.id}.anio`,
              label: 'Año',
              obj: x,
              key: 'anio',
              type: 'number',
              def: d ? () => d.anio : undefined,
              parse: (s) => (s.trim() === '' ? null : Number(s)),
              validate: (v) => (v === null || (Number.isInteger(v) && v >= 0) ? true : 'Debe ser un año (número entero) o estar vacío'),
              hint: 'Vacío = se ve [Pendiente: año].',
              loc,
            }),
            f('lugar', 'Lugar'),
            f('titulo', 'Título'),
            f('relato', 'Relato', true),
            f('cita', 'Cita (opcional)', true, () => {
              if (x.cita && !t2(x.cita, 'es').trim() && !t2(x.cita, 'en').trim()) x.cita = null;
            }),
            img('antes', 'Foto antes'),
            img('despues', 'Foto después'),
            img('accion', 'Foto de la acción'),
            textField({
              fid: `historias.${x.id}.enlace`,
              label: 'Enlace (https://…)',
              obj: x,
              key: 'enlace',
              def: d ? () => d.enlace : undefined,
              placeholder: isObj(x.enlace) ? x.enlace.es : '',
              format: (v) => (typeof v === 'string' ? v : ''),
              parse: (s) => (s.trim() === '' ? null : s.trim()),
              validate: (v) => (v === null || (typeof v === 'string' && /^https:\/\//i.test(v) && safeHref(v)) ? true : 'Solo se aceptan enlaces que empiecen con https://'),
              loc,
            })
          );
        },
        onAdd: () => {
          const id = nextId('historia', STATE.historias);
          const n = DEFAULTS.nuevos.historia;
          STATE.historias.push({ id, anio: null, lugar: newBil(n.lugar), titulo: newBil(n.titulo), relato: newBil(n.relato), cita: null, antes: null, despues: null, accion: null, enlace: null });
          return id;
        },
        addLabel: 'Agregar historia',
        confirm: { title: 'Eliminar historia', text: '¿Eliminar esta historia? No se puede deshacer.' },
        remove: (i) => {
          STATE.historias.splice(i, 1);
        },
      },
      rerender
    )
  );
}

/* ============================== Instagram ============================== */
function tabInstagram(host, rerender) {
  host.append(
    h('p', { class: 'panel__help' }, 'Solo aparecen en el sitio las publicaciones completas (imagen, enlace de Instagram y tipo). Máximo 8.'),
    listEditor(
      {
        name: 'instagram',
        items: STATE.instagram,
        key: (x) => x.id,
        title: (x) => R(x.titulo),
        badge: (x) => (igComplete(x) ? '' : 'incompleto'),
        max: 8,
        body: (x) => {
          const d = defItem('instagram', x.id);
          const loc = { route: '#/historias', sel: '[data-k="instagram"]' };
          const isMarker = () => /^\[(Pendiente|Pending|Demo):/.test(t2(x.titulo, 'es')) || (isBilingual(x.titulo) && x.titulo.es !== x.titulo.en);
          const titleInput = h('input', { class: 'pf__in', 'data-f': `instagram.${x.id}.titulo`, type: 'text', placeholder: isMarker() ? t2(x.titulo, 'es') : '', spellcheck: 'false' });
          titleInput.value = isMarker() ? '' : t2(x.titulo, 'es');
          const { el: titleEl, reset } = fieldShell({ fid: `instagram.${x.id}.titulo`, label: 'Título', loc }, h('div', { class: 'pf__row' }, titleInput));
          const o2 = { def: d ? () => d.titulo : undefined, get: () => x.titulo };
          titleInput.addEventListener('input', () => {
            x.titulo = { es: titleInput.value, en: titleInput.value }; // los títulos de Instagram no se traducen
            setResetState(reset, o2);
            edited();
          });
          reset.addEventListener('click', () => {
            if (!d) return;
            x.titulo = clone(d.titulo);
            titleInput.value = isMarker() ? '' : t2(x.titulo, 'es');
            setResetState(reset, o2);
            edited();
          });
          setResetState(reset, o2);
          return h(
            'div',
            null,
            imageField({ fid: `instagram.${x.id}.img`, label: 'Imagen', obj: x, key: 'img', def: d ? () => d.img : undefined, maxSide: 1200, loc }),
            titleEl,
            textField({
              fid: `instagram.${x.id}.url`,
              label: 'Enlace (https://www.instagram.com/…)',
              obj: x,
              key: 'url',
              def: d ? () => d.url : undefined,
              parse: (s) => (s.trim() === '' ? null : s.trim()),
              validate: (v) => (v === null || safeInstagramUrl(v) ? true : 'El enlace debe empezar con https://www.instagram.com/ (otros enlaces se descartan)'),
              loc,
            }),
            selectField({ fid: `instagram.${x.id}.tipo`, label: 'Tipo', obj: x, key: 'tipo', options: [[null, '— elegir tipo —'], ['REEL', 'REEL'], ['CARRUSEL', 'CARRUSEL']], def: d ? () => d.tipo : undefined, loc }),
            checkField({ fid: `instagram.${x.id}.portadaReal`, label: 'La portada es real (no es foto de relleno)', obj: x, key: 'portadaReal', loc })
          );
        },
        onAdd: () => {
          const id = nextId('ig', STATE.instagram);
          STATE.instagram.push({ id, titulo: newBil(DEFAULTS.nuevos.instagram.titulo), url: null, img: null, tipo: null, portadaReal: false });
          return id;
        },
        addLabel: 'Agregar publicación',
        confirm: { title: 'Eliminar publicación', text: '¿Quitar esta publicación de la galería? No se puede deshacer.' },
        remove: (i) => {
          STATE.instagram.splice(i, 1);
        },
      },
      rerender
    )
  );
}

/* ============================== Contacto ============================== */
function tabContacto(host, rerender) {
  const c = STATE.contacto;
  const dc = DEFAULTS.contacto;
  const waVal = (v) => (/^\d{10,15}$/.test(v) ? true : 'Solo dígitos, de 10 a 15 (con el indicativo del país, ej. 573148508368)');
  host.append(h('h3', { class: 'panel__h' }, 'Gerentes (máximo 4)'));
  host.append(
    listEditor(
      {
        name: 'gerentes',
        items: c.gerentes,
        key: (g) => g.id,
        title: (g) => R(managerName(g)),
        max: 4,
        body: (g) => {
          const d = (dc.gerentes || []).find((x) => x.id === g.id);
          const loc = { route: '#/', sel: `[data-k="contacto.gerentes.${g.id}"]` };
          return h(
            'div',
            null,
            nameField({ fid: `contacto.gerentes.${g.id}.nombre`, label: 'Nombre', obj: g, key: 'nombre', marker: DEFAULTS.nuevos.gerente.nombre, def: d ? () => d.nombre : undefined, loc }),
            bilField({ fid: `contacto.gerentes.${g.id}.cargo`, label: 'Cargo', obj: g, key: 'cargo', def: d ? () => d.cargo : undefined, loc }),
            textField({ fid: `contacto.gerentes.${g.id}.telefono`, label: 'Teléfono visible', obj: g, key: 'telefono', def: d ? () => d.telefono : undefined, loc, hint: 'Vacío = se ve [Pendiente: teléfono].' }),
            textField({ fid: `contacto.gerentes.${g.id}.wa`, label: 'Número de WhatsApp (solo dígitos)', obj: g, key: 'wa', def: d ? () => d.wa : undefined, validate: (v) => (v === '' ? true : waVal(v)), inputmode: 'numeric', loc, hint: 'Vacío = la tarjeta no muestra botones.' })
          );
        },
        onAdd: () => {
          const id = nextId('gerente', c.gerentes);
          const n = DEFAULTS.nuevos.gerente;
          c.gerentes.push({ id, nombre: newBil(n.nombre), cargo: newBil(n.cargo), telefono: '', wa: '' });
          return id;
        },
        addLabel: 'Agregar gerente',
        confirm: { title: 'Eliminar gerente', text: '¿Eliminar a este gerente? No se puede deshacer.' },
        remove: (i) => {
          c.gerentes.splice(i, 1);
        },
      },
      rerender
    )
  );
  host.append(h('h3', { class: 'panel__h' }, 'WhatsApp principal'));
  const loc = { sel: '.wa-float' };
  host.append(
    textField({ fid: 'contacto.whatsappPrincipal', label: 'Número principal (solo dígitos)', obj: c, key: 'whatsappPrincipal', def: () => dc.whatsappPrincipal, validate: waVal, inputmode: 'numeric', loc }),
    textField({ fid: 'contacto.whatsappPrincipalTexto', label: 'Número principal, como se ve', obj: c, key: 'whatsappPrincipalTexto', def: () => dc.whatsappPrincipalTexto, loc }),
    bilField({ fid: 'contacto.mensajeWA', label: 'Mensaje general de WhatsApp', obj: c, key: 'mensajeWA', def: () => dc.mensajeWA, multi: true, hint: 'Se codifica en el enlace; no se envía nada hasta que la persona toque "Enviar" en WhatsApp.', loc })
  );
  host.append(h('h3', { class: 'panel__h' }, 'Correos y Instagram'));
  const emails = STATE.empresa.correos;
  host.append(
    listEditor(
      {
        name: 'correos',
        items: emails,
        key: (m, i) => String(i),
        title: (m) => m,
        body: (m, i) => textField({ fid: `empresa.correos.${i}`, label: 'Correo', obj: emails, key: i, validate: (v) => (EMAIL_RE.test(v) ? true : 'Correo no válido'), type: 'email', loc: { route: '#/', sel: '.contact__mails' } }),
        remove: (i) => {
          emails.splice(i, 1);
        },
      },
      rerender
    )
  );
  const addIn = h('input', { class: 'pf__in', type: 'email', 'data-f': 'correo-nuevo', placeholder: 'nombre@dominio.com', 'aria-label': 'Correo nuevo' });
  const addMsg = h('div', { class: 'pf__err', role: 'alert' });
  host.append(
    h(
      'div',
      { class: 'pf' },
      h('div', { class: 'pf__row' }, addIn, h('button', { class: 'pl__add pl__add--inline', type: 'button', 'data-act': 'add-correo', onClick: () => {
        const v = addIn.value.trim();
        if (!EMAIL_RE.test(v)) {
          addIn.setAttribute('aria-invalid', 'true');
          addMsg.textContent = 'Correo no válido';
          return;
        }
        emails.push(v);
        edited();
        rerender();
      } }, '+ Agregar correo')),
      addMsg
    )
  );
  host.append(
    textField({ fid: 'empresa.instagram', label: 'Usuario de Instagram (sin @)', obj: STATE.empresa, key: 'instagram', def: () => DEFAULTS.empresa.instagram, validate: (v) => (/^[\w.]{1,40}$/.test(v) ? true : 'Letras, números, punto y guion bajo'), loc: { sel: '.ftr' } })
  );
}

/* ============================== Pedidos ============================== */
function tabPedidos(host, rerender) {
  const list = Orders.list();
  host.append(h('p', { class: 'panel__help' }, 'Pedidos de la demo, guardados solo en este navegador. Solo lectura.'));
  if (!list.length) host.append(h('p', { class: 'panel__empty' }, 'Todavía no hay pedidos.'));
  else {
    host.append(
      h(
        'div',
        { class: 'otable__wrap' },
        h(
          'table',
          { class: 'otable' },
          h('thead', null, h('tr', null, ['Pedido', 'Fecha', 'Cliente', 'Productos', 'Total', 'Estado'].map((x) => h('th', null, x)))),
          h(
            'tbody',
            null,
            list.map((o) => {
              const items = Array.isArray(o.items) ? o.items : [];
              return h(
                'tr',
                { 'data-estado': o.estado },
                h('td', null, String(o.id)),
                h('td', null, new Date(o.fecha).toLocaleString('es-CO')),
                h('td', null, [o.nombre, o.envio || o.ciudad, o.telefono, o.email].filter(Boolean).join(' · ')),
                h('td', null, items.map((i) => h('div', null, `${i.cantidad} × ${i.nombre}`))),
                h('td', null, totalText(totalInfo(items), 'es')),
                h('td', null, h('span', { class: 'ostate ostate--' + o.estado }, o.estado))
              );
            })
          )
        )
      )
    );
  }
  host.append(
    h('div', { class: 'panel__actions' }, h('button', { class: 'panel__btn panel__btn--danger', type: 'button', 'data-act': 'clear-orders', onClick: () => ConfirmDialog({ title: 'Borrar pedidos demo', text: '¿Borrar todos los pedidos de la demo? No se puede deshacer.', actionLabel: 'Borrar pedidos', danger: true, onConfirm: () => (Orders.clear(), panelNotice('ok', 'Pedidos borrados.'), rerender()) }) }, 'Borrar pedidos demo'))
  );
}

/* ============================== Configuración ============================== */
function tabConfig(host, rerender) {
  const doExport = () => {
    downloadFile(`biomaop-config-${today()}.json`, JSON.stringify(serializableState(), null, 2));
    panelNotice('ok', 'Configuración exportada (sin carrito ni pedidos).');
  };
  const fileIn = h('input', { class: 'pf__file', type: 'file', accept: '.json,application/json', 'data-f': 'import-file', 'aria-label': 'Importar configuración' });
  fileIn.addEventListener('change', async () => {
    const f = fileIn.files && fileIn.files[0];
    fileIn.value = '';
    if (!f) return;
    let obj;
    try {
      obj = JSON.parse(await f.text());
    } catch (e) {
      return panelNotice('error', 'No se aplicó nada: el archivo no es JSON válido.');
    }
    const v = validateConfig(obj);
    if (!v.ok) return panelNotice('error', ['No se aplicó nada. Qué falló:', ...v.errors.slice(0, 12), v.errors.length > 12 ? `… y ${v.errors.length - 12} más.` : null].filter(Boolean));
    const n = changedSections(v.clean).length;
    ConfirmDialog({
      title: 'Importar configuración',
      text: `Se cambiarán ${n} ${n === 1 ? 'sección' : 'secciones'}.`,
      warnings: v.warnings,
      actionLabel: 'Aplicar',
      onConfirm: () => {
        applyConfig(v.clean);
        Commit.flush();
        panelNotice(v.warnings.length ? 'warn' : 'ok', v.warnings.length ? ['Configuración aplicada con avisos:', ...v.warnings] : 'Configuración aplicada.');
        rerender();
      },
    });
  });
  const idioma = selectField({ fid: 'ajustes.idiomaDefecto', label: 'Idioma por defecto (el de quien abre el sitio por primera vez)', obj: STATE.ajustes, key: 'idiomaDefecto', options: [['es', 'Español'], ['en', 'English']], def: () => DEFAULTS.ajustes.idiomaDefecto });
  // v7 §6.5 (D11): «Animaciones en este navegador». Vive en localStorage (biomaop_animaciones), FUERA de la configuración exportable.
  const motion = { v: getMotionPref() };
  const motionField = selectField({
    fid: 'animaciones',
    label: 'Animaciones en este navegador',
    obj: motion,
    key: 'v',
    options: [['siempre', 'Siempre activas (por defecto)'], ['sistema', 'Según el sistema (respeta el movimiento reducido)']],
    def: () => 'siempre',
    onChange: () => {
      setMotionPref(motion.v);
      rerender();
    },
  });
  const motionNote = systemReduced()
    ? h('p', { class: 'panel__help', 'data-note': 'motion-system' }, motion.v === 'siempre' ? 'Este navegador pide movimiento reducido, pero aquí las animaciones están forzadas.' : 'Este navegador pide movimiento reducido (en Windows: Configuración → Accesibilidad → Efectos visuales → Efectos de animación). Por eso las animaciones están quietas.')
    : null;
  host.append(
    h('h3', { class: 'panel__h' }, 'Exportar e importar'),
    h('p', { class: 'panel__help' }, 'Exporta toda la configuración a un archivo .json (sin carrito ni pedidos) para llevarla a otro navegador o archivo.'),
    h('div', { class: 'panel__actions' }, h('button', { class: 'panel__btn', type: 'button', 'data-act': 'export', onClick: doExport }, 'Exportar'), h('label', { class: 'panel__btn panel__btn--label' }, h('span', null, 'Importar'), fileIn)),
    h('h3', { class: 'panel__h' }, 'Idioma'),
    idioma,
    h('h3', { class: 'panel__h' }, 'Animaciones'),
    motionField,
    motionNote,
    h('p', { class: 'panel__help' }, 'Solo afecta a este navegador (no se exporta). «Siempre activas» ignora la preferencia de movimiento reducido del sistema.'),
    h('h3', { class: 'panel__h' }, 'Restablecer'),
    h('p', { class: 'panel__help' }, 'Vuelve todos los textos, imágenes y datos a los valores por defecto. El carrito y los pedidos no se tocan.'),
    h(
      'div',
      { class: 'panel__actions' },
      h(
        'button',
        {
          class: 'panel__btn panel__btn--danger',
          type: 'button',
          'data-act': 'reset-all',
          onClick: () =>
            ConfirmDialog({
              title: 'Restablecer todo',
              text: 'Se perderán todos los cambios hechos en este navegador. Para confirmar, escribe RESTABLECER.',
              requireWord: 'RESTABLECER',
              actionLabel: 'Restablecer todo',
              danger: true,
              onConfirm: () => {
                resetConfig();
                Cart.prune();
                Commit.flush();
                panelNotice('ok', 'Todo vuelve a los valores por defecto.');
                rerender();
              },
            }),
        },
        'Restablecer todo'
      )
    )
  );
}

/* ---- Calculadoras: los números de los cálculos. Las tarifas de tasa retributiva cambian cada año. ---- */
const CALC_SYS = [['septic', 'pozo séptico'], ['grease', 'trampa de grasa'], ['other', 'otro sistema']];
const CALC_EVT = [['extraction', 'extracción'], ['unclog', 'destape'], ['repair', 'reparación'], ['visit', 'visita']];
const CALC_SEC = [['food', 'alimentos y bebidas'], ['agro', 'agroindustria'], ['textile', 'textil'], ['hotel', 'hoteles y servicios'], ['other', 'otro']];
const CALC_OPX = [['chemicals', 'químicos'], ['energy', 'energía'], ['labor', 'mano de obra'], ['sludge', 'lodos'], ['thirdParty', 'operación tercerizada'], ['corrective', 'mantenimiento correctivo']];
const CALC_RATIO = { max: 1 };
const CALC_NUMS = [
  ['General', [['years', 'Años de la proyección', { max: 30, int: true, min: 1 }]]],
  ['Hogar: costo de referencia por evento (COP), el que se usa si la persona deja el campo vacío', CALC_EVT.map(([k, l]) => [`hogar.costCop.${k}`, l])],
  ['Hogar: eventos por año sin programa', CALC_SYS.flatMap(([s, sl]) => CALC_EVT.map(([k, l]) => [`hogar.eventsPerYear.${s}.${k}`, `${sl}: ${l}`]))],
  ['Hogar: factores', [['hogar.refPeople', 'Personas hasta las que no hay recargo', { min: 1, int: true }], ['hogar.peopleExtraPerPerson', 'Aumento de eventos por persona adicional (0,25 = 25 %)'], ['hogar.problemFactorFixed', 'Factor de problemas (fijo, desde 1)', { min: 1 }], ['hogar.ageFactorPerYear', 'Aumento por año sin mantenimiento'], ['hogar.ageFactorMax', 'Tope del aumento (desde 1)', { min: 1 }]]],
  ['Hogar: programa preventivo (COP por mes, igual para todo sistema)', [['hogar.program.monthlyBaseCop', 'Mensualidad base'], ['hogar.program.includedPeople', 'Personas incluidas en la base', { min: 1, int: true }], ['hogar.program.perExtraPersonMonthlyCop', 'Por persona adicional (por mes)']]],
  ['Hogar: reducción con el programa (0 a 1)', CALC_EVT.map(([k, l]) => [`hogar.reduction.${k}`, l, CALC_RATIO])],
  ['Industria: tasa retributiva', [['industria.tasaRetributiva.minRateBodCopPerKg', 'Tarifa mínima DBO₅ (COP/kg)'], ['industria.tasaRetributiva.minRateTssCopPerKg', 'Tarifa mínima SST (COP/kg)'], ['industria.tasaRetributiva.regionalFactor', 'Factor regional'], ['industria.tasaRetributiva.bodShareIfNoEstimate', 'Parte de DBO₅ si no hay caudal (0 a 1)', CALC_RATIO]]],
  ['Industria: concentración típica por sector (mg/L)', CALC_SEC.flatMap(([s, sl]) => [[`industria.sectors.${s}.bodMgL`, `${sl}: DBO₅`], [`industria.sectors.${s}.tssMgL`, `${sl}: SST`]])],
  ['Industria: costo por m³ (COP)', CALC_OPX.map(([k, l]) => [`industria.opexCopPerM3.${k}`, l])],
  ['Industria: multas', [['industria.finePerEventCop', 'Costo por evento (COP)']]],
  ['Industria: reducción con BIOOMA (0 a 1)', [['industria.reduction.bod', 'carga DBO₅', CALC_RATIO], ['industria.reduction.tss', 'carga SST', CALC_RATIO], ...CALC_OPX.map(([k, l]) => [`industria.reduction.${k}`, l, CALC_RATIO]), ['industria.reduction.fines', 'multas', CALC_RATIO]]],
  ['Industria: programa BIOOMA (COP)', [['industria.program.baseAnnualCop', 'Base por año'], ['industria.program.perM3Cop', 'Por m³ tratado']]],
];
function tabCalculadoras(host) {
  const at = (root, path) => path.split('.').reduce((a, k) => a[k], root);
  host.append(h('p', { class: 'pf__hint' }, 'Los valores que vienen por defecto son de ejemplo, salvo las tarifas de tasa retributiva (CORNARE 2024): verifícalos antes de publicar.'));
  for (const [title, fields] of CALC_NUMS) {
    host.append(h('h3', { class: 'panel__h' }, title));
    for (const [path, label, rule] of fields) {
      const r = rule || {};
      const parts = path.split('.');
      const key = parts.pop();
      const parent = parts.length ? parts.join('.') : null;
      host.append(
        textField({
          fid: `calculadoras.${path}`,
          label,
          obj: parent ? at(STATE.calculadoras, parent) : STATE.calculadoras,
          key,
          type: 'number',
          def: () => at(DEFAULTS.calculadoras, path),
          parse: (s) => (s.trim() === '' ? NaN : Number(s)),
          validate: (v) => (Number.isFinite(v) && v >= (r.min || 0) && (r.max == null || v <= r.max) && (!r.int || Number.isInteger(v)) ? true : r.max != null ? `Debe estar entre ${r.min || 0} y ${r.max}` : `Debe ser un número ≥ ${r.min || 0}`),
          loc: { route: path.startsWith('industria') ? CALC_I : CALC_H, sel: '.bc-root' },
        })
      );
    }
  }
}


/* ===== 74-panel-shell.js ===== */
/* 74-panel-shell.js — la carcasa del AdminPanel (§6.1): panel lateral izquierdo de 440 px sobre el sitio en vivo.
   Abre y cierra al instante (§8.3: no se anima). En móvil ocupa la pantalla completa y tiene "Ver página". */

const Panel = (() => {
  let root = null;
  let bodyEl = null;
  let tabsEl = null;
  let statusEl = null;
  let meterEl = null;
  let peekBtn = null;
  let isOpen = false;
  let active = 'textos';
  const RENDER = { calculadoras: tabCalculadoras, textos: tabTextos, inicio: tabInicio, imagenes: tabImagenes, productos: tabProductos, servicios: tabServicios, selector: tabSelector, historias: tabHistorias, instagram: tabInstagram, contacto: tabContacto, pedidos: tabPedidos, config: tabConfig };

  function renderTab() {
    const st = bodyEl ? bodyEl.scrollTop : 0;
    fill(bodyEl);
    bodyEl.setAttribute('aria-labelledby', 'ptab-' + active);
    RENDER[active](bodyEl, renderTab);
    bodyEl.scrollTop = st;
  }
  function selectTab(id) {
    active = id;
    lastLoc = '';
    $$('.panel__tab', tabsEl).forEach((b) => {
      const on = b.dataset.tab === id;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    bodyEl.scrollTop = 0;
    renderTab();
  }
  function updateStatus() {
    if (!statusEl) return;
    const s = saveStatus;
    statusEl.textContent = s === 'saved' ? 'Guardado ✓' : 'Sin guardar';
    statusEl.dataset.status = s;
    const mb = (Store.usedChars() / 1e6).toFixed(1).replace('.', ',');
    meterEl.textContent = `${mb} MB de ~5 MB`;
    if (s === 'quota') panelNotice('error', 'No cabe en el navegador. Usa una imagen más pequeña o exporta la configuración');
    else if (s === 'blocked' || Store.blocked) panelNotice('error', 'Este navegador no permite guardar cambios');
  }
  function build() {
    noticeEl = h('div', { class: 'panel__notice' });
    statusEl = h('span', { class: 'panel__status', role: 'status' }, 'Guardado ✓');
    meterEl = h('span', { class: 'panel__meter' });
    tabsEl = h(
      'div',
      { class: 'panel__tabs', role: 'tablist', 'aria-label': 'Secciones del panel' },
      PANEL_TABS.map(([id, label]) =>
        h(
          'button',
          {
            class: 'panel__tab',
            type: 'button',
            role: 'tab',
            id: 'ptab-' + id,
            'data-tab': id,
            'aria-selected': 'false',
            tabindex: '-1',
            onClick: () => selectTab(id),
            onKeydown: (e) => {
              const i = PANEL_TABS.findIndex((x) => x[0] === id);
              const nx = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
              if (nx) {
                e.preventDefault();
                const to = PANEL_TABS[(i + nx + PANEL_TABS.length) % PANEL_TABS.length][0];
                selectTab(to);
                $('#ptab-' + to).focus();
              }
            },
          },
          label
        )
      )
    );
    bodyEl = h('div', { class: 'panel__body', role: 'tabpanel', tabindex: '0' });
    root = h(
      'aside',
      { class: 'panel', hidden: '', 'aria-label': 'Panel de administración (demo)' },
      h(
        'div',
        { class: 'panel__head' },
        h('div', { class: 'panel__warn' }, 'Panel demo · sin autenticación · los cambios solo viven en este navegador'),
        h('div', { class: 'panel__bar' }, statusEl, meterEl, h('button', { class: 'panel__view', type: 'button', 'data-act': 'view-page', onClick: peek }, 'Ver página'), h('button', { class: 'panel__x', type: 'button', 'aria-label': 'Cerrar el panel', 'data-act': 'close-panel', onClick: close }, '✕')),
        noticeEl
      ),
      tabsEl,
      bodyEl
    );
    peekBtn = h('button', { class: 'panel__peek', type: 'button', hidden: '', 'data-act': 'show-panel', onClick: unpeek }, 'Panel');
    $('#overlays').append(root, peekBtn);
    Bus.on('savestatus', updateStatus);
    Bus.on('cartpruned', (n) => panelNotice('ok', `Se quitaron ${n} línea(s) del carrito porque el producto ya no existe o no se vende en línea.`));
    panelAfterEdit = () => updateStatus();
  }
  /** Móvil: "Ver página" oculta el panel sin cerrarlo. */
  function peek() {
    root.classList.add('is-peek');
    peekBtn.hidden = false;
    document.body.classList.remove('panel-open');
  }
  function unpeek() {
    root.classList.remove('is-peek');
    peekBtn.hidden = true;
    document.body.classList.add('panel-open');
  }
  function open() {
    if (!root) build();
    if (isOpen) return;
    isOpen = true;
    root.hidden = false;
    root.classList.remove('is-peek');
    peekBtn.hidden = true;
    document.body.classList.add('has-panel', 'panel-open');
    selectTab(active);
    updateStatus();
    const t0 = $('.panel__tab[aria-selected="true"]', tabsEl);
    t0 && t0.focus({ preventScroll: true });
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    Commit.timer && Commit.flush(); // lo que esté pendiente se guarda antes de cerrar
    root.hidden = true;
    peekBtn.hidden = true;
    document.body.classList.remove('has-panel', 'panel-open');
    lastLoc = '';
  }
  return { open, close, isOpen: () => isOpen, rerender: () => isOpen && renderTab() };
})();


/* ===== 99-main.js ===== */
/* 99-main.js — arranque. Va al final: todos los módulos anteriores ya están definidos. */

function injectFonts() {
  // La única petición externa del sitio (§1.1). Sin internet, el sitio usa system-ui y Georgia y todo funciona.
  const mk = (rel, href, extra) => {
    const l = document.createElement('link');
    l.rel = rel;
    l.href = href;
    if (extra) Object.assign(l, extra);
    document.head.appendChild(l);
  };
  mk('preconnect', 'https://fonts.googleapis.com');
  mk('preconnect', 'https://fonts.gstatic.com', { crossOrigin: 'anonymous' });
  mk('stylesheet', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&display=swap');
}

function boot() {
  applyMotionPref(); // v7 §6.5: antes del primer pintado, para que isReduced() ya conozca el interruptor del panel
  loadState();
  initLang();
  Cart.load();
  renderChrome();
  renderRoute({ repaint: false });

  // Editar en el panel → guardar (300 ms) → repintar la vista actual sin mover el scroll (§1.4)
  Bus.on('repaint', repaintAll);
  Bus.on('lang', repaintAll);
  Bus.on('motion', repaintAll); // v7 §6.5: cambiar "Animaciones en este navegador" repinta el sitio
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', repaintAll);
  // El carrito vive entre pestañas: si otra pestaña lo cambia, esta se entera
  window.addEventListener('storage', (e) => {
    if (e.key === KEYS.cart) {
      Cart.load();
      Bus.emit('cart');
    }
  });
  if (new URLSearchParams(location.search).get('admin') === '1') Panel.open();
  setTimeout(injectFonts, 0);
}
boot();

})();
