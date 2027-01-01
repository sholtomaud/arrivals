const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/home-page-BP22VR0_.js","assets/location-help-DKJXCo-U.js","assets/station-picker-DJjvH4LX.js","assets/settings-page-DhwPR15U.js"])))=>i.map(i=>d[i]);
var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=(e,t,n)=>{let r=t.lastIndexOf(`?`),i=e[r===-1||r<t.lastIndexOf(`/`)?t:t.slice(0,r)];return i?typeof i==`function`?i():Promise.resolve(i):new Promise((e,r)=>{(typeof queueMicrotask==`function`?queueMicrotask:setTimeout)(r.bind(null,Error(`Unknown variable dynamic import: `+t+(t.split(`/`).length===n?``:`. Note that variables only represent file names one level deep.`))))})},r=`modulepreload`,i=function(e){return`/arrivals/`+e},a={},o={},s=function(e){return e.pathname.endsWith(`.css`)},c=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},l=function(e,t,n){let l=Promise.resolve();if(t&&t.length>0){let e,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var l;t=i(t,n);let u=(l=t,import.meta.resolve?new URL(import.meta.resolve(l)):new URL(l,import.meta.url)),f=s(u);return c(a,u.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=f?e.styles:e.all,n=f?o[u.href]:void 0;if(!n&&t.has(u.href))return;let i=document.createElement(`link`);if(i.rel=f?`stylesheet`:r,f||(i.as=`script`),i.crossOrigin=``,i.href=u.href,d&&i.setAttribute(`nonce`,d),n&&delete o[u.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),f)return new Promise((e,t)=>{let n=r=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),r.type===`error`?(o[u.href]=i,t(Error(`Unable to preload CSS for ${u}`))):e(r)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(t=>{for(let e of t||[])e.status===`rejected`&&u(e.reason);return e().catch(u)})},u=class e extends EventTarget{static instance;routes=[];currentPath=``;notFound;constructor(){super(),window.addEventListener(`popstate`,()=>{this.getAppPath()!==this.currentPath&&this.handleRoute()}),document.addEventListener(`click`,e=>this.handleLinkClick(e))}static getInstance(){return e.instance||=new e,e.instance}get baseUrl(){let e=new URL(document.baseURI).pathname;return e.endsWith(`/`)?e:e+`/`}getAppPath(){let{pathname:e,search:t}=window.location,n=this.baseUrl;return(e.startsWith(n)?e.slice(n.length-1):e)+t}registerRoute(e){let t=e.path.startsWith(`/`)?e.path:`/`+e.path,n=[],r=t.replace(/:([^/]+)/g,(e,t)=>(n.push(t),`([^\\/]+)`));this.routes.push({...e,path:t,regex:RegExp(`^${r}$`),paramNames:n})}start(){return this.handleRoute()}navigate(e){return this.go(e.startsWith(`/`)?e:`/`+e,!0)}handleRoute(){return this.go(this.getAppPath(),!1)}async go(e,t){let[n,r=``]=e.split(`?`),i=Object.fromEntries(new URLSearchParams(r)),a=this.findRoute(n),o={path:n,params:a?.params??{},query:i},s=e=>this.baseUrl+e.slice(1),c=await a?.route.beforeEnter?.(o);if(c===!1){!t&&this.currentPath&&window.history.pushState({},``,s(this.currentPath));return}if(typeof c==`string`)return this.navigate(c);let{pathname:l,search:u}=window.location;t&&l+u!==s(e)&&window.history.pushState({},``,s(e)),this.currentPath=e,a?await this.loadComponent(a.route.component,a.params,i):await this.show404(),this.dispatchEvent(new CustomEvent(`navigate`,{detail:o}))}findRoute(e){for(let t of this.routes){let n=e.match(t.regex);if(n){let e={};return t.paramNames.forEach((t,r)=>{e[t]=decodeURIComponent(n[r+1])}),{route:t,params:e}}}return null}async loadComponent(e,t={},n={}){try{await this.render(e,t,n)}catch(t){console.error(`Failed to load component: ${e}`,t),await this.show404()}}async show404(){try{if(this.notFound)return await this.render(this.notFound)}catch(e){console.error(`Failed to load component: ${this.notFound}`,e)}let e=document.querySelector(`#router-outlet`);e&&(e.innerHTML=`<h1>404 - Page Not Found</h1>`)}async render(e,t={},r={}){let i=document.querySelector(`#router-outlet`);if(!i)return;customElements.get(e)||await n(Object.assign({"../../components/help-page/help-page.ts":()=>l(()=>import(`./help-page-CPxK1-l2.js`),[]),"../../components/home-page/home-page.ts":()=>l(()=>import(`./home-page-BP22VR0_.js`),__vite__mapDeps([0,1,2])),"../../components/nav-page/nav-page.ts":()=>l(()=>Promise.resolve().then(()=>ii),void 0),"../../components/not-found-page/not-found-page.ts":()=>l(()=>import(`./not-found-page-Dt8GnDwc.js`),[]),"../../components/safety-page/safety-page.ts":()=>l(()=>import(`./safety-page-DvNSNZSt.js`),[]),"../../components/settings-page/settings-page.ts":()=>l(()=>import(`./settings-page-DhwPR15U.js`),__vite__mapDeps([3,1])),"../../components/station-picker/station-picker.ts":()=>l(()=>import(`./station-picker-DJjvH4LX.js`),[])}),`../../components/${e}/${e}.ts`,5);let a=document.createElement(e);Object.assign(a,t),a.params=t,a.query=r,i.replaceChildren(a)}handleLinkClick(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.target.closest(`a[href]`);if(!t||t.hasAttribute(`target`)||t.hasAttribute(`download`))return;let n=t.getAttribute(`href`);n.startsWith(`#`)?(e.preventDefault(),window.location.hash=n):n.startsWith(`/`)&&!n.startsWith(`//`)&&(e.preventDefault(),this.navigate(n))}},d=class extends HTMLElement{template;constructor(e,t){super();let n=this.tagName.toLowerCase(),r=t.replace(/:host/g,n);this.template=document.createElement(`template`),this.template.innerHTML=`<style>${r}</style>${e}`}#e=!1;connectedCallback(){this.#e||(this.#e=!0,this.replaceChildren(this.template.content.cloneNode(!0)),this.init()),this.connected()}init(){}connected(){}delegate(e,t,n){this.addEventListener(e,e=>{if(!(e.target instanceof Element))return;let r=e.target.closest(t);r&&this.contains(r)&&n.call(this,e,r)})}},f=class extends EventTarget{state;constructor(e){super(),this.state={...e}}getState(){return{...this.state}}setState(e){this.state={...this.state,...e},this.dispatchEvent(new CustomEvent(`change`,{detail:this.getState()}))}},p=()=>matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,m=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,h=null,g=new f({mode:p()?`installed`:m()?`ios`:`none`});async function _(){if(!h)return!1;await h.prompt();let{outcome:e}=await h.userChoice;return h=null,g.setState({mode:e===`accepted`?`installed`:`none`}),e===`accepted`}function v(e){return{TRAIN:`train`,COACH:`coach`,BUS:`bus`,TRAM:`tram`,LIGHT_RAIL:`light rail`,METRO:`metro`,FERRY:`ferry`,CABLE_CAR:`cable car`,FUNICULAR:`funicular`,MONORAIL:`monorail`,WALK:`walk`}[e.toUpperCase()]??`service`}var y=`Australia/Melbourne`;function ee(){return y}var b=1440;function te(e){let t=Object.fromEntries(new Intl.DateTimeFormat(`en-AU`,{timeZone:y,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,weekday:`short`,hourCycle:`h23`}).formatToParts(e).map(e=>[e.type,e.value]));return{date:`${t.year}-${t.month}-${t.day}`,weekday:[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`].indexOf(t.weekday),minutes:Number(t.hour)*60+Number(t.minute)}}var x=e=>e.toLowerCase().replace(/\s+station$/,``).replace(/[^a-z]/g,``);function ne(e){let t=(Math.round(e)%b+b)%b;return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function S(e,t,n){return e.flatMap(e=>e.services.filter(n=>n.cal?e.calendars?.[n.cal]?.includes(t.date)??!1:function(e,t,n){return e.dates.length?e.dates.includes(t):e.weekdays.includes(n)}(n.days??e.days,t.date,t.weekday)).map(t=>({table:e,service:t,entry:n})))}var re=400,ie=80,ae=2;function oe(e,t){let n=Math.PI/180,r=(t[1]-e[1])*n*Math.cos((e[0]+t[0])/2*n),i=(t[0]-e[0])*n;return Math.hypot(r,i)*6371e3}var C=new Map;function se(e){let t=[...e].map(([e,[t,n]])=>`${e}@${t},${n}`).sort().join(`|`),n=C.get(t);if(n)return n;let r=new Map,i=[...e].sort((e,t)=>e[1][0]-t[1][0]);for(let e=0;e<i.length;e++){let[t,n]=i[e];for(let a=e+1;a<i.length;a++){let[e,o]=i[a];if(o[0]-n[0]>.005)break;let s=oe(n,o);if(s>re)continue;let c=Math.ceil(s/ie)+ae;(r.get(t)??r.set(t,[]).get(t)).push({to:e,minutes:c}),(r.get(e)??r.set(e,[]).get(e)).push({to:t,minutes:c})}}return C.size>=4&&C.delete(C.keys().next().value),C.set(t,r),r}function w(e,t=0){let n=[],r=[],i=[],a=new Map,o=new Map,s=new Map,c=[],l=e=>{let t=s.get(e);return t===void 0&&(t=c.push(e)-1,s.set(e,t)),t},u=new Map,d=e=>{let t=u.get(e);return t||(t=e.stations.map(x),u.set(e,t)),t};for(let{table:s,service:c,entry:u}of e){let e=d(s);s.coords?.forEach((t,n)=>{let r=e[n];t&&!o.has(r)&&o.set(r,[t[0],t[1]])});let f=i.push({mode:c.mode,note:c.note,entry:u})-1;r.push([]);let p=c.stops;for(let i=0;i+1<p.length;i++){let o=p[i],c=p[i+1],u=o[2]??o[1],d=c[1]??c[2];if(u==null||d==null||u<t)continue;let m=s.stations[o[0]],h=s.stations[c[0]],g=e[o[0]],_=e[c[0]];a.has(g)||a.set(g,m),a.has(_)||a.set(_,h);let v={from:g,to:_,f:l(g),t:l(_),dep:u,arr:d,trip:f,board:o[3]!==`d`,alight:c[3]!==`u`,book:o[3]===`b`,...o[4]?{platform:o[4]}:{},table:s,ai:o[0],bi:c[0]};n.push(v),r[f].push(v)}}n.sort((e,t)=>e.dep-t.dep||e.arr-t.arr);let f=c.map(()=>[]);for(let[e,t]of se(o)){let n=s.get(e);if(n!==void 0)for(let e of t){let t=s.get(e.to);t!==void 0&&f[n].push({to:t,minutes:e.minutes})}}return{connections:n,byTrip:r,trips:i,names:a,keys:c,ids:s,walks:f}}function ce(e,t,n,r){let i=e.ids.get(t),a=e.ids.get(n);if(i===void 0||a===void 0)return null;let o=e.keys.length,s=new Float64Array(o).fill(1/0);s[i]=r;let c=new Map,l=new Map,u=new Map,d=e.connections,f=0;for(let e=d.length;f<e;){let t=f+e>>1;d[t].dep<r?f=t+1:e=t}for(let t=f;t<d.length;t++){let n=d[t];if(s[a]<=n.dep)break;let r=u.get(n.trip);if(!r){if(!n.board||s[n.f]>n.dep)continue;r=n,u.set(n.trip,n)}if(n.alight&&n.arr<s[n.t]&&n.t!==i){s[n.t]=n.arr,l.delete(n.t),c.set(n.t,{trip:n.trip,board:r,alight:n});let t=e.walks[n.t];for(let e of t){let t=n.arr+e.minutes;e.to!==i&&e.to!==a&&t<s[e.to]&&(s[e.to]=t,c.delete(e.to),l.set(e.to,{from:n.t,minutes:e.minutes}))}}}if(!c.has(a))return null;let p=[];for(let t=a,n=0;t!==i&&n<20;n++){let n=c.get(t);if(!n)return null;p.unshift(n),t=n.board.f;let r=l.get(t);r&&(n.walkBefore={from:e.keys[r.from],minutes:r.minutes},t=r.from)}return p}function le(e,t,n){let r=e.coords?.[t];return r?{name:e.stations[t],t:n,lat:r[0],lon:r[1]}:{name:e.stations[t],t:n}}function ue(e,t,n){let r=x(t),i=x(n);if(r===i)return[];let a=[...new Set(e.connections.filter(e=>e.from===r&&e.board).map(e=>e.dep))],o=[];for(let t of a){let n=ce(e,r,i,t);if(!n)continue;let a=e.trips[n[0].trip],s=n.slice(1).map((t,r)=>({station:e.names.get(t.board.from)??t.board.from,arr:n[r].alight.arr,dep:t.board.dep,mode:e.trips[t.trip].mode,source:e.trips[t.trip].entry?.title,...e.trips[t.trip].entry?.pack?{pack:e.trips[t.trip].entry.pack}:{},...t.walkBefore?{walkFrom:e.names.get(t.walkBefore.from)??t.walkBefore.from,walk:t.walkBefore.minutes}:{}})),c=[];for(let t of n){let n=e.byTrip[t.trip],r=n.indexOf(t.board),i=n.indexOf(t.alight),a=le(t.board.table,t.board.ai,t.board.dep);c.length&&c[c.length-1].name===a.name||c.push(a);for(let e of n.slice(r,i+1))c.push(le(e.table,e.bi,e.arr))}o.push({dep:n[0].board.dep,arr:n[n.length-1].alight.arr,mode:a.mode,note:a.note,path:c,...n[0].board.platform?{platform:n[0].board.platform}:{},...n.some(e=>e.board.book)?{booking:!0}:{},source:a.entry?.title??``,...a.entry?.pack?{pack:a.entry.pack}:{},temporary:n.some(t=>e.trips[t.trip].entry?.temporary??!1),...s.length?{change:s[0],changes:s}:{}})}let s=new Map;for(let e of o){let t=`${e.dep}-${e.arr}`,n=s.get(t);(!n||(e.changes?.length??0)<(n.changes?.length??0))&&s.set(t,e)}let c=e=>e.changes?.length??0,l=[...s.values()],u=l.filter(e=>!l.some(t=>c(t)<c(e)&&t.arr<=e.arr&&e.dep-t.dep<=de));return u.filter(e=>!u.some(t=>t!==e&&t.dep>=e.dep&&t.arr<=e.arr&&(t.dep>e.dep||t.arr<e.arr))).sort((e,t)=>e.dep-t.dep||e.arr-t.arr)}var de=10,et=new WeakMap,tt=new WeakMap;function nt(e,t,n){let r=tt.get(e)??new Map;tt.set(e,r);let i=r.get(t);return i||(i=n(),r.size>=4&&r.delete(r.keys().next().value),r.set(t,i)),i}function T(e,t,n,r,i=0){let a=`${r.date}|${r.weekday}|${i}|${x(t)}|${x(n)}`,o=et.get(e)??new Map;et.set(e,o);let s=o.get(a);if(s)return s;let c=e.filter(e=>function(e,t){return!(e.validFrom&&t<e.validFrom||e.validTo&&t>e.validTo)}(e.entry,r.date)),l=e.some(e=>e.entry.source===`gtfs`)?c.filter(e=>e.entry.source===`gtfs`||e.entry.temporary&&!e.entry.superseded):c,u=e=>e.flatMap(e=>S(e.tables,r,e.entry)),d=l.filter(e=>e.entry.temporary&&function(e,t,n,r){let i=new Set(S(e.tables,r).flatMap(({table:e})=>e.stations.map(x)));return i.has(x(t))&&i.has(x(n))}(e,t,n,r)),f=`${r.date}|${r.weekday}|${i}`,p=d.length?ue(nt(e,`${f}|${d.map(e=>e.entry.id)}`,()=>w(u(d),i)),t,n):[];return p.length||(p=ue(nt(e,f,()=>w(u(l.filter(e=>!e.entry.temporary)),i)),t,n)),o.set(a,p),p}function rt(e,t,n,r){return[...T(e,t,n,{date:function(e,t){let n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+t),n.toISOString().slice(0,10)}(r.date,-1),weekday:(r.weekday+6)%7,minutes:r.minutes+b},1260).map(e=>({...e,dep:e.dep-b,arr:e.arr-b})),...T(e,t,n,r)]}function it(e,t,n=5){return e.filter(e=>e.dep-(e.walkStart?.minutes??0)>=t).slice(0,n)}function at(e,t,n=180){let r=e.filter(e=>e.dep<=t&&t-e.dep<=n).at(-1);if(r){let e=t-r.dep;return{journey:r,delay:e,eta:r.arr+e,boardedAt:t}}let i=e.find(e=>e.dep>t);return i?{journey:i,delay:0,eta:i.arr,boardedAt:t}:null}var E={Train:`V/Line train stations`,Metro:`Metro train stations`,Coach:`V/Line coach stops`},ot={Tram:`Tram stops`,"Light Rail":`Light rail stops`,Ferry:`Ferry wharves`,Bus:`Bus stops`},D=[`Train`,`Metro`,`Tram`,`Light Rail`,`Ferry`,`Bus`,`Coach`];function st(e,t=E){let n=e.filter(e=>e.source===`gtfs`),r=e=>[...e].sort((e,t)=>e.localeCompare(t));if(!n.length)return r(new Set(ut(e))).map(e=>({name:e,group:`Stations`}));let i=new Map(D.map(e=>[e,new Map]));for(let e of n){let t=D.find(t=>e.sections?.includes(t))??`Train`,n=i.get(t);for(let t of e.stations??[])n.has(x(t))||n.set(x(t),t)}let a=new Set,o=[];for(let e of D){let n=i.get(e),s=t[e]??E[e]??ot[e]??`${e} stops`,c=[...n].filter(([e])=>!a.has(e));for(let[e]of c)a.add(e);o.push(...r(c.map(([,e])=>e)).map(e=>({name:e,group:s})))}return o}function ct(e,t){let n=t.trim().toLowerCase();if(!n)return e;let r=e=>{let t=e.toLowerCase();return t.startsWith(n)?0:t.split(/[\s,/-]+/).some(e=>e.startsWith(n))?1:t.includes(n)?2:3};return e.map(e=>({o:e,r:r(e.name)})).filter(e=>e.r<3).sort((e,t)=>e.r-t.r||e.o.name.localeCompare(t.o.name)).map(e=>e.o)}function O(e){return e.changes??(e.change?[e.change]:[])}function lt(e){let t=O(e);if(!t.length)return``;if(t.length===1)return t[0].walkFrom?`walking ${t[0].walk} min from ${t[0].walkFrom} to ${t[0].station} for the ${v(t[0].mode)}`:`changing at ${t[0].station} to the ${v(t[0].mode)}`;let n=t.map(e=>e.station);return`changing at ${n.slice(0,-1).join(`, `)} and ${n.at(-1)}`}function ut(e){let t=e.filter(e=>e.source===`gtfs`);t.length&&(e=t);let n=new Map;for(let t of e)for(let e of t.stations??[])n.has(x(e))||n.set(x(e),e);return[...n.values()].sort((e,t)=>e.localeCompare(t))}var k={regions:[{id:`vic`,country:`AU`,countryName:`Australia`,abbr:`Vic`,name:`Victoria`,short:`Victoria`,network:`V/Line`,timezone:`Australia/Melbourne`,area:[-39.2,140.9,-33.9,150.1],data:`data/`,labels:{Train:`V/Line train stations`,Metro:`Metro train stations`,Coach:`V/Line coach stops`,Tram:`Tram stops`},credit:`Victoria's GTFS Schedule (Department of Transport and Planning, CC BY 4.0), with V/Line's PDF timetables as a fallback`,trip:{from:`Southern Cross`,to:`Wendouree`},packs:{metro:{title:`Metro trains (Melbourne)`,noun:`Metro`,plural:`Metro trains`},tram:{title:`Trams (Melbourne)`,noun:`tram`,plural:`trams`}}},{id:`seq`,country:`AU`,countryName:`Australia`,abbr:`SE Qld`,name:`South East Queensland`,short:`SE Queensland`,network:`Queensland Rail`,timezone:`Australia/Brisbane`,area:[-28.4,151.8,-26,153.7],data:`data/regions/seq/`,gtfs:`https://gtfsrt.api.translink.com.au/GTFS/SEQ_GTFS.zip`,routeTypes:[2],labels:{Train:`Train stations`,Ferry:`Ferry wharves`},credit:`Translink's South East Queensland GTFS feed (Queensland Government open data)`,packs:{ferry:{title:`Ferries (Brisbane)`,noun:`ferry`,plural:`ferries`,routeTypes:[4]}}},{id:`perth`,country:`AU`,countryName:`Australia`,abbr:`Perth`,name:`Perth`,short:`Perth`,network:`Perth trains`,timezone:`Australia/Perth`,area:[-32.9,115.5,-31.3,116.4],data:`data/regions/perth/`,gtfs:`https://www.transperth.wa.gov.au/TimetablePDFs/GoogleTransit/Production/google_transit.zip`,routeTypes:[2],labels:{Train:`Train stations`},credit:`Public Transport Authority of WA timetable data. This data is available free of charge from www.transperth.wa.gov.au`},{id:`akl`,country:`NZ`,countryName:`New Zealand`,abbr:`Auckland`,name:`Auckland`,short:`Auckland`,network:`Auckland trains`,timezone:`Pacific/Auckland`,area:[-37.3,174.4,-36.6,175.2],data:`data/regions/akl/`,gtfs:`https://gtfs.at.govt.nz/gtfs.zip`,routeTypes:[2],labels:{Train:`Train stations`},credit:`Auckland Transport timetable data, licensed under CC BY 4.0 (creativecommons.org/licenses/by/4.0).`}]}.regions;function dt(e,t,n){return e.find(({area:[e,r,i,a]})=>t>=e&&t<=i&&n>=r&&n<=a)}function A(e,t,n,r){let i={...e.trips,[t]:{from:e.from,home:e.home}},a=r.find(e=>e.id===n),o=i[n]??(a?.trip?{from:a.trip.from,home:a.trip.to}:{from:``,home:``});return{...e,region:n,trips:i,from:o.from,home:o.home}}function en(){let e=new URL(`https://github.com/sholtomaud/arrivals/issues/new`);return e.searchParams.set(`title`,`Add a region: `),e.searchParams.set(`body`,`Which network (city or state, and the operator)?

Its GTFS feed (a link to the zip, or its page on mobilitydatabase.org), if you know it:

Does it need an API key?`),e.toString()}function tn(e){return`${e.abbr}, ${e.country}`}function j(e){let t=[];for(let n of e){let e=t.find(e=>e.country===n.country);e||t.push(e={country:n.country,name:n.countryName,regions:[]}),e.regions.push(n)}return t}function M(e,t){return j(e).map(e=>{let n=document.createElement(`optgroup`);return n.label=e.name,n.append(...e.regions.map(e=>new Option(t(e),e.id))),n})}function nn(e,t,n=[]){let r=e.some(e=>e.source===`gtfs`);return e.filter(e=>!(r&&(e.fallback||e.superseded))&&(!e.pack||t.includes(e.pack)||n.includes(e.id)))}function rn(e,t){let n=new Set(e.filter(e=>!e.pack).flatMap(e=>(e.stations??[]).map(x))),r=new Set;for(let i of t){let t=x(i);if(t&&!n.has(t))for(let n of e)n.pack&&(n.stations??[]).some(e=>x(e)===t)&&r.add(n.pack)}return[...r].sort()}function an(e,t){let n=new Set(e.filter(e=>!e.pack).flatMap(e=>(e.stations??[]).map(x))),r=t.map(x).filter(e=>e&&!n.has(e));return e.filter(e=>e.pack&&(e.stations??[]).some(e=>r.includes(x(e)))).map(e=>e.id).sort()}var on=864e5;function sn(e){if(Array.isArray(e))return e;let t=Date.parse(`${e.from}T00:00:00Z`),n=[];for(let r=0;r<e.on.length;r++)e.on[r]===`1`&&n.push(new Date(t+r*on).toISOString().slice(0,10));return n}function cn(e){let{patterns:t,kinds:n,services:r,calendars:i,...a}=e,o={};for(let[e,t]of Object.entries(i))o[e]=sn(t);return{...a,calendars:o,services:r.map(([e,r,i,a])=>{let[o,s]=n[a];return{mode:o,note:s,cal:i,stops:t[e].map(([e,t,n,...i])=>[e,t+r,n+r,...i])}})}}function ln(e){let t=e;return t.format===2?function(e){let t=e;return{id:t.id,title:t.title,tables:t.tables.map(cn)}}(e).tables:t.tables}var N=`vline-arrivals`,P=`vline-arrivals:settings`,F=`vline-arrivals:trip`,I=`vline-arrivals:shared`,L=`vline-arrivals:history`,R={from:`Southern Cross`,home:`Wendouree`},z={id:`vic`,data:`data/`};function un(){return z.id===`vic`?N:`${N}-${z.id}`}function dn(e){return new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>{r.result.createObjectStore(`timetables`,{keyPath:`entry.id`}),r.result.createObjectStore(`meta`)},r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)})}function B(e,t,n,r=un()){return dn(r).then(r=>new Promise((i,a)=>{let o=r.transaction(e,t),s=n(o.objectStore(e));o.oncomplete=()=>{r.close(),i(s?s.result:void 0)},o.onerror=()=>a(o.error)}))}function V(){try{return{...R,...JSON.parse(localStorage.getItem(P)??`{}`)}}catch{return{...R}}}async function H(e){try{localStorage.setItem(P,JSON.stringify(e))}catch{}await B(`meta`,`readwrite`,t=>t.put(e,`settings`),N).catch(()=>{})}async function er(){if(localStorage.getItem(P))return null;let e=await B(`meta`,`readonly`,e=>e.get(`settings`),N).catch(()=>void 0);return e?(localStorage.setItem(P,JSON.stringify(e)),e):null}function tr(){try{return JSON.parse(localStorage.getItem(F)??`null`)}catch{return null}}function nr(e){e?localStorage.setItem(F,JSON.stringify(e)):localStorage.removeItem(F)}function rr(){try{return JSON.parse(localStorage.getItem(I)??`null`)}catch{return null}}function ir(e){try{e?localStorage.setItem(I,JSON.stringify(e)):localStorage.removeItem(I)}catch{}}function ar(){try{return JSON.parse(localStorage.getItem(L)??`[]`)}catch{return[]}}function or(e){try{localStorage.setItem(L,JSON.stringify(e))}catch{}}async function U(){return B(`timetables`,`readonly`,e=>e.getAll()).catch(()=>[])}async function sr(){return B(`meta`,`readonly`,e=>e.get(`syncedAt`)).catch(()=>void 0)}async function W(){return await B(`meta`,`readonly`,e=>e.get(`catalogue`)).catch(()=>void 0)??{entries:[],packs:{}}}async function cr(e={},t=fetch.bind(globalThis)){let n=e.packs??[],r=e.lines??[],i=await U(),a;try{let e=await t(`${z.data}index.json`,{cache:`no-cache`});if(!e.ok)throw Error(String(e.status));a=await e.json()}catch{return{...await W(),timetables:i,downloaded:0,removed:0,offline:!0}}let o={entries:a.timetables,packs:a.packs??{}};await B(`meta`,`readwrite`,e=>e.put(o,`catalogue`)).catch(()=>{});let s=`${a.hash}|${[...n].sort().join(`,`)}|${[...r].sort().join(`,`)}`,c=await B(`meta`,`readonly`,e=>e.get(`indexHash`)).catch(()=>void 0);if(a.hash&&s===c&&i.length)return await B(`meta`,`readwrite`,e=>e.put(new Date().toISOString(),`syncedAt`)).catch(()=>{}),{...o,timetables:i,downloaded:0,removed:0,offline:!1};let l=nn(a.timetables,n,r),u=new Map(i.map(e=>[e.entry.id,e])),d=new Set(l.map(e=>e.id)),f=0,p=0,m=[];await Promise.all(l.map(async e=>{let n=u.get(e.id);if(n&&n.entry.sha256===e.sha256)m.push({entry:e,tables:n.tables});else try{let n=e.compact?`timetables-v2`:`timetables`,r=await t(`${z.data}${n}/${e.id}.json`);m.push({entry:e,tables:ln(await r.json())}),f++}catch{p++,n&&m.push(n)}}));let h=i.filter(e=>!d.has(e.entry.id)).length;return await B(`timetables`,`readwrite`,e=>{for(let t of i)d.has(t.entry.id)||e.delete(t.entry.id);for(let t of m)e.put(t)}),await B(`meta`,`readwrite`,e=>{e.put(new Date().toISOString(),`syncedAt`),!p&&a.hash&&e.put(s,`indexHash`)}).catch(()=>{}),{...o,timetables:m,downloaded:f,removed:h,offline:!1}}var G=k[0];function K(){return G}function q(e){let t=G.id!==e.id;G=e,function(e){y=e}(e.timezone),function(e,t){z={id:e,data:t}}(e.id,e.data),t&&typeof dispatchEvent==`function`&&dispatchEvent(new Event(`regionchange`))}function lr(e){let t=V(),n=G.id,r=k.find(t=>t.id===e)??k[0];return H({...r.id===n?{...t,region:r.id}:A(t,n,r.id,k),regionConfirmed:!0}),q(r),r}function ur(){return V().regionConfirmed===!0}var J=`vline-arrivals:note`;function dr(e){try{sessionStorage.setItem(J,e)}catch{}}function ei(){try{let e=sessionStorage.getItem(J)??``;return sessionStorage.removeItem(J),e}catch{return``}}var Y=(e,t=`icon`)=>`<svg class="${t}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${e}</svg>`,X={train:Y(`<rect x="5" y="2.5" width="14" height="15" rx="3.5" fill="currentColor"/><rect x="7.5" y="5" width="9" height="5" rx="1" fill="var(--icon-cut, #fff)"/><circle cx="8.8" cy="13.6" r="1.3" fill="var(--icon-cut, #fff)"/><circle cx="15.2" cy="13.6" r="1.3" fill="var(--icon-cut, #fff)"/><path d="M8 18.5 5.5 22M16 18.5l2.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`),coach:Y(`<rect x="2" y="4" width="20" height="13" rx="3" fill="currentColor"/><rect x="4.5" y="6.5" width="10" height="4.5" rx="1" fill="var(--icon-cut, #fff)"/><rect x="16" y="6.5" width="3.5" height="7" rx="1" fill="var(--icon-cut, #fff)"/><circle cx="7" cy="18.5" r="2" fill="currentColor"/><circle cx="17" cy="18.5" r="2" fill="currentColor"/>`),tram:Y(`<path d="M9 2.5h6M12 2.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/><rect x="6" y="5.5" width="12" height="12.5" rx="2.5" fill="currentColor"/><rect x="8" y="7.5" width="8" height="4.5" rx="1" fill="var(--icon-cut, #fff)"/><circle cx="9.3" cy="15" r="1.1" fill="var(--icon-cut, #fff)"/><circle cx="14.7" cy="15" r="1.1" fill="var(--icon-cut, #fff)"/><path d="M8.5 18.5 7 21.5M15.5 18.5l1.5 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>`),ferry:Y(`<path d="M8 5h8l1 4H7Z" fill="currentColor"/><path d="M3 11h18l-2.5 6h-13Z" fill="currentColor"/><path d="M2.5 20.5c1.6 0 1.6-1 3.2-1s1.6 1 3.2 1 1.6-1 3.1-1 1.6 1 3.2 1 1.6-1 3.2-1 1.6 1 3.1 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>`),walk:Y(`<circle cx="13" cy="4" r="2" fill="currentColor"/><path d="M11 8.5 8 11v3.5M11 8.5l2.5 1 2 3 3 .5M11 8.5l-.5 6 3 3 1 4M10.5 14.5 8.5 18l-3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`),swap:Y(`<path d="M8 4v15M8 4 4.5 7.5M8 4l3.5 3.5M16 20V5M16 20l-3.5-3.5M16 20l3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`),message:Y(`<path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17H10l-5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5Z" fill="currentColor"/>`),share:Y(`<path d="M12 3v12M12 3 8 7M12 3l4 4M6 11H5v9h14v-9h-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`),settings:Y(`<path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8.5 3.5-.1-1.2 2-1.6-2-3.4-2.4.8a8 8 0 0 0-2-1.2L15.5 3h-4l-.5 2.4a8 8 0 0 0-2 1.2l-2.4-.8-2 3.4 2 1.6a8 8 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-.8a8 8 0 0 0 2 1.2l.5 2.4h4l.5-2.4a8 8 0 0 0 2-1.2l2.4.8 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z" fill="currentColor"/>`),star:Y(`<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="var(--star-fill, none)"/>`),back:Y(`<path d="M15 5 8 12l7 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`)},ti=e=>{switch(e.toUpperCase()){case`COACH`:case`BUS`:return X.coach;case`TRAM`:case`LIGHT_RAIL`:case`CABLE_CAR`:return X.tram;case`FERRY`:return X.ferry;case`WALK`:return X.walk;default:return X.train}},ni=`<header class="nav">
  <div class="nav-inner">
    <a href="/" class="brand">
      <img src="favicon.svg" alt="" width="28" height="28" />
      <span data-brand>Arrivals</span>
    </a>
    <div class="nav-actions">
      <button type="button" data-install class="install" hidden>
        Install app
      </button>
      <select class="region" data-region-select aria-label="Region"></select>
      <button
        type="button"
        class="menu-button"
        data-menu
        aria-label="Menu"
        aria-expanded="false"
        aria-controls="app-menu"
      >
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </div>
  </div>
  <dialog class="drawer" id="app-menu" data-drawer aria-label="Menu">
    <div class="drawer-panel">
      <div class="drawer-head">
        <span class="drawer-title" aria-hidden="true">Menu</span>
        <button
          type="button"
          class="drawer-close"
          data-close
          aria-label="Close"
        >
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6 6 18"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>
      <nav aria-label="App">
        <a href="/settings" class="drawer-link">
          <span data-settings-icon></span>
          <span>Settings</span>
        </a>
        <a href="/help" class="drawer-link">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.8v.4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <circle cx="12" cy="17" r="1.2" fill="currentColor" />
          </svg>
          <span>Help</span>
        </a>
        <a href="/security" class="drawer-link">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 3 5 6v5.5c0 4.3 3 8.1 7 9.5 4-1.4 7-5.2 7-9.5V6Z"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path
              d="m9 12 2.2 2.2L15.5 10"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>App security</span>
        </a>
      </nav>
    </div>
  </dialog>
  <p data-ios-hint class="ios-hint" hidden>
    Install on iPhone: tap <strong>Share</strong>
    <span aria-hidden="true">⎋</span> then <strong>Add to Home Screen</strong>.
    <button type="button" data-dismiss class="dismiss" aria-label="Dismiss">
      ✕
    </button>
  </p>
</header>
`,ri=`:host {
  display: block;
  position: sticky;
  top: 0;
  z-index: 50;
}
:host .nav {
  background: var(--line);
  color: #fff;
  /* The installed app draws under the iOS status bar (black-translucent). */
  padding-top: env(safe-area-inset-top);
}
:host .nav-inner {
  max-width: 36rem;
  margin: 0 auto;
  height: 3.25rem;
  padding: 0 max(1rem, env(safe-area-inset-right)) 0
    max(1rem, env(safe-area-inset-left));
  display: flex;
  align-items: center;
  justify-content: space-between;
}
:host .brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 2.75rem;
  font: 600 1.3rem/1 var(--font-board);
  color: #ffffff;
  text-decoration: none;
}
:host .nav-actions {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
:host .menu-button {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  color: #ffffff;
  background: transparent;
  border: 1.5px solid rgb(255 255 255 / 0.55);
  border-radius: 0.75rem;
  cursor: pointer;
}
:host .menu-button:hover {
  background: rgb(255 255 255 / 0.12);
}
:host .menu-button .icon {
  width: 24px;
  height: 24px;
}
/* The region: a quieter face than the app's name, and one tap to switch. */
:host .region {
  appearance: none;
  height: 2.75rem;
  max-width: 9.5rem;
  padding: 0 2rem 0 0.75rem;
  font: 500 0.95rem/1 var(--font-ui);
  letter-spacing: 0.01em;
  color: #ffffff;
  text-overflow: ellipsis;
  background: transparent
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    no-repeat right 0.65rem center;
  border: 1.5px solid rgb(255 255 255 / 0.35);
  border-radius: 999px;
  cursor: pointer;
}
:host .region:hover {
  background-color: rgb(255 255 255 / 0.12);
}
:host .region option {
  color: var(--ink);
  background: var(--paper);
}
:host .nav :focus-visible {
  outline-color: #ffffff;
}
:host .brand img {
  border-radius: 7px;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.5);
}
:host .install {
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.45rem 0.9rem;
  min-height: 2.25rem;
  border-radius: 999px;
  background: #fff;
  color: var(--line);
  border: 0;
  cursor: pointer;
}
:host .ios-hint {
  max-width: 36rem;
  margin: 0 auto;
  padding: 0.5rem 2.5rem 0.6rem 1rem;
  font-size: 0.85rem;
  position: relative;
  background: rgba(0, 0, 0, 0.15);
}
:host .dismiss {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  width: 2rem;
  height: 2rem;
  background: none;
  border: 0;
  color: #fff;
  cursor: pointer;
}

/* The menu slides in from the right. */
:host .drawer {
  margin: 0 0 0 auto;
  width: min(20rem, 86vw);
  height: 100dvh;
  max-height: none;
  padding: 0;
  border: 0;
  color: var(--ink);
  background: var(--paper);
  box-shadow: -12px 0 32px rgb(0 0 0 / 0.25);
}
:host .drawer[open] {
  animation: drawer-in 180ms ease-out;
}
:host .drawer::backdrop {
  background: rgb(20 8 24 / 0.5);
}
@keyframes drawer-in {
  from {
    transform: translateX(100%);
  }
}
:host .drawer-panel {
  min-height: 100%;
}
:host .drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 3.25rem;
  padding: env(safe-area-inset-top) max(1rem, env(safe-area-inset-right)) 0
    1.25rem;
  color: #ffffff;
  background: var(--line);
}
:host .drawer-title {
  font: 600 1.3rem/1 var(--font-board);
}
:host .drawer-close {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  color: #ffffff;
  background: transparent;
  border: 0;
  border-radius: 0.75rem;
  cursor: pointer;
}
:host .drawer-close .icon,
:host .drawer-link .icon {
  width: 24px;
  height: 24px;
}
:host .drawer nav {
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0;
}
:host .drawer-link {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  min-height: 3.5rem;
  padding: 0 1.25rem;
  color: var(--ink);
  font: 600 1.3rem/1 var(--font-board);
  text-decoration: none;
  border-bottom: 1px solid var(--rule);
}
:host .drawer-link:hover {
  background: var(--sheet);
}
:host .drawer-link .icon {
  color: var(--line);
}
:host .drawer :focus-visible {
  outline: 3px solid var(--line);
  outline-offset: -3px;
}
@media (prefers-color-scheme: dark) {
  :host .drawer-link .icon {
    color: var(--on-line-soft);
  }
  :host .drawer :focus-visible {
    outline-color: var(--on-line-soft);
  }
}
@media (prefers-reduced-motion: reduce) {
  :host .drawer[open] {
    animation: none;
  }
}
`,ii=t({NavComponent:()=>Q}),Z=`vline-arrivals:ios-hint-dismissed`,Q=class extends d{static tagName=`app-nav`;constructor(){super(ni,ri)}init(){this.querySelector(`[data-settings-icon]`).innerHTML=X.settings,this.#e();let e=this.querySelector(`[data-region-select]`);e.replaceChildren(...M(k,tn)),e.value=K().id,e.addEventListener(`change`,()=>{lr(e.value);let t=u.instance;t&&t.navigate(t.currentPath||`/`)}),addEventListener(`regionchange`,()=>{e.value=K().id}),this.delegate(`click`,`[data-install]`,()=>_()),this.delegate(`click`,`[data-dismiss]`,()=>{try{localStorage.setItem(Z,`1`)}catch{}this.#n(g.getState().mode)})}#e(){let e=this.querySelector(`[data-menu]`),t=this.querySelector(`[data-drawer]`),n=()=>t.close();e.addEventListener(`click`,()=>{t.showModal(),e.setAttribute(`aria-expanded`,`true`)}),t.addEventListener(`close`,()=>{e.setAttribute(`aria-expanded`,`false`),e.focus()}),this.querySelector(`[data-close]`).addEventListener(`click`,n),t.addEventListener(`click`,e=>{e.target===t&&n()});for(let e of t.querySelectorAll(`a`))e.addEventListener(`click`,n)}#t=e=>this.#n(e.detail.mode);#n(e){let t=!1;try{t=localStorage.getItem(Z)===`1`}catch{}this.querySelector(`[data-install]`).hidden=e!==`prompt`,this.querySelector(`[data-ios-hint]`).hidden=e!==`ios`||t}connected(){g.addEventListener(`change`,this.#t),this.#n(g.getState().mode)}disconnectedCallback(){g.removeEventListener(`change`,this.#t)}};customElements.get(Q.tagName)||customElements.define(Q.tagName,Q),addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),h=e,g.setState({mode:`prompt`})}),addEventListener(`appinstalled`,()=>{h=null,g.setState({mode:`installed`})}),function(){let e=V(),t=function(e,t,n){return e.find(e=>e.id===t)??function(e,t){return e.find(e=>e.timezone===t)??e[0]}(e,n)}(k,e.region,function(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch{return k[0].timezone}}());return!e.region&&t.id!==k[0].id&&H(A(e,k[0].id,t.id,k)),q(t),t}();var $=u.getInstance();if($.notFound=`not-found-page`,$.registerRoute({path:`/`,component:`home-page`}),$.registerRoute({path:`/settings`,component:`settings-page`}),$.registerRoute({path:`/help`,component:`help-page`}),$.registerRoute({path:`/security`,component:`safety-page`}),$.registerRoute({path:`/safety`,component:`safety-page`}),$.start(),`serviceWorker`in navigator){let e=!navigator.serviceWorker.controller;navigator.serviceWorker.register(`sw.js`),navigator.serviceWorker.ready.then(({active:t})=>{if(e){let e=performance.getEntriesByType(`resource`);t?.postMessage(e.map(e=>e.name))}})}export{ee as A,it as B,k as C,M as D,dt as E,ct as F,u as H,te as I,v as L,ne as M,rt as N,lt as O,T as P,x as R,rn as S,j as T,d as V,H as _,dr as a,cr as b,W as c,rr as d,sr as f,or as g,er as h,lr as i,at as j,O as k,ar as l,tr as m,ti as n,ur as o,U as p,K as r,ei as s,X as t,V as u,ir as v,en as w,an as x,nr as y,st as z};