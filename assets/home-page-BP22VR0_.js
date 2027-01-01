import{B as e,C as t,E as n,H as r,I as i,L as a,M as o,N as s,O as c,P as l,R as u,T as d,V as f,_ as p,a as m,b as h,c as g,d as _,f as v,g as y,h as b,i as x,j as S,k as C,l as w,m as T,n as E,o as ee,p as te,r as D,s as ne,t as O,u as re,v as k,w as ie,y as A,z as ae}from"./index-uJkg8T_3.js";import{_ as j,a as oe,c as se,d as ce,g as le,h as ue,n as de,o as et,s as tt,t as M}from"./location-help-DKJXCo-U.js";import{StationPicker as nt}from"./station-picker-DJjvH4LX.js";var rt=/^-?\d{1,4}$/,it=/^\d{4}-\d{2}-\d{2}$/;function N(e,t){let n=new URL(e);n.search=``,n.hash=``;let r=n.searchParams;return r.set(`trip`,`1`),r.set(`from`,t.from),r.set(`to`,t.to),r.set(`d`,t.date),r.set(`b`,String(t.boardedAt)),r.set(`s`,String(t.dep)),r.set(`e`,String(t.eta)),t.name&&r.set(`n`,t.name),n.toString()}function at(e){if(e.trip!==`1`)return null;let{from:t,to:n,d:r,b:i,s:a,e:o,n:s}=e;if(!t||!n||!it.test(r??``)||![i,a,o].every(e=>rt.test(e??``)))return null;let c={from:t.slice(0,60),to:n.slice(0,60),date:r,boardedAt:Number(i),dep:Number(a),eta:Number(o)},l=(s??``).trim().slice(0,30);return l&&(c.name=l),c}function ot(e,t,n,r){let i=n.journey,a=r?`${r} is`:`I'm`,s=n.delay>0?`, running about ${n.delay} min late`:`, on time`,l=c(i),u=l?` (${l})`:``;return`🚆 ${a} on the ${o(i.dep)} from ${e}${s}${u}. ETA ${t} ${o(n.eta)}, all things being equal.`}function P(e,t,n){return{from:e.from,to:e.home,date:e.date,boardedAt:e.boardedAt,dep:t.journey.dep,eta:t.eta,...n?{name:n}:{}}}var st=2.5;function F(e,t){let n=Math.PI/180,r=(t.lat-e.lat)*n,i=(t.lon-e.lon)*n,a=Math.sin(r/2)**2+Math.cos(e.lat*n)*Math.cos(t.lat*n)*Math.sin(i/2)**2;return 12742*Math.asin(Math.sqrt(a))}var I=e=>e.lat!==void 0&&e.lon!==void 0;function ct(e,t,n){let r=111.32*Math.cos((t.lat+n.lat)/2*(Math.PI/180)),i=110.57,[a,o,s,c,l,u]=[t.lon*r,t.lat*i,n.lon*r,n.lat*i,e.lon*r,e.lat*i],d=s-a,f=c-o,p=d*d+f*f,m=p?Math.max(0,Math.min(1,((l-a)*d+(u-o)*f)/p)):0;return{f:m,km:Math.hypot(l-(a+m*d),u-(o+m*f))}}function lt(e,t){let n=null;for(let r of e.path??[]){if(!I(r))continue;let e=F(t,r);(!n||e<n.km)&&(n={name:r.name,km:e})}return n}function L(e,t,n){let r=e.path??[],i=null;for(let e=0;e+1<r.length;e++){let n=r[e],a=r[e+1];if(!I(n)||!I(a))continue;let{f:o,km:s}=ct(t,n,a);(!i||s<i.km-1e-9)&&(i={km:s,t:n.t+o*(a.t-n.t)})}if(!i||i.km>st)return null;let a=Math.round(n-i.t),o=Math.max(0,a),s=e.arr+o,c=[...r].reverse().find(I);return{delay:o,early:Math.max(0,-a),eta:s,minutesLeft:Math.round(s-n),near:lt(e,t)?.name??``,kmToGo:c?F(t,c):NaN}}function ut(e,t){return[...e,t].slice(-200)}var R=e=>e<720?`morning`:`later`,z=e=>e<5?`weekday`:`weekend`;function dt(e,t){let n=new Map;for(let r of e){if(R(r.minutes)!==R(t.minutes))continue;let e=`${u(r.from)}>${u(r.to)}`,i=n.get(e)??{from:r.from,to:r.to,n:0};i.n++,n.set(e,i)}let r=[...n.values()].sort((e,t)=>t.n-e.n);return!r.length||r[0].n<2||r[0].n===r[1]?.n?null:{from:r[0].from,to:r[0].to}}function en(e,t,n,r){let i=new Map;for(let a of e)a.dep!==void 0&&u(a.from)===u(t)&&u(a.to)===u(n)&&z(a.weekday)===z(r.weekday)&&i.set(a.dep,(i.get(a.dep)??0)+1);let a=[...i.entries()].sort((e,t)=>t[1]-e[1]);return!a.length||a[0][1]<2||a[0][1]===a[1]?.[1]?null:a[0][0]}var B=e=>{let t=[...e].sort((e,t)=>e-t);return t.length?t[Math.floor((t.length-1)/2)]:NaN},V=e=>[e.mode,...C(e).map(e=>e.mode)].some(e=>e.toUpperCase()!==`TRAIN`);function H(e,t){let n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+t),{date:n.toISOString().slice(0,10),weekday:(n.getUTCDay()+6)%7}}function tn(e){return new Date(`${e}T12:00:00Z`).toLocaleDateString(`en-AU`,{weekday:`short`,day:`numeric`,month:`short`,timeZone:`UTC`}).replace(/,/g,``)}async function nn(e,t,n,r,i,a){let o=[];for(let s=0;s<i;s++){if(!await a())return null;o.push(rn(e,t,n,r,s))}return an(o,t)}function rn(e,t,n,r,i){let a=H(r.date,i),o=l(e,t,n,{...a,minutes:0}),s=o.length?o.filter(V).length/o.length:0;return{...a,list:o,coachShare:s,typical:B(o.map(e=>e.arr-e.dep))}}function an(e,t){let n=t=>{let n=e.filter(e=>z(e.weekday)===z(t)&&e.list.length),r=n.filter(e=>e.coachShare===0);return{typical:B((r.length?r:n).map(e=>e.typical)),byTrain:r.length>0,normallyRuns:n.length>0}},r=[];for(let i of e){let e=n(i.weekday),a=Number.isFinite(i.typical-e.typical)?Math.max(0,Math.round(i.typical-e.typical)):0,o=tn(i.date);if(!i.list.length)e.normallyRuns&&r.push(U(i.date,o,`none`,0,`no services`));else if(e.byTrain&&i.coachShare>.5){let e=i.list.filter(V).sort((e,t)=>e.arr-e.dep-(t.arr-t.dep))[0],n=C(e).find(e=>e.mode.toUpperCase()!==`TRAIN`),s=e.mode.toUpperCase()===`TRAIN`?n?.station??t:t,c=a>=5?`, about ${a} min longer`:``;r.push(U(i.date,o,`coach`,a,`coach from ${s}${c}`))}else a>=15&&r.push(U(i.date,o,`longer`,a,`about ${a} min longer than usual`))}return r}function U(e,t,n,r,i){return{date:e,label:t,kind:n,extra:r,what:i,text:`${t}: ${i}`}}function on(e){let t=[];for(let n of e){let e=t.at(-1);e&&e.what===n.what&&H(e.last,1).date===n.date?(e.last=n.date,e.lastLabel=n.label):t.push({...n,last:n.date,lastLabel:n.label})}return t.map(({last:e,lastLabel:t,...n})=>e===n.date?n:{...n,text:`${n.label} to ${t}: ${n.what}`})}var W=`Your location`,sn=1200,cn=80,ln=2,un=5;function dn(e,t){let n=Math.PI/180,r=(t[1]-e.lon)*n*Math.cos((e.lat+t[0])/2*n),i=(t[0]-e.lat)*n;return Math.hypot(r,i)*6371e3}var er=e=>Math.ceil(e/cn)+ln;function tr(e,t){let n=new Map;for(let{tables:r}of e)for(let e of r)e.coords?.forEach((r,i)=>{if(!r)return;let a=e.stations[i],o=dn(t,r),s=u(a),c=n.get(s);(!c||o<c.metres)&&n.set(s,{name:a,metres:o,minutes:er(o)})});let r=[...n.values()].sort((e,t)=>e.metres-t.metres);return{stops:r.filter(e=>e.metres<=sn).slice(0,un),nearest:r[0]}}var G=e=>e.dep-(e.walkStart?.minutes??0);function nr(e,t,n,r){let i=[];for(let a of tr(e,t).stops)if(u(a.name)!==u(n))for(let t of s(e,a.name,n,r))i.push({...t,walkStart:{to:a.name,minutes:a.minutes,metres:Math.round(a.metres/10)*10}});let a=i.filter(e=>!i.some(t=>t!==e&&G(t)>=G(e)&&t.arr<=e.arr&&(G(t)>G(e)||t.arr<e.arr))),o=new Set;return a.sort((e,t)=>G(e)-G(t)||e.arr-t.arr||e.walkStart.metres-t.walkStart.metres).filter(e=>{let t=`${G(e)}|${e.arr}`;return!o.has(t)&&(o.add(t),!0)})}function rr(e,t,n=0){var r;let i=e.path;if(!i||i.length<2)return null;let s=C(e),c=i.length-1,l=0,d=[],f=[],p=i.map((e,t)=>{let n=t>0&&t<c&&l<s.length?s[l]:null,r=null;return n&&u(e.name)===u(n.station)?(r=`board`,l++):n?.walkFrom&&u(e.name)===u(n.walkFrom)&&u(i[t+1]?.name??``)===u(n.station)&&(r=`walk`),f.push(r),d.push(r===`board`?n.dep:e.t),{name:e.name,t:e.t,x:t/c,kind:t===0||t===c?`end`:r?`change`:`stop`,passed:!1,...r&&n?{role:r,change:n}:{}}}),m=[],h=0,g=e.mode,_=0;p.forEach((e,t)=>{f[t]&&(m.push({x0:h,x1:e.x,mode:g}),h=e.x,g=f[t]===`walk`?`WALK`:s[_++].mode)}),m.push({x0:h,x1:1,mode:g});let v=p.filter(e=>e.kind===`stop`).length,y=v?`${v} stop${v===1?``:`s`} on the way`:`no stops on the way`,b={stops:p,segments:m,summary:`${s.length?`Change at ${(r=s.map(e=>e.station)).length<2?r.join(``):`${r.slice(0,-1).join(`, `)} and ${r[r.length-1]}`}`:`Direct`}, ${y}`};if(t===void 0)return b;let x=t-n;for(let e of p)e.passed=e.t<=x;if(x<i[0].t)return b.at=0,b.summary=`Leaves ${i[0].name} at ${o(i[0].t+n)}`,b;if(x>=i[c].t)return b.at=1,b.summary=`At ${i[c].name}`,b;let S=0;for(;S<c&&i[S+1].t<=x;)S++;let w=e=>s.find(t=>u(t.station)===u(e)||u(t.walkFrom??``)===u(e));if(x<d[S]||f[S]===`walk`){let e=f[S]?w(p[S].name):void 0;if(f[S]===`walk`&&e){let t=Math.max(1,e.walk??0),n=Math.min(1,(x-i[S].t)/t);b.at=p[S].x+(p[S+1].x-p[S].x)*n}else b.at=p[S].x;return b.summary=e?`Change at ${e.station} for the ${o(e.dep)} ${a(e.mode)}`:`At ${p[S].name}`,b.next=p[S+1],b}let T=i[S+1].t-d[S],E=T>0?(x-d[S])/T:1;return b.at=p[S].x+(p[S+1].x-p[S].x)*E,b.next=p[S+1],b.summary=S+1===c?`${p[S+1].name} is next: your stop`:`Next stop ${p[S+1].name}, about ${o(p[S+1].t+n)}`,b}var ir=e=>a(e.mode),ar={metro:`METRO`},or=e=>e.charAt(0).toUpperCase()+e.slice(1);function sr(e,t,n=0){let r=rr(e,t,n);if(!r)return null;let{stops:i,segments:s}=r,c=[],l=t=>{let n=i[t],r={type:`stop`,name:n.name,time:o(n.t),kind:n.kind,passed:n.passed},s=n.change;return t===0&&e.platform?r.note=`Platform ${e.platform}`:s&&n.role===`walk`?r.note=`Get off and walk`:s&&s.walkFrom?(r.note=`Board the ${o(s.dep)} ${a(s.mode)}`,r.spoken=`walk ${s.walk} min from ${s.walkFrom} to ${s.station} for the ${o(s.dep)} ${a(s.mode)}`):s&&(r.note=`Change to the ${o(s.dep)} ${a(s.mode)}`,r.spoken=`change at ${s.station} for the ${o(s.dep)} ${a(s.mode)}`),r},u=[ar[e.pack??``]??e.mode,...C(e).flatMap(e=>[...e.walkFrom?[`WALK`]:[],ar[e.pack??``]??e.mode])],d,f=0;c.push(l(0));for(let[e,t]of s.entries()){let n=u[e]??t.mode,o=[];for(f++;f<i.length&&i[f].x<t.x1;)o.push(l(f++));let s=t.mode===`WALK`?`Walk ${i[f]?.change?.walk??``} min`.replace(`  `,` `):`${n===`METRO`?`Metro`:or(a(t.mode))}, ${o.length?`${o.length} stop${o.length===1?``:`s`}`:`no stops`}`;if(c.push({type:`leg`,mode:t.mode,look:n,label:s,stops:o}),r.at!==void 0&&r.at>=t.x0&&r.at<=t.x1&&!d){let e=t.x1-t.x0;d={leg:c.length-1,mode:n,part:e>0?Math.round((r.at-t.x0)/e*1e3)/1e3:0}}c.push(l(f))}let p=e.walkStart;if(p){let t=c[0],n=`${o(e.dep)} ${ir(e)}`;c.splice(0,1,{type:`stop`,name:W,time:o(e.dep-p.minutes),kind:`end`,passed:t.passed},{type:`leg`,mode:`WALK`,look:`WALK`,label:`Walk ${p.minutes} min, ${p.metres} m`,stops:[]},{...t,kind:`change`,note:`Board the ${n}${e.platform?`, platform ${e.platform}`:``}`,spoken:`walk ${p.minutes} min from your location to ${t.name} for the ${n}`}),d&&={...d,leg:d.leg+2}}return{model:r,rows:c,...d?{vehicle:d}:{}}}var cr={TRAIN:{colour:`#ffffff`,width:5,dashes:[]},METRO:{colour:`#7cc8ff`,width:7,dashes:[],double:!0},TRAM:{colour:`#6fe0b0`,width:3,dashes:[]},COACH:{colour:`#ffd23f`,width:5,dashes:[12,5]},BUS:{colour:`#ffa66b`,width:5,dashes:[5,4]},FERRY:{colour:`#ff9fd8`,width:5,dashes:[10,3,3,3]},WALK:{colour:`#e8e3ef`,width:4,dashes:[3,5]}},lr={LIGHT_RAIL:`TRAM`,CABLE_CAR:`TRAM`,FUNICULAR:`TRAIN`,MONORAIL:`METRO`};function ur(e){return cr[lr[e]??e]??cr.TRAIN}function dr(e){if(!e.dashes.length)return`none`;let t=[],n=0;return e.dashes.forEach((e,r)=>{let i=r%2==0?`var(--seg-colour)`:`transparent`;t.push(`${i} ${n}px ${n+e}px`),n+=e}),`repeating-linear-gradient(to bottom, ${t.join(`, `)})`}var ei=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],ti=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function K(e,t){let[,n,r]=e.split(`-`).map(Number);return`${ei[t]} ${r} ${ti[n-1]}`}function q(e,t){return t===0?e:{date:function(e,t){let n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+t),n.toISOString().slice(0,10)}(e.date,t),weekday:(e.weekday+t)%7,minutes:0}}function ni(e){return Array.from({length:7},(t,n)=>{let r=q(e,n);return{offset:n,date:r.date,label:n===0?`Today`:n===1?`Tomorrow`:K(r.date,r.weekday)}})}function ri(e,t){if(t===0)return``;if(t===1)return`tomorrow`;let n=q(e,t);return`on ${K(n.date,n.weekday)}`}var ii=`<main class="home" id="main">
  <h1 class="sr-only">When you'll get home</h1>

  <p data-offline class="notice" role="status" hidden></p>

  <div class="alarm" data-alarm role="alert" hidden>
    <p class="alarm-text" data-alarm-text></p>
    <button type="button" class="alarm-ok" data-alarm-ok>OK, I'm awake</button>
  </div>

  <section class="arrived" data-arrived hidden aria-labelledby="arrived-title">
    <h2 class="arrived-title" id="arrived-title" data-arrived-title>Arrived</h2>
    <div class="arrived-actions">
      <a class="act act--go" data-arrived-text href="sms:" hidden></a>
      <button type="button" class="act act--go" data-arrived-send hidden>
        Send "Arrived"
      </button>
      <button type="button" class="act act--quiet" data-arrived-end>
        End trip
      </button>
    </div>
  </section>

  <section
    data-shared
    class="board board--shared"
    hidden
    aria-labelledby="shared-title"
    aria-live="polite"
  >
    <h2 class="board-title" id="shared-title" data-shared-title>Shared trip</h2>
    <p class="board-time"><span data-shared-eta>--:--</span></p>
    <p class="board-where">
      <span data-shared-place></span> <span data-shared-countdown></span>
    </p>
    <p class="board-detail" data-shared-detail></p>
    <button type="button" data-shared-dismiss class="board-link">
      Dismiss
    </button>
  </section>

  <p class="commute-note" data-commute-note role="status" hidden></p>
  <div class="commute-note here-note" data-here-note role="status" hidden>
    <span data-here-text></span>
    <button type="button" class="here-plan" data-here-plan hidden></button>
  </div>

  <section class="welcome" data-welcome aria-labelledby="welcome-title" hidden>
    <h2 id="welcome-title">Where do you catch the train?</h2>
    <p class="welcome-lede" data-welcome-cover></p>
    <button type="button" class="welcome-find" data-welcome-find>
      Find my network
    </button>
    <p class="welcome-small">
      Uses your location once. It stays on this phone.
    </p>
    <p class="welcome-status" data-welcome-status role="status"></p>
    <p class="welcome-or">Or choose yours:</p>
    <ul class="welcome-list" aria-label="Networks" data-welcome-list></ul>
    <p class="welcome-small">
      Not listed?
      <a data-welcome-ask target="_blank" rel="noopener"
        >Ask for your network</a
      >
      (opens GitHub).
    </p>
  </section>

  <section class="trip" aria-label="Your trip">
    <station-picker data-label="From" data-name="from"></station-picker>
    <button
      type="button"
      class="swap"
      data-swap
      aria-label="Swap From and To"
    ></button>
    <station-picker data-label="To" data-name="home"></station-picker>
  </section>

  <label class="day-pick">
    <span class="day-label">Day</span>
    <select class="day-select" data-day></select>
  </label>

  <div class="favs" role="group" aria-label="Favourite trips">
    <div class="fav-list" data-fav-list></div>
    <button type="button" class="fav-save" data-fav-save aria-pressed="false">
      <span>Favourite</span>
    </button>
  </div>

  <section class="board" data-board aria-labelledby="board-title">
    <div class="board-head">
      <h2 class="board-title" id="board-title" data-board-title>
        Next service
      </h2>
      <div class="board-status">
        <p class="updated" data-updated hidden></p>
        <p class="chip" data-chip hidden></p>
      </div>
    </div>
    <p class="board-time" aria-live="polite">
      <span class="eta-label" data-eta-label aria-hidden="true">eta</span
      ><span class="sr-only">Arriving </span><span data-eta>--:--</span>
    </p>
    <p class="board-where">
      <span data-eta-place></span> <span data-countdown></span
      ><span class="secs" data-seconds aria-hidden="true"></span>
    </p>
    <div class="journey" data-legs>
      <div class="line" data-line hidden></div>
      <p class="board-legs" data-legs-extra></p>
    </div>
    <p class="board-live" data-live hidden></p>
    <div class="board-foot">
      <a href="#how" class="board-link" data-how-link>How we worked this out</a>
      <button type="button" class="board-link" data-track hidden>
        Follow by GPS
      </button>
      <button type="button" class="board-link" data-clear hidden>
        End trip
      </button>
    </div>
  </section>

  <section class="works" data-works hidden aria-labelledby="works-title">
    <h2 class="section-title" id="works-title">Changes to your trip</h2>
    <ul class="works-list" data-works-list></ul>
  </section>

  <section class="departures" aria-labelledby="dep-title">
    <h2 class="section-title" id="dep-title" data-dep-title>Departures</h2>
    <p class="hint" id="dep-hint">
      Today's services, from the last one that left. Tap one to see when it gets
      you there.
    </p>
    <div class="dep-panel" data-dep-panel>
      <button
        type="button"
        class="earlier-button"
        data-earlier
        aria-expanded="false"
        aria-controls="dep-earlier"
        hidden
      ></button>
      <ol
        id="dep-earlier"
        class="dep-list dep-list--earlier"
        data-earlier-list
        aria-label="Earlier today"
        hidden
      ></ol>
      <ol data-upcoming class="dep-list" aria-describedby="dep-hint"></ol>
    </div>
    <p class="hint" data-empty hidden></p>
  </section>

  <details class="how" id="how" data-how>
    <summary>How we worked this out</summary>
    <p data-assumption></p>
  </details>

  <footer class="foot">
    <p data-status>Loading timetables…</p>
    <p data-credit hidden></p>
    <p data-credit-vic>
      Timetables: Victoria's GTFS Schedule (Department of Transport and
      Planning,
      <a
        href="https://creativecommons.org/licenses/by/4.0/"
        target="_blank"
        rel="noopener"
        >CC BY 4.0</a
      >), checked weekly, with V/Line's PDF timetables as a fallback, kept on
      this phone for offline use. Estimates assume your service keeps its delay.
      Not affiliated with V/Line; check
      <a href="https://www.vline.com.au/" target="_blank" rel="noopener"
        >vline.com.au</a
      >
      for disruptions.
    </p>
    <p class="foot-links">
      <a href="/help">Help: install on your phone</a>
      <a href="/security">App security</a>
    </p>
  </footer>

  <div class="action-bar" role="region" aria-label="Actions">
    <p data-share-status class="share-status" role="status" hidden></p>
    <div class="actions">
      <a data-text class="act act--go" href="sms:" hidden></a>
      <button type="button" data-send class="act act--go" hidden></button>
      <button
        type="button"
        data-share
        class="act act--icon"
        hidden
        aria-label="Send with another app"
      ></button>
      <button type="button" data-onboard class="act act--quiet" hidden></button>
      <!-- Disabled until the timetables are loaded (#renderActions). -->
      <button type="button" data-depart class="act act--main" disabled>
        Departing now
      </button>
    </div>
  </div>
</main>

<template data-row>
  <li>
    <button type="button" class="dep" aria-pressed="false">
      <span class="dep-time"></span>
      <span class="dep-mid"></span>
      <span class="dep-arr"></span>
    </button>
  </li>
</template>
`,ai=`:host {
  display: block;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
:host .home {
  max-width: 34rem;
  margin: 0 auto;
  padding: 0.75rem max(1rem, env(safe-area-inset-right)) 0
    max(1rem, env(safe-area-inset-left));
  padding-bottom: calc(9.5rem + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Trip: From, swap, To. */
:host .trip {
  display: grid;
  grid-template-columns: 1fr 2.6rem 1fr;
  align-items: end;
  gap: 0.4rem;
}
:host .swap {
  width: 2.75rem;
  height: 3rem;
  border: 1.5px solid var(--rule);
  border-radius: var(--radius);
  background: var(--sheet);
  color: var(--line);
  display: grid;
  place-items: center;
  cursor: pointer;
}
:host .swap .icon {
  width: 22px;
  height: 22px;
}
@media (prefers-color-scheme: dark) {
  :host .swap {
    color: var(--on-line-soft);
  }
}

/* Which day: today, or planning up to a week ahead. */
:host .day-pick {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.6rem;
  margin-top: -0.4rem;
}
:host .day-label {
  font-size: 0.8rem;
  color: var(--ink-soft);
}
:host .day-select {
  font: 600 1.1rem/1.2 var(--font-board);
  color: var(--ink);
  background: var(--sheet);
  border: 1.5px solid var(--rule);
  border-radius: var(--radius);
  padding: 0.45rem 0.6rem;
  min-height: 2.75rem;
}
:host .day-select:focus {
  border-color: var(--line);
  outline: 3px solid var(--focus);
  outline-offset: 1px;
}

/* The board: the one bold element, like a platform display. */
:host .board {
  background: var(--line);
  color: var(--on-line);
  border-radius: 14px;
  padding: 1rem 1.1rem 0.85rem;
  --icon-cut: var(--line);
}
:host .board--shared {
  background: var(--line-deep);
  --icon-cut: var(--line-deep);
}
:host .board-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
}
:host .board-title {
  margin: 0;
  font: 500 1.2rem/1.2 var(--font-board);
  color: var(--on-line-soft);
}
:host .chip {
  margin: 0;
  flex: none;
  font: 600 1rem/1 var(--font-board);
  padding: 0.3rem 0.55rem;
  border-radius: 6px;
}
:host .chip--late {
  background: var(--amber);
  color: #241b00;
}
:host .chip--ontime {
  background: #ffffff;
  color: #0a7a3f;
}
:host .board-time {
  margin: 0.1rem 0 0;
  font: 600 clamp(4.2rem, 22vw, 5.6rem) / 1 var(--font-board);
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
:host .board-where {
  margin: 0.15rem 0 0;
  font: 500 1.35rem/1.25 var(--font-board);
}
:host .board-legs {
  margin: 0.5rem 0 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.3rem 0.5rem;
  font-size: 0.95rem;
  color: var(--on-line-soft);
}
:host .board-legs:empty {
  display: none;
}
:host .board-legs .icon,
:host .dep-mid .icon {
  width: 20px;
  height: 20px;
  flex: none;
}
:host .board-detail {
  margin: 0.5rem 0 0;
  font-size: 0.95rem;
  color: var(--on-line-soft);
}
:host .board-foot {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.6rem;
}
:host .board-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0;
  font: inherit;
  font-size: 0.95rem;
  color: var(--on-line);
  background: none;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
:host .board :focus-visible {
  outline-color: #ffffff;
}

/* Departures: a timetable board, one row per service. */
:host .section-title {
  margin: 0;
  font: 600 1.35rem/1.2 var(--font-board);
}
:host .hint {
  margin: 0.15rem 0 0.4rem;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
:host .dep-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}
:host .dep {
  width: 100%;
  display: grid;
  grid-template-columns: 4.1rem 1fr auto;
  align-items: center;
  gap: 0.6rem;
  min-height: 3.5rem;
  padding: 0.5rem 0.35rem;
  font: inherit;
  text-align: left;
  color: var(--ink);
  background: none;
  border: 0;
  border-bottom: 1px solid var(--rule);
  cursor: pointer;
  --icon-cut: var(--paper);
}
:host .dep[aria-pressed='true'] {
  background: var(--line);
  color: var(--on-line);
  --icon-cut: var(--line);
}
:host .dep-time,
:host .dep-arr {
  font: 600 1.6rem/1 var(--font-board);
  font-variant-numeric: tabular-nums;
}
:host .dep-arr {
  text-align: right;
}
:host .dep-mid {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.2rem 0.4rem;
  font-size: 0.92rem;
  color: inherit;
  min-width: 0;
}
:host .dep-past .dep-time .dep-clock,
:host .dep-past .dep-mid {
  opacity: 0.78;
}
:host .dep-note {
  width: 100%;
}

/* How we worked this out, and the footer: there if wanted, out of the way. */
:host .how {
  border-top: 1px solid var(--rule);
  padding-top: 0.4rem;
}
:host .how summary {
  min-height: 2.75rem;
  display: flex;
  align-items: center;
  font-weight: 600;
  cursor: pointer;
}
:host .how p {
  margin: 0.25rem 0 0.75rem;
  max-width: 65ch;
}
:host .foot {
  font-size: 0.85rem;
  color: var(--ink-soft);
}
:host .foot p {
  margin: 0 0 0.5rem;
  max-width: 70ch;
}
:host .foot a {
  color: inherit;
}
:host .notice {
  margin: 0;
  padding: 0.6rem 0.8rem;
  border-left: 4px solid var(--amber);
  background: var(--sheet);
  font-size: 0.95rem;
}

/* Actions: thumb reach, above the iPhone home indicator. */
:host .action-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  padding: 0.6rem max(1rem, env(safe-area-inset-right))
    calc(0.6rem + env(safe-area-inset-bottom))
    max(1rem, env(safe-area-inset-left));
  background: var(--paper);
  border-top: 1px solid var(--rule);
}
:host .actions {
  max-width: 32rem;
  margin: 0 auto;
  display: flex;
  gap: 0.5rem;
}
:host .act {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 3.4rem;
  padding: 0.6rem 0.8rem;
  font: 600 1.25rem/1.1 var(--font-board);
  border-radius: 12px;
  border: 2px solid transparent;
  text-decoration: none;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
:host .act[hidden] {
  display: none;
}
:host .act .icon {
  width: 22px;
  height: 22px;
  --icon-cut: currentColor;
}
:host .act--main {
  background: var(--line);
  color: var(--on-line);
}
:host .act--go {
  background: var(--go);
  color: #ffffff;
  flex: 2;
}
@media (prefers-color-scheme: dark) {
  :host .act--go {
    background: #0a7a3f;
  }
}
:host .act--quiet {
  background: var(--sheet);
  color: var(--ink);
  border-color: var(--line);
}
:host .act--icon {
  flex: 0 0 3.4rem;
  padding: 0;
  background: var(--sheet);
  color: var(--ink);
  border-color: var(--rule);
}
:host .act:active {
  transform: translateY(1px);
}
:host .share-status {
  max-width: 32rem;
  margin: 0 auto 0.4rem;
  font-size: 0.9rem;
  color: var(--ink-soft);
  word-break: break-word;
}

/* Following by GPS. */
:host .board-live {
  margin: 0.45rem 0 0;
  font-size: 0.95rem;
  color: var(--on-line);
}
:host .board-live::before {
  content: '';
  display: inline-block;
  width: 0.6rem;
  height: 0.6rem;
  margin-right: 0.45rem;
  border-radius: 50%;
  background: #7cf0a8;
  vertical-align: 0.05rem;
}
:host .board-foot {
  flex-wrap: wrap;
  justify-content: flex-start;
  column-gap: 1.25rem;
  row-gap: 0;
}
:host .board-legs a {
  color: var(--on-line);
}
:host .platform {
  display: inline-block;
  padding: 0.1rem 0.4rem;
  border: 1.5px solid currentColor;
  border-radius: 5px;
  font: 600 0.95rem/1.2 var(--font-board);
  color: var(--on-line);
}
:host .booking {
  width: 100%;
  color: var(--on-line);
}

/* The stop alarm: impossible to miss. */
:host .alarm {
  position: sticky;
  top: 0.5rem;
  z-index: 45;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: var(--amber);
  color: #241b00;
}
:host .alarm-text {
  margin: 0 0 0.6rem;
  font: 600 1.6rem/1.15 var(--font-board);
}
:host .alarm-ok {
  min-height: 3rem;
  padding: 0.5rem 1.1rem;
  font: 600 1.15rem/1 var(--font-board);
  color: #241b00;
  background: #ffffff;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
}
:host .alarm-ok:focus-visible {
  outline-color: #241b00;
}

/* Arrived. */
:host .arrived {
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: var(--sheet);
  border: 2px solid var(--go);
}
:host .arrived-title {
  margin: 0 0 0.6rem;
  font: 600 1.6rem/1.15 var(--font-board);
}
:host .arrived-actions {
  display: flex;
  gap: 0.5rem;
}

/* The day's timetable, in its own scrolling panel opened at now. */
:host .dep-now-line {
  list-style: none;
  padding: 0.2rem 0.35rem;
  font: 600 0.85rem/1.2 var(--font-ui);
  color: var(--ink);
  background: var(--sheet);
  border-bottom: 1px solid var(--rule);
}
:host .dep-tag {
  display: inline-block;
  padding: 0.05rem 0.35rem;
  border-radius: 4px;
  font: 600 0.85rem/1.2 var(--font-board);
  background: var(--sheet);
  color: var(--ink);
  border: 1px solid var(--rule);
}
:host .dep[aria-pressed='true'] .dep-tag {
  background: transparent;
  color: inherit;
  border-color: currentColor;
}

/* Works ahead. */
:host .works {
  border-left: 4px solid var(--amber);
  padding: 0.2rem 0 0.2rem 0.8rem;
}
:host .works-list {
  margin: 0.3rem 0 0;
  padding: 0;
  list-style: none;
}
:host .works-list li {
  padding: 0.3rem 0;
}
:host .commute-note {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
:host .here-note[hidden] {
  display: none;
}
:host .here-plan {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  margin-left: 0.35rem;
  padding: 0;
  font: inherit;
  font-weight: 600;
  color: var(--line);
  background: none;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 0.2em;
  cursor: pointer;
}
:host .here-plan[hidden] {
  display: none;
}

/* Favourite trips: one tap to switch. */
:host .favs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin-top: -0.4rem;
}
:host .favs[hidden] {
  display: none;
}
:host .fav-list {
  display: contents;
}
:host .fav,
:host .fav-save {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 2.75rem;
  padding: 0.3rem 0.8rem;
  font: 600 1.05rem/1.1 var(--font-board);
  color: var(--line);
  background: var(--sheet);
  border: 1.5px solid var(--rule);
  border-radius: 999px;
  cursor: pointer;
}
:host .fav[aria-pressed='true'] {
  background: var(--line);
  border-color: var(--line);
  color: var(--on-line);
}
:host .fav-arrow {
  opacity: 0.75;
}
:host .fav-save {
  margin-left: auto;
  color: var(--ink-soft);
  border-style: dashed;
}
:host .fav-save .icon {
  width: 20px;
  height: 20px;
}
:host .fav-save[aria-pressed='true'] {
  color: var(--line);
  border-style: solid;
  --star-fill: var(--amber);
}
@media (prefers-color-scheme: dark) {
  :host .fav,
  :host .fav-save[aria-pressed='true'] {
    color: var(--on-line-soft);
  }
}

/* "eta" before the time; the status beside the title. */
:host .board-time {
  display: flex;
  align-items: flex-start;
}
:host .eta-label {
  margin: 0.55rem 0.4rem 0 0;
  font: 600 1.15rem/1 var(--font-board);
  letter-spacing: 0.04em;
  color: var(--on-line-soft);
}
:host .secs {
  font-variant-numeric: tabular-nums;
  color: var(--on-line-soft);
}
:host [data-countdown] {
  font-variant-numeric: tabular-nums;
}
:host .board-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.3rem;
}
:host .updated {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  color: var(--on-line-soft);
  white-space: nowrap;
}
:host .updated::before {
  content: '';
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: #7ee2a8;
  animation: gps-pulse 2s ease-out infinite;
}
:host .updated--stale::before {
  background: var(--amber);
  animation: none;
}
@keyframes gps-pulse {
  0% {
    box-shadow: 0 0 0 0 rgb(126 226 168 / 0.7);
  }
  100% {
    box-shadow: 0 0 0 0.5rem rgb(126 226 168 / 0);
  }
}

/* The trip down the page: stops and changes as rows, each ride or walk as a
   leg whose line has the mode's colour and pattern (mode-style.ts). */
:host .line {
  margin-top: 0.8rem;
}
:host .line[hidden] {
  display: none;
}
:host .line-list {
  list-style: none;
  margin: 0.55rem 0 0;
  padding: 0;
}
:host .line-list--inner {
  margin: 0.2rem 0 0.1rem;
}
:host .line-row,
:host .line-leg {
  position: relative;
  display: grid;
  grid-template-columns: 1.9rem 1fr auto;
  column-gap: 0.55rem;
  align-items: baseline;
}
:host .line-row {
  padding: 0.18rem 0;
}
/* Stops are white: bold where you get on, change or get off, regular on the
   way. Colour is kept for the modes' lines and icons. */
:host .line-name {
  grid-column: 2;
  font: 700 1.12rem/1.2 var(--font-board);
  min-width: 0;
}
:host .line-row--stop .line-name {
  font: 400 1rem/1.2 var(--font-board);
  color: var(--on-line-soft);
}
:host .line-time {
  grid-column: 3;
  font: 600 1.05rem/1.2 var(--font-board);
  font-variant-numeric: tabular-nums;
}
:host .line-row--stop .line-time {
  font-weight: 400;
  color: var(--on-line-soft);
}
:host .line-note {
  grid-column: 2 / 4;
  font-size: 0.95rem;
  line-height: 1.35;
  color: var(--on-line-soft);
}

/* Stops sit on the line, in the first column. */
:host .line-stop {
  position: absolute;
  left: 0.95rem;
  top: 0.82rem;
  width: 0.62rem;
  height: 0.62rem;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: var(--icon-cut);
  border: 2px solid var(--on-line);
  z-index: 1;
}
:host .line-stop--end,
:host .line-stop--change {
  width: 1rem;
  height: 1rem;
  border-width: 3px;
}
:host .line-stop.is-passed {
  background: var(--on-line);
}

/* A leg: its line runs from the stop above to the stop below. */
:host .line-leg {
  padding: 0.3rem 0;
  align-items: start;
}
:host .line-rail {
  position: absolute;
  left: 0.95rem;
  /* A pixel over each end, so pieces meet without a seam. */
  top: -1px;
  bottom: -1px;
  width: var(--seg-width);
  transform: translateX(-50%);
  background-color: var(--seg-fill);
  background-image: var(--seg-image);
}
:host .line-rail--in {
  bottom: auto;
  height: calc(0.82rem + 1px);
}
:host .line-rail--out {
  top: 0.82rem;
}
:host .line-rail--double {
  background: none;
  border-inline: 2px solid var(--seg-colour);
}
:host .line-mode {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.95rem;
  color: var(--on-line-soft);
}
:host .line-mode .icon {
  width: 20px;
  height: 20px;
  color: var(--seg-colour);
}
:host .line-leg > .line-mode,
:host .line-more {
  grid-column: 2 / 4;
}
:host .line-more summary {
  cursor: pointer;
  list-style: none;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 1.75rem;
  border-radius: 4px;
}
:host .line-more summary::-webkit-details-marker {
  display: none;
}
:host .line-more summary::after {
  content: '';
  width: 0.45rem;
  height: 0.45rem;
  margin-left: 0.15rem;
  border-right: 2px solid var(--on-line-soft);
  border-bottom: 2px solid var(--on-line-soft);
  transform: rotate(-45deg);
}
:host .line-more[open] summary::after {
  transform: rotate(45deg);
}
:host .line-more summary:focus-visible {
  outline: 2px solid var(--on-line);
  outline-offset: 2px;
}
/* Stops on the way hang off the leg's line, which sits a column to the left. */
:host .line-list--inner .line-row {
  grid-template-columns: 1fr auto;
  margin-left: -2.45rem;
  padding-left: 2.45rem;
}
:host .line-list--inner .line-name {
  grid-column: 1;
}
:host .line-list--inner .line-time {
  grid-column: 2;
}

/* The vehicle, part way down its leg. */
:host .line-train {
  position: absolute;
  left: 0.95rem;
  top: var(--part);
  width: 1.9rem;
  height: 1.9rem;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--on-line);
  color: var(--line);
  --icon-cut: var(--on-line);
  box-shadow: 0 0 0 3px var(--line);
  z-index: 2;
}
:host .line-train .icon {
  width: 1.2rem;
  height: 1.2rem;
}
:host .line-train--gps {
  animation: train-pulse 2s ease-out infinite;
}
@keyframes train-pulse {
  0% {
    box-shadow:
      0 0 0 3px var(--line),
      0 0 0 3px rgb(126 226 168 / 0.8);
  }
  100% {
    box-shadow:
      0 0 0 3px var(--line),
      0 0 0 0.8rem rgb(126 226 168 / 0);
  }
}
:host .line-caption {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.95rem;
  color: var(--on-line-soft);
}
:host .line-modes {
  display: inline-flex;
  gap: 0.15rem;
}
:host .line-modes .icon {
  width: 20px;
  height: 20px;
}
@media (prefers-reduced-motion: reduce) {
  :host .updated::before,
  :host .line-train--gps {
    animation: none;
  }
}

/* "Depart" and "Arrive" over the times in the timetable. */
:host .dep-label {
  display: block;
  margin-bottom: 0.15rem;
  font: 500 0.85rem/1 var(--font-ui);
  color: var(--ink-soft);
}
:host .dep[aria-pressed='true'] .dep-label {
  color: var(--on-line-soft);
}
:host .dep-clock {
  display: block;
}

/* The timetable lives in the page; earlier services fold away above it. */
:host .dep-panel {
  border-top: 2px solid var(--ink);
  border-bottom: 2px solid var(--ink);
}
:host .dep-panel[hidden] {
  display: none;
}
:host .dep-panel .dep-list {
  border-top: 0;
}
:host .earlier-button {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  font: 600 1.05rem/1 var(--font-board);
  color: var(--line);
  background: var(--sheet);
  border: 0;
  border-bottom: 1px solid var(--rule);
  cursor: pointer;
}
:host .earlier-button::before {
  content: '';
  width: 0.5rem;
  height: 0.5rem;
  border-left: 2px solid currentColor;
  border-top: 2px solid currentColor;
  transform: translateY(0.15rem) rotate(45deg);
}
:host .earlier-button[aria-expanded='true']::before {
  transform: translateY(-0.15rem) rotate(225deg);
}
:host .earlier-button[hidden] {
  display: none;
}
@media (prefers-color-scheme: dark) {
  :host .earlier-button {
    color: var(--on-line-soft);
  }
}

:host .foot-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
}
:host .foot-links a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
}

/* First open: which network? */
:host .welcome {
  padding: 1.1rem 1.1rem 0.6rem;
  background: var(--sheet);
  border: 2px solid var(--line);
  border-radius: 1rem;
}
:host .welcome[hidden] {
  display: none;
}
:host .welcome h2 {
  margin: 0;
  font: 600 1.6rem/1.1 var(--font-board);
}
:host .welcome-lede {
  margin: 0.35rem 0 0.9rem;
  color: var(--ink-soft);
}
:host .welcome-find {
  width: 100%;
  min-height: 3rem;
  font: 600 1.2rem/1 var(--font-board);
  color: var(--on-line);
  background: var(--line);
  border: 0;
  border-radius: 0.75rem;
  cursor: pointer;
}
:host .welcome-small,
:host .welcome-status {
  margin: 0.4rem 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
}
:host .welcome-status:empty {
  display: none;
}
:host .welcome-or {
  margin: 0.9rem 0 0.4rem;
  font-weight: 600;
}
:host .welcome-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.4rem;
}
:host .welcome-region {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.6rem;
  width: 100%;
  min-height: 3rem;
  padding: 0.6rem 0.9rem;
  text-align: left;
  color: var(--ink);
  background: var(--paper);
  border: 1.5px solid var(--rule);
  border-radius: 0.75rem;
  cursor: pointer;
}
:host .welcome-region:hover {
  border-color: var(--line);
}
:host .welcome-name {
  font: 600 1.2rem/1.1 var(--font-board);
}
:host .welcome-network {
  color: var(--ink-soft);
}
:host .welcome-tag {
  margin-left: auto;
  padding: 0.15rem 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  /* Dark on the amber in both themes. */
  color: #1d1320;
  background: var(--amber);
  border-radius: 999px;
}
:host .welcome a {
  color: var(--line);
  text-decoration: underline;
}
@media (prefers-color-scheme: dark) {
  :host .welcome {
    border-color: var(--on-line-soft);
  }
  :host .welcome a {
    color: var(--on-line-soft);
  }
}
:host .welcome-country {
  margin: 0.2rem 0 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--ink-soft);
}
:host .welcome-regions {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.4rem;
}
`,J=(e,t)=>e.querySelector(t),oi=60,Y=class extends f{static tagName=`home-page`;query={};#e=[];#t=[];#n=re();#r=T();#i=_();#a=null;#o=null;#s=null;#c=!1;#l;#u;#d=null;#f=null;#p=null;#m=null;#h=null;#g=``;#_=new Set;#v=null;#y=`idle`;#b=0;#x=``;#S=!1;#C=!1;#w=null;#T=w();#E=null;#D=``;#O=``;#k=!1;constructor(){super(ii,ai)}get#A(){return J(this,`station-picker[data-name="from"]`)}get#j(){return J(this,`station-picker[data-name="home"]`)}async init(){J(this,`[data-swap]`).innerHTML=O.swap,J(this,`[data-share]`).innerHTML=O.share,this.#P();let e=D();if(e.id!==`vic`){let t=J(this,`[data-credit]`);t.textContent=`${e.name} (${e.network}). Timetables: ${e.credit}, checked weekly and kept on this phone for offline use. Estimates assume your service keeps its delay.`,t.hidden=!1,J(this,`[data-credit-vic]`).hidden=!0}J(this,`[data-fav-save]`).insertAdjacentHTML(`afterbegin`,O.star),this.#A.value=this.#n.from,this.#j.value=this.#n.home;let t=at(this.query);t&&(this.#i=t,k(t),history.replaceState(null,``,location.pathname)),this.addEventListener(`change`,e=>{e.target instanceof nt&&this.#N()}),this.delegate(`click`,`[data-swap]`,()=>{[this.#A.value,this.#j.value]=[this.#j.value,this.#A.value],this.#N()}),this.delegate(`click`,`[data-depart]`,()=>this.#R()),this.delegate(`change`,`[data-day]`,(e,t)=>{this.#b=Number(t.value)||0,this.#a=null,this.#ee()}),this.delegate(`click`,`[data-here-plan]`,(e,t)=>{this.#A.value=t.dataset.station??``,this.#N()}),this.delegate(`click`,`[data-fav]`,(e,t)=>{this.#A.value=t.dataset.from??``,this.#j.value=t.dataset.to??``,this.#N()}),this.delegate(`click`,`[data-fav-save]`,()=>this.#ce()),this.delegate(`click`,`[data-earlier]`,()=>{this.#c=!this.#c,this.#ee()}),this.delegate(`click`,`[data-onboard]`,(e,t)=>this.#R(Number(t.dataset.dep))),this.delegate(`click`,`.dep`,(e,t)=>{let n=Number(t.dataset.dep);this.#a=this.#a===n?null:n,this.#ee()}),this.delegate(`click`,`[data-clear]`,()=>this.#z()),this.delegate(`click`,`[data-arrived-end]`,()=>this.#z()),this.delegate(`click`,`[data-track]`,()=>this.#p===null?this.#H():this.#U()),this.delegate(`click`,`[data-alarm-ok]`,()=>{J(this,`[data-alarm]`).hidden=!0,navigator.vibrate?.(0)}),this.delegate(`click`,`[data-arrived-send]`,()=>this.#q(`Arrived at ${this.#r?.home??``} 🚆`)),this.delegate(`click`,`[data-send]`,()=>this.#J()),this.delegate(`click`,`[data-share]`,()=>this.#J()),this.delegate(`click`,`[data-how-link]`,e=>{e.preventDefault();let t=J(this,`[data-how]`);t.open=!0,t.scrollIntoView({behavior:`smooth`,block:`start`}),t.querySelector(`summary`).focus({preventScroll:!0})}),this.delegate(`click`,`[data-shared-dismiss]`,()=>{this.#i=null,k(null),this.#ee()});let n=await b();n&&(this.#n=n,this.#A.value=n.from,this.#j.value=n.home);let r=et(this.#n.favourites);if(!this.#r&&!t&&this.query.depart!==`1`&&r)this.#n={...this.#n,from:r.from,home:r.to},this.#A.value=r.from,this.#j.value=r.to,p(this.#n);else if(!this.#r&&!t&&this.query.depart!==`1`){let e=i(new Date),t=dt(this.#T,e);if(t&&(u(t.from)!==u(this.#n.from)||u(t.to)!==u(this.#n.home))){this.#n={...this.#n,from:t.from,home:t.to},this.#A.value=t.from,this.#j.value=t.to,p(this.#n);let n=J(this,`[data-commute-note]`);n.textContent=`Showing your usual ${e.minutes<720?`morning`:`afternoon and evening`} trip.`,n.hidden=!1}}this.#e=await te(),this.#t=(await g()).entries,this.#ee(),this.query.depart===`1`&&(history.replaceState(null,``,location.pathname),this.#e.length&&this.#R()),this.#I();let a=await h(this.#F());this.#e=a.timetables,this.#t=a.entries,this.#I()&&await this.#L(),this.query.depart===`1`&&!this.#r&&this.#e.length&&this.#R(),this.#pe(a),this.#ee(),this.#fe()}connected(){document.addEventListener(`visibilitychange`,this.#B),this.#l=window.setInterval(()=>this.#ee(),2e4),this.#u=window.setInterval(()=>{document.hidden||this.#ae()},1e3),addEventListener(`online`,this.#M),addEventListener(`offline`,this.#M)}disconnectedCallback(){this.#U(),document.removeEventListener(`visibilitychange`,this.#B),window.clearInterval(this.#l),window.clearInterval(this.#u),removeEventListener(`online`,this.#M),removeEventListener(`offline`,this.#M)}#M=()=>{this.#fe(),navigator.onLine&&h(this.#F()).then(e=>{this.#e=e.timetables,this.#t=e.entries,this.#pe(e),this.#ee()})};#N(){J(this,`[data-commute-note]`).hidden=!0,this.#n={...this.#n,from:this.#A.value.trim(),home:this.#j.value.trim()},this.#a=null,p(this.#n),this.#ee(),this.#I()&&this.#L()}#P(){let e=ne();if(e){let t=J(this,`[data-commute-note]`);t.textContent=e,t.hidden=!1}let i=J(this,`[data-welcome]`);if(i.hidden=ee(),i.hidden)return;let a=t.length;J(this,`[data-welcome-cover]`).textContent=`Arrivals covers ${a} networks so far, and more are on the way.`,J(this,`[data-welcome-ask]`).href=ie();let o=(e,t)=>{x(e),t&&m(t);let n=r.instance;n&&n.navigate(n.currentPath||`/`)},s=D().id,c=e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`welcome-region`;let n=document.createElement(`span`);n.className=`welcome-name`,n.textContent=e.short;let r=document.createElement(`span`);if(r.className=`welcome-network`,r.textContent=e.network,t.append(n,` `,r),e.id===s){let e=document.createElement(`span`);e.className=`welcome-tag`,e.textContent=`Suggested`,t.append(` `,e)}t.addEventListener(`click`,()=>o(e.id));let i=document.createElement(`li`);return i.append(t),i};J(this,`[data-welcome-list]`).replaceChildren(...d(t).map(e=>{let t=document.createElement(`li`),n=`welcome-country-${e.country}`,r=document.createElement(`p`);r.className=`welcome-country`,r.id=n,r.textContent=e.name;let i=document.createElement(`div`);i.setAttribute(`role`,`group`),i.setAttribute(`aria-labelledby`,n);let a=document.createElement(`ul`);return a.className=`welcome-regions`,a.append(...e.regions.map(c)),i.append(r,a),t.append(i),t}));let l=J(this,`[data-welcome-status]`),u=J(this,`[data-welcome-find]`);u.hidden=!(`geolocation`in navigator),u.addEventListener(`click`,()=>{l.textContent=`Finding where you are…`,navigator.geolocation.getCurrentPosition(({coords:e})=>{let r=n(t,e.latitude,e.longitude);r?o(r.id,`You're in ${r.short}. Change it any time at the top of the screen.`):l.textContent=`Your area isn't covered yet. Choose a network below, or ask for yours.`},e=>{l.textContent=e.code===e.PERMISSION_DENIED?`${M(navigator.userAgent)} Or choose your network below.`:`Couldn't get your location. Choose your network below.`},{maximumAge:0,timeout:15e3})})}#F(){return oe(this.#n,this.#t)}#I(){let e=de(this.#n,this.#t,[this.#n.from,this.#n.home],D().packs??{});if(e.settings!==this.#n&&(this.#n=e.settings,p(this.#n)),e.note){let t=J(this,`[data-commute-note]`);t.textContent=e.note,t.hidden=!1}return e.download}async#L(){let e=await h(this.#F());this.#e=e.timetables,this.#t=e.entries,this.#ee()}#R(t){let n=i(new Date),r=this.#n.from;if(r===`Your location`){let i=this.#X(W,this.#n.home,n);r=(t!==void 0&&i.find(e=>e.dep===t)||e(i,n.minutes,1)[0]||i.at(-1))?.walkStart?.to??r}this.#r={from:r,home:this.#n.home,date:n.date,boardedAt:n.minutes,...t===void 0?{}:{dep:t,onboard:!0}},this.#a=null,this.#h=null,this.#f=null,this.#g=``,this.#S=!1,this.#C=!1,A(this.#r);let a=this.#$(this.#r,this.#X(this.#r.from,this.#r.home,n));this.#T=ut(this.#T,{date:n.date,weekday:n.weekday,minutes:n.minutes,from:this.#r.from,to:this.#r.home,...a?{dep:a.journey.dep}:{}}),y(this.#T),this.#ee(),J(this,`[data-board]`).scrollIntoView({behavior:`smooth`,block:`nearest`})}#z(){this.#U(),this.#r=null,this.#h=null,this.#f=null,this.#S=!1,this.#C=!1,A(null),J(this,`[data-alarm]`).hidden=!0,J(this,`[data-arrived]`).hidden=!0,this.#ee()}#B=()=>{document.visibilityState===`visible`&&this.#p!==null&&this.#V()};#V(){navigator.wakeLock?.request(`screen`).then(e=>this.#m=e).catch(()=>{})}#H(){if(!navigator.geolocation)this.#g=`This phone's browser can't share its location.`,this.#ee();else{this.#V();try{this.#w??=new AudioContext}catch{}this.#n.alarm!==!1&&`Notification`in window&&Notification.permission==="default"&&Notification.requestPermission().catch(()=>{}),this.#g=`Waiting for your position…`,this.#p=navigator.geolocation.watchPosition(e=>this.#W({lat:e.coords.latitude,lon:e.coords.longitude}),e=>{this.#g=e.code===e.PERMISSION_DENIED?M(navigator.userAgent):`Can't get a position right now.`,e.code===e.PERMISSION_DENIED&&this.#U(!1),this.#ee()},{enableHighAccuracy:!0,maximumAge:1e4,timeout:3e4}),this.#ee()}}#U(e=!0){this.#p!==null&&navigator.geolocation.clearWatch(this.#p),this.#p=null,this.#m?.release().catch(()=>{}),this.#m=null,this.#h=null,this.#f=null,e&&(this.#g=``),this.isConnected&&this.#ee()}#W(e){let t=this.#r,n=i(new Date),r=t&&this.#Y(t.date,n);if(!t||!r)return;let a=this.#X(t.from,t.home,r.clock),s=this.#$(t,a)?.journey,c=s?L(s,e,r.now):null;if((!c||c.early>5)&&!t.onboard){let n=a.filter(e=>e.dep<=r.now&&r.now-e.dep<=180).map(t=>({j:t,l:L(t,e,r.now)})).filter(e=>e.l!==null&&e.l.early<=5).sort((e,t)=>e.l.delay-t.l.delay)[0];n&&(s=n.j,c=n.l,this.#r={...t,dep:n.j.dep},A(this.#r))}if(!c||!s){this.#h=null,this.#f=null,this.#g=s?.path?.some(e=>e.lat!==void 0)?`Not on the line of the ${o(s.dep)} yet.`:`This service's timetable has no map positions, so it can't be followed by GPS.`,this.#ee();return}this.#h={...c,dep:s.dep},this.#f=Date.now(),this.#g=``;let l=this.#n.alarmMinutes??3;this.#n.alarm!==!1&&!this.#S&&(c.minutesLeft<=l||c.kmToGo<2)&&(this.#S=!0,this.#G(t.home,Math.max(0,c.minutesLeft))),!this.#C&&c.kmToGo<.6&&c.minutesLeft<=2&&(this.#C=!0,this.#K(t.home)),this.#ee()}#G(e,t){let n=t>0?`${e} is next. About ${$(t)}.`:`${e} is next.`;J(this,`[data-alarm-text]`).textContent=n,J(this,`[data-alarm]`).hidden=!1,navigator.vibrate?.([500,200,500,200,900]);let r=this.#w;if(r&&(r.resume().catch(()=>{}),[0,.45,.9].forEach(e=>{let t=r.createOscillator(),n=r.createGain();t.frequency.value=880,n.gain.setValueAtTime(1e-4,r.currentTime+e),n.gain.exponentialRampToValueAtTime(.4,r.currentTime+e+.02),n.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+e+.35),t.connect(n).connect(r.destination),t.start(r.currentTime+e),t.stop(r.currentTime+e+.4)})),`Notification`in window&&Notification.permission===`granted`){let e={body:n,tag:`stop-alarm`,requireInteraction:!0},t=navigator.serviceWorker?.controller?navigator.serviceWorker.ready:null;(t?t.then(t=>t.showNotification(`Your stop is next`,e)):Promise.reject()).catch(()=>{try{new Notification(`Your stop is next`,e)}catch{}})}}#K(e){J(this,`[data-arrived-title]`).textContent=`Arrived at ${e}?`;let t=J(this,`[data-arrived-text]`),n=J(this,`[data-arrived-send]`),r=this.#n.contactTel?le(this.#n.contactTel,`Arrived at ${e} 🚆`):null;t.hidden=!r,n.hidden=!!r,r&&(t.href=r,t.innerHTML=O.message,t.append(`Text ${this.#n.contactName||`them`}: arrived`)),J(this,`[data-arrived]`).hidden=!1}async#q(e){try{navigator.share?await navigator.share({text:e}):await navigator.clipboard.writeText(e)}catch{}}async#J(){if(!this.#o){this.#s&&await this.#q(ue(this.#n.home,this.#s,i(new Date).minutes,this.#n.message,this.#n.contactName,ri(i(new Date),this.#b)));return}let{trip:e,est:t}=this.#o,{name:n,includeLink:r}=this.#n,a=r?N(document.baseURI,P(e,t,n)):void 0,o=r?ot(e.from,e.home,t,n):j(e.home,t,e.onboard,this.#n.message,this.#n.contactName),s=J(this,`[data-share-status]`),c=e=>{s.textContent=e,s.hidden=!1,window.setTimeout(()=>s.hidden=!0,6e3)};try{if(navigator.share){await navigator.share(a?{text:o,url:a}:{text:o});return}await navigator.clipboard.writeText(a?`${o}
${a}`:o),c(`Copied. Paste it into a message.`)}catch(e){if(e.name===`AbortError`)return;c(a?`${o} ${a}`:o)}}#Y(e,t){return e===t.date?{clock:t,now:t.minutes}:e===li(t.date,-1)&&t.minutes<=360?{clock:{date:e,weekday:(t.weekday+6)%7,minutes:t.minutes+1440},now:t.minutes+1440}:null}#X(e,t,n){return e===`Your location`?this.#v?nr(this.#e,this.#v.at,t,n):[]:s(this.#e,e,t,n)}#Z(){this.#y!==`finding`&&(`geolocation`in navigator?(this.#y=`finding`,this.#Q(),navigator.geolocation.getCurrentPosition(e=>{this.#v={at:{lat:e.coords.latitude,lon:e.coords.longitude},time:Date.now()},this.#y=`idle`,this.#ee()},e=>{this.#y=e.code===e.PERMISSION_DENIED?`refused`:`failed`,this.#ee()},{maximumAge:6e4,timeout:2e4})):(this.#y=`failed`,this.#Q()))}#Q(){let e=J(this,`[data-here-note]`),t=J(e,`[data-here-text]`),n=J(e,`[data-here-plan]`);if(n.hidden=!0,this.#n.from!==`Your location`){e.hidden=!0;return}let r=``;if(this.#y===`finding`)r=`Finding your location…`;else if(this.#y===`refused`)r=M(navigator.userAgent);else if(this.#y===`failed`)r=`Couldn't find your location. Try again, or choose a station.`;else if(this.#v){let e=tr(this.#e,this.#v.at);if(!e.stops.length&&e.nearest){let t=(e.nearest.metres/1e3).toFixed(1);r=`No stop within a ${Math.round(sn/80)+2} minute walk. The nearest is ${e.nearest.name}, ${t} km away.`,n.textContent=`Plan from ${e.nearest.name}`,n.dataset.station=e.nearest.name,n.hidden=!1}else e.stops.length&&(r=`From your location: walking to ${e.stops.slice(0,3).map(e=>`${e.name} (${e.minutes} min)`).join(`, `)}.`)}t.textContent=r,e.hidden=!r}#$(e,t){if(e.dep!==void 0){let n=t.find(t=>t.dep===e.dep);if(n){let t=e.onboard?0:Math.max(0,e.boardedAt-n.dep);return{journey:n,delay:t,eta:n.arr+t,boardedAt:e.boardedAt}}}return S(t,e.boardedAt)}#ee(){let t=i(new Date),{from:n,home:r}=this.#n,a=ae(this.#t.length?this.#t:this.#e.map(e=>e.entry),D().labels);if(this.#A.options=`geolocation`in navigator?[{name:W,group:`Near you`},...a]:a,this.#j.options=a,this.#de(t),this.#se(),n===`Your location`&&this.#y===`idle`&&(!this.#v||Date.now()-this.#v.time>3e5)&&this.#Z(),this.#Q(),this.#te(t),this.#b>0){this.#ne(t);return}let o=this.#X(n,r,t),s=this.#r,c=s&&this.#Y(s.date,t);s&&!c&&(this.#r=null,A(null));let l=this.#r&&c?this.#$(this.#r,this.#X(s.from,s.home,c.clock)):null;l&&this.#h&&this.#h.dep===l.journey.dep&&(l={...l,delay:this.#h.delay,eta:this.#h.eta});let u=this.#a===null?void 0:o.find(e=>e.dep===this.#a);this.#a!==null&&!u&&(this.#a=null);let d=e(o,t.minutes,1)[0];this.#E=en(this.#T,n,r,t);let f=o.find(e=>e.dep===this.#E),p=!this.#r&&!u&&f&&f.dep<=t.minutes&&t.minutes-f.dep<=90&&t.minutes<f.arr?f:void 0;this.#k=!!p,this.#re(t),this.#o=this.#r&&l?{trip:this.#r,est:l}:null,this.#ie(t,c?.now??t.minutes,l,u??p,d),this.#le(o,t.minutes,l?.journey),this.#ue(l,u??p,d)}#te(e){let t=J(this,`[data-day]`),n=ni(e);this.#b>=n.length&&(this.#b=0);let r=n.map(e=>e.date).join();t.dataset.days!==r&&(t.dataset.days=r,t.replaceChildren(...n.map(e=>new Option(e.label,String(e.offset))))),t.value=String(this.#b)}#ne(e){let{from:t,home:n}=this.#n,r=q(e,this.#b),i=ni(e)[this.#b].label,s=this.#X(t,n,r).filter(e=>e.dep>=0),c=this.#a===null?void 0:s.find(e=>e.dep===this.#a);this.#a!==null&&!c&&(this.#a=null);let l=c??s[0];this.#o=null,this.#k=!1;let u=J(this,`[data-board-title]`);for(let e of[`[data-chip]`,`[data-clear]`,`[data-track]`,`[data-live]`,`[data-updated]`])J(this,e).hidden=!0;J(this,`[data-eta]`).textContent=l?o(l.arr):`--:--`,J(this,`[data-eta-label]`).hidden=!l,J(this,`[data-eta-place]`).textContent=l?`at ${n}`:``,this.#d=null,this.#ae(),this.#oe(l);let d=!J(this,`[data-line]`).hidden;J(this,`[data-legs-extra]`).innerHTML=l?si(l,d):``;let f=J(this,`[data-assumption]`);l?(u.textContent=c?`${i}: the ${o(l.dep)} ${a(l.mode)}`:`${i}: first ${a(l.mode)} ${o(l.dep)}`,f.textContent=`${i}, the ${o(l.dep)} ${a(l.mode)} from ${t} is timetabled to reach ${n} at ${o(l.arr)}. `+(c?``:`Tap another service in Departures to plan it. `)+`Timetables can change, so check again on the day.`+X(l)+Z(l)):(u.textContent=`${i}: no services`,f.textContent=this.#e.length?`No services from ${t} to ${n} ${ri(e,this.#b)}.`:`Timetables are still loading.`),this.#le(s,null,void 0,i);let p=J(this,`[data-share]`);for(let e of[`[data-text]`,`[data-send]`,`[data-onboard]`,`[data-depart]`])J(this,e).hidden=!0;this.#s=l??null,p.hidden=!l}#re(e){let{from:t,home:n}=this.#n,r=`${t}|${n}|${e.date}|${this.#e.length}`;r!==this.#D&&this.#e.length&&(this.#D=r,nn(this.#e,t,n,e,14,()=>new Promise(e=>window.setTimeout(()=>e(this.#D===r&&this.isConnected),0))).then(e=>{if(!e)return;let t=on(e).slice(0,4),n=J(this,`[data-works]`);J(this,`[data-works-list]`).replaceChildren(...t.map(e=>Object.assign(document.createElement(`li`),{textContent:e.text}))),n.hidden=t.length===0}))}#ie(e,t,n,r,i){let s=this.#r,c=J(this,`[data-board-title]`),l=J(this,`[data-chip]`),u=J(this,`[data-legs-extra]`),d=J(this,`[data-assumption]`);J(this,`[data-clear]`).hidden=!(s&&n)||!!r;let f=J(this,`[data-track]`),p=J(this,`[data-live]`),m=this.#p!==null,h=!!n?.journey.path?.some(e=>e.lat!==void 0);f.hidden=!(s&&n&&!r&&(h||m)),f.textContent=m?`Stop following`:`Follow by GPS`,p.hidden=!(s&&n&&!r&&(m||this.#g)),p.textContent=this.#h?`Following by GPS, near ${this.#h.near}`:this.#g,l.hidden=!0,l.className=`chip`;let g=s&&n&&!r&&this.#h?.dep===n.journey.dep;J(this,`[data-updated]`).hidden=!(g&&this.#f);let _=(e,t,n,r,i)=>{J(this,`[data-eta]`).textContent=t===void 0?`--:--`:o(t),J(this,`[data-eta-label]`).hidden=t===void 0,J(this,`[data-eta-place]`).textContent=e?`at ${n}`:``;let a=r+new Date().getSeconds()/60;this.#d=t===void 0?null:Date.now()+(t-a)*6e4,this.#ae(),this.#oe(e,i&&{now:a,...i});let s=!J(this,`[data-line]`).hidden;u.innerHTML=e?si(e,s):``};if(r){let t=r.dep<e.minutes;c.textContent=this.#k?`On your usual ${o(r.dep)}?`:t?`If you're on the ${o(r.dep)}`:`If you catch the ${o(r.dep)}`,_(r,r.arr,this.#n.home,e.minutes),d.textContent=`The ${o(r.dep)} ${a(r.mode)} from ${this.#n.from} is timetabled to reach ${this.#n.home} at ${o(r.arr)}. This assumes it runs on time.`+X(r)+Z(r)}else if(s&&n){let e=n.journey;c.textContent=`On the ${o(e.dep)} ${a(e.mode)}`,l.hidden=!1;let r=this.#h&&this.#h.dep===e.dep;n.delay>0?(l.textContent=`${$(n.delay)} late`,l.classList.add(`chip--late`)):(l.textContent=`On time`,l.classList.add(`chip--ontime`)),_(e,n.eta,s.home,t,{delay:n.delay,gps:!!r});let i=`the ${o(e.dep)} ${a(e.mode)} from ${s.from}`;d.textContent=(r?`Following you by GPS on ${i}: from where you are, it's ${n.delay>0?`running ${$(n.delay)} late`:`on time`}. It's timetabled to reach ${s.home} at ${o(e.arr)}, so you should arrive at ${o(n.eta)}.`:s.onboard?`You said you're on ${i}, so it's taken to be running on time. It's timetabled to reach ${s.home} at ${o(e.arr)}.`:n.delay>0?`You pressed "Departing now" at ${o(n.boardedAt)}. The last service before then was ${i}, so we've assumed that's yours and it's running ${$(n.delay)} late. It's timetabled to reach ${s.home} at ${o(e.arr)}; add the delay and, all things being equal, you arrive at ${o(n.eta)}.`:`You're on ${i}, running on time. It's timetabled to reach ${s.home} at ${o(e.arr)}.`)+X(e,n.delay>0)+Z(e)+` On a different service? Tap it in Departures.`}else s&&!n?(c.textContent=`No service found`,_(void 0,void 0,s.home,e.minutes),d.textContent=`No service from ${s.from} to ${s.home} in the last three hours or later today.`,J(this,`[data-clear]`).hidden=!1):i?(c.textContent=`Next ${a(i.mode)} ${o(i.dep)}`,_(i,i.arr,this.#n.home,e.minutes),d.textContent=`The next service from ${this.#n.from} leaves at ${o(i.dep)} and is timetabled to reach ${this.#n.home} at ${o(i.arr)}. Press "Departing now" when you leave, or tap the service you're on.`+X(i)+Z(i)):(c.textContent=this.#X(this.#n.from,this.#n.home,e).length?`No more services today`:`No services today`,_(void 0,void 0,this.#n.home,e.minutes),d.textContent=this.#e.length?`No more services from ${this.#n.from} to ${this.#n.home} today.`:`Timetables are still loading.`)}#ae(){let e=J(this,`[data-countdown]`),t=J(this,`[data-seconds]`);if(this.#d===null)e.textContent=``,t.textContent=``;else{let n=Math.round((this.#d-Date.now())/1e3),r=Math.floor(n/60),i=String(n%60).padStart(2,`0`);e.textContent=n<=0?n>-1800?`due now`:`arrived`:r===0?`in ${n} s`:`in ${r<60?`${r} min`:`${Math.floor(r/60)} h ${r%60} min`}`,t.textContent=n>0&&r>0?` ${i} s`:``}let n=J(this,`[data-updated]`);!n.hidden&&this.#f&&(n.textContent=`Updated ${ci(this.#f)}`,n.classList.toggle(`updated--stale`,Date.now()-this.#f>6e4))}#oe(e,t){let n=J(this,`[data-line]`),r=e?sr(e,t?.now,t?.delay??0):null;if(n.hidden=!r,!r||!e){n.replaceChildren();return}let i=(e,t,n)=>{let r=document.createElement(e);return r.className=t,n!==void 0&&(r.textContent=n),r},a=r.rows.length-1,o=`${e.dep}|${e.arr}|${r.model.stops[0].name}|${r.model.stops[r.model.stops.length-1].name}`;o!==this.#x&&(this.#x=o,this.#_.clear());let s=(e,t)=>{let n=ur(e),r=i(`span`,`line-rail ${t}${n.double?` line-rail--double`:``}`);return r.setAttribute(`aria-hidden`,`true`),r.style.setProperty(`--seg-colour`,n.colour),r.style.setProperty(`--seg-width`,`${n.width}px`),r.style.setProperty(`--seg-image`,dr(n)),r.style.setProperty(`--seg-fill`,n.dashes.length?`transparent`:n.colour),r},c=e=>{let t=r.rows[e];return t?.type===`leg`?t.look:void 0},l=(e,t)=>{let n=i(`li`,`line-row line-row--${e.kind}`),r=i(`span`,`line-stop line-stop--${e.kind}${e.passed?` is-passed`:``}`);r.setAttribute(`aria-hidden`,`true`);let o=i(`span`,`line-name${e.kind===`end`?` line-end`:e.kind===`change`?` line-label`:``}`,e.name);n.append(r,o,i(`span`,`line-time`,e.time));let l=c(t-1),u=c(t+1);if(l&&n.append(s(l,`line-rail--in`)),u&&n.append(s(u,`line-rail--out`)),e.note){let t=i(`span`,`line-note`);if(e.spoken){let n=i(`span`,``,e.note);n.setAttribute(`aria-hidden`,`true`),t.append(n,i(`span`,`sr-only`,e.spoken))}else t.textContent=e.note;n.append(t)}return t===0&&n.classList.add(`line-row--first`),t===a&&n.classList.add(`line-row--last`),n},u=i(`ol`,`line-list`);u.setAttribute(`aria-label`,`Your trip`),r.rows.forEach((e,n)=>{if(e.type===`stop`){u.append(l(e,n));return}let a=i(`li`,`line-leg line-seg line-seg--${e.mode.toLowerCase()}`);a.style.setProperty(`--seg-colour`,ur(e.look).colour);let c=s(e.look,`line-rail--leg`),d=i(`span`,`line-mode`);d.innerHTML=E(e.look),d.append(i(`span`,``,e.label));let f=r.vehicle?.leg===n;if(e.stops.length){let t=i(`details`,`line-more`),r=i(`summary`,``);r.append(d);let s=i(`ol`,`line-list line-list--inner`);e.stops.forEach(e=>s.append(l(e,-1))),t.append(r,s);let u=`${o}|${n}`;t.open=this.#_.has(u),t.addEventListener(`toggle`,()=>{t.open?this.#_.add(u):this.#_.delete(u)}),a.append(c,t)}else a.append(c,d);if(f&&r.vehicle){let e=i(`span`,`line-train${t?.gps?` line-train--gps`:``}`);e.setAttribute(`aria-hidden`,`true`),e.style.setProperty(`--part`,`${(r.vehicle.part*100).toFixed(1)}%`),e.innerHTML=E(r.vehicle.mode),a.append(e)}u.append(a)});let d=i(`p`,`line-caption`),f=i(`span`,`line-modes`);f.setAttribute(`aria-hidden`,`true`),f.innerHTML=[e.mode,...C(e).flatMap(e=>e.walkFrom?[`WALK`,e.mode]:[e.mode])].map(E).join(``);let p=r.model.stops;d.append(f,i(`span`,`sr-only`,`${p[0].name} to ${p[p.length-1].name}: `),i(`span`,``,r.model.summary+(t?.gps?` (GPS)`:``))),n.replaceChildren(d,u)}#se(){let e=tt(this.#n.favourites),t={from:this.#n.from,to:this.#n.home},n=e=>{let t=document.createElement(`span`);return t.className=`sr-only`,t.textContent=e,t};J(this,`[data-fav-list]`).replaceChildren(...e.map(e=>{let r=document.createElement(`button`);r.type=`button`,r.className=`fav`,r.dataset.fav=``,r.dataset.from=e.from,r.dataset.to=e.to,r.setAttribute(`aria-pressed`,String(se([e],t)));let i=document.createElement(`span`);return i.className=`fav-arrow`,i.setAttribute(`aria-hidden`,`true`),i.textContent=`→`,r.append(e.from,i,n(` to `),e.to),r})),J(this,`[data-fav-save]`).setAttribute(`aria-pressed`,String(se(e,t)))}#ce(){let e={from:this.#n.from,to:this.#n.home},t=ce(this.#n.favourites,e),n=J(this,`[data-commute-note]`);t.full?(n.textContent=`You can keep 3 favourite trips. Remove one in Settings to save this one.`,n.hidden=!1):(n.hidden=!0,this.#n={...this.#n,favourites:t.list},p(this.#n),this.#se())}#le(e,t,n,r){J(this,`[data-dep-title]`).textContent=r?`${r}: departures to ${this.#n.home}`:`Departures to ${this.#n.home}`;let i=t??-1/0,s=J(this,`[data-upcoming]`),c=J(this,`template[data-row]`),l=e.filter(e=>e.dep>=0||i-e.dep<=oi),u=e=>{let t=document.createElement(`span`);return t.className=`sr-only`,t.textContent=e,t},d=-1;l.forEach((e,t)=>{e.dep<i&&(d=t)});let f=[],p=[],m=null;for(let[e,r]of l.entries()){t!==null&&!m&&r.dep>=i&&(m=document.createElement(`li`),m.className=`dep-now-line`,m.dataset.nowLine=``,m.textContent=`Now, ${o(i)}`,p.push(m));let s=c.content.firstElementChild.cloneNode(!0),l=J(s,`.dep`);l.dataset.dep=String(r.dep);let h=this.#a===r.dep||this.#a===null&&n?.dep===r.dep;l.setAttribute(`aria-pressed`,String(h)),r.dep<i&&l.classList.add(`dep-past`);let g=(e,t)=>{let n=document.createElement(`span`);n.className=`dep-label`,n.textContent=e;let r=document.createElement(`span`);return r.className=`dep-clock`,r.textContent=o(t),[n,` `,r]};J(s,`.dep-time`).append(...g(`Depart`,r.dep)),J(s,`.dep-arr`).append(u(`, `),...g(`Arrive`,r.arr));let _=J(s,`.dep-mid`),v=r.walkStart,y=r.dep-(v?.minutes??0),b=t===null?``:r.dep<i?`left ${$(i-r.dep)} ago`:v?y<=i?`leave now`:`leave in ${$(y-i)}`:`in ${$(r.dep-i)}`,x=C(r);if(_.innerHTML=[r.mode,...x.map(e=>e.mode)].map(E).join(``),this.#E===r.dep){let e=document.createElement(`span`);e.className=`dep-tag`,e.textContent=`your usual`,_.append(e)}let S=document.createElement(`span`);S.textContent=(v?`walk ${v.minutes} min to ${v.to}, then `:``)+`${$(r.arr-r.dep)}, ${x.length?`change at ${x.map(e=>e.station).join(`, `)}`:`direct`}`+(r.platform?`, platform ${r.platform}`:``)+(r.booking?`, book ahead`:``)+(r.temporary?`, changed timetable`:``);let w=document.createElement(`span`);w.className=`dep-note`,w.textContent=b,_.prepend(u(`, ${a(r.mode)}, `)),_.append(S,u(`, `),w),(e<d?f:p).push(s)}t!==null&&!m&&l.length&&(m=document.createElement(`li`),m.className=`dep-now-line`,m.dataset.nowLine=``,m.textContent=`Now, ${o(i)}`,p.push(m)),s.replaceChildren(...p);let h=`${this.#n.from}|${this.#n.home}`;h!==this.#O&&(this.#O=h,this.#c=!1);let g=J(this,`[data-earlier]`),_=J(this,`[data-earlier-list]`);_.replaceChildren(...this.#c?f:[]),g.hidden=f.length===0,_.hidden=!(this.#c&&f.length),g.setAttribute(`aria-expanded`,String(!_.hidden)),g.textContent=_.hidden?`Show ${f.length} earlier service${f.length===1?``:`s`}`:`Hide earlier services`,J(this,`[data-dep-panel]`).hidden=l.length===0;let v=J(this,`[data-empty]`);v.hidden=l.length>0,v.textContent=this.#e.length?`No services from ${this.#n.from} to ${this.#n.home} today.`:`Timetables are loading.`}#ue(e,t,n){let r=J(this,`[data-text]`),i=J(this,`[data-send]`),a=J(this,`[data-share]`),s=J(this,`[data-onboard]`),c=J(this,`[data-depart]`);for(let e of[r,i,a,s])e.hidden=!0;this.#s=null;let l=e=>{e&&(this.#s=e,a.hidden=!1)};c.hidden=!1,c.className=`act act--main`,c.disabled=!this.#e.length;let u=(e,t)=>{e&&(s.hidden=!1,s.dataset.dep=String(e.dep),s.textContent=`I'm on the ${o(e.dep)}`,s.className=t?`act act--main`:`act act--quiet`)};if(t)u(t,!0),l(t),c.className=`act act--quiet`;else if(this.#o&&e){c.hidden=!0;let{trip:e,est:t}=this.#o,n=this.#n.contactTel?le(this.#n.contactTel,this.#n.includeLink?`${j(e.home,t,e.onboard,this.#n.message,this.#n.contactName)}
${N(document.baseURI,P(e,t,this.#n.name))}`:j(e.home,t,e.onboard,this.#n.message,this.#n.contactName)):null;n?(r.href=n,r.innerHTML=O.message,r.append(`Text ${this.#n.contactName||`them`}: ETA ${o(t.eta)}`),r.hidden=!1,a.hidden=!1):(i.hidden=!1,i.innerHTML=O.share,i.append(`Send my ETA ${o(t.eta)}`))}else u(n,!1),l(n)}#de(e){let t=J(this,`[data-shared]`),n=this.#i,r=n&&this.#Y(n.date,e);if(!n||!r){n&&(this.#i=null,k(null)),t.hidden=!0;return}let i=this.#X(n.from,n.to,r.clock).find(e=>e.dep===n.dep),a=i?Math.max(0,n.boardedAt-i.dep):Math.max(0,n.boardedAt-n.dep),s=i?i.arr+a:n.eta,l=n.name??`They`;J(this,`[data-shared-title]`).textContent=n.name?`${n.name}'s trip`:`Shared trip`,J(this,`[data-shared-eta]`).textContent=o(s),J(this,`[data-shared-place]`).textContent=`at ${n.to} station`;let u=Math.round(s-r.now);J(this,`[data-shared-countdown]`).textContent=u>0?`in ${$(u)}`:u>-30?`should be there by now`:`arrived`,J(this,`[data-shared-detail]`).textContent=`${l} pressed "departing now" at ${o(n.boardedAt)} on the ${o(n.dep)} from ${n.from}`+(a>0?`, so it's taken to be running about ${$(a)} late`:`, on time`)+(i&&c(i)?`, ${c(i)}`:``)+`. All things being equal.`+(i?``:` (This is their app's estimate; your timetables aren't loaded yet.)`),t.hidden=!1}async#fe(){let e=J(this,`[data-offline]`);if(navigator.onLine){e.hidden=!0;return}let t=await v(),n=this.#e.length;e.textContent=n?`Offline. Using the ${n} timetable${n===1?``:`s`} saved on this phone (last checked ${Q(t)}).`:`Offline, and no timetables are saved yet. Open the app once with a connection.`,e.hidden=!1}async#pe(e){let t=e.timetables.length,n=await v();J(this,`[data-status]`).textContent=e.offline?`Offline: ${t} timetable${t===1?``:`s`} saved on this phone.`:`${t} timetable${t===1?``:`s`} on this phone`+(e.downloaded?`, ${e.downloaded} just updated`:`, all up to date`)+`. Checked ${Q(n)}.`}};function si(e,t=!1){let n=C(e),r=e=>e.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),i=[];if(t)return e.booking?`<span class="booking">Book this coach ahead: <a href="tel:1800800007">1800 800 007</a> (V/Line)</span>`:``;e.platform&&i.push(`<span class="platform">Platform ${r(e.platform)}</span>`);for(let e of n)i.push(e.walkFrom?`<span>walk ${e.walk} min from ${r(e.walkFrom)} to ${r(e.station)} for the ${o(e.dep)} ${r(a(e.mode))}</span>`:`<span>change at ${r(e.station)} for the ${o(e.dep)} ${r(a(e.mode))}</span>`);return e.booking&&i.push(`<span class="booking">Book this coach ahead: <a href="tel:1800800007">1800 800 007</a> (V/Line)</span>`),i.join(``)}function X(e,t=!1){let n=C(e);return n.length?` It's not direct: change `+n.map(e=>`at ${e.station} (due ${o(e.arr)}) to the ${o(e.dep)} ${a(e.mode)}${e.walkFrom?` (a ${e.walk} min walk from ${e.walkFrom})`:``}`).join(`, then `)+(t?`; we've assumed ${n.length>1?`they wait`:`it waits`} for you.`:`.`):``}function Z(e){return e.temporary?` This uses a changed timetable: ${e.source}.`:``}function ci(e){return new Date(e).toLocaleTimeString(`en-AU`,{timeZone:`Australia/Melbourne`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`})}function Q(e){return e?new Date(e).toLocaleString(`en-AU`,{timeZone:`Australia/Melbourne`,weekday:`short`,day:`numeric`,month:`short`,hour:`numeric`,minute:`2-digit`}):`never`}function li(e,t){let n=new Date(`${e}T12:00:00Z`);return n.setUTCDate(n.getUTCDate()+t),n.toISOString().slice(0,10)}function $(e){let t=Math.round(e);return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60?`${t%60} min`:``}`.trim()}customElements.get(Y.tagName)||customElements.define(Y.tagName,Y);export{Y as HomeComponent};