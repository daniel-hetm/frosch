(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function P(e,t,n){return Math.min(n,Math.max(t,e))}function F(e,t,n){return e+(t-e)*n}function St(e,t,n){let r=P((n-e)/(t-e),0,1);return r*r*(3-2*r)}function no(e,t){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}function i(e,t){return Math.hypot(t.x-e.x,t.z-e.z)}function a(e,t){let n=t.x*Math.cos(e.roll)-t.y*Math.sin(e.roll),r=t.x*Math.sin(e.roll)+t.y*Math.cos(e.roll),i=r*Math.cos(e.pitch)-t.z*Math.sin(e.pitch),a=r*Math.sin(e.pitch)+t.z*Math.cos(e.pitch);return{x:n*Math.cos(e.heading)+a*Math.sin(e.heading),y:i,z:-n*Math.sin(e.heading)+a*Math.cos(e.heading)}}function o(e,t){let n=a(e,t);return{x:e.x+n.x,y:e.y+n.y,z:e.z+n.z}}function s(e,t){let n={x:t.x-e.x,y:t.y-e.y,z:t.z-e.z},r=e=>e.x*n.x+e.y*n.y+e.z*n.z;return{x:r(a(e,{x:1,y:0,z:0})),y:r(a(e,{x:0,y:1,z:0})),z:r(a(e,{x:0,y:0,z:1}))}}var c=class{spec;constructor(e){this.spec=e}halfWidth(e){let t=Math.max(0,(e-.15)/.85),n=Math.max(0,(-e-.35)/.65);return this.spec.halfWidth*(1-t**2.8)*(1-.2*n*n)}deckHeight(e){let{decks:t}=this.spec;return(t.find(([,t])=>e<t)??t[t.length-1])[2]}sheer(e){return this.spec.halfLength*(e<0?.052:.04)*e*e}get counterTop(){return this.spec.paint+this.sheer(-1)}railHeight(e){let{rail:t,sternRise:n,bowRise:r}=this.spec;return t+n*St(0,.75,-e)+r*St(.4,1,e)}keelHeight(e){let t=Math.max(0,(e-.55)/.45);return this.spec.draft*(1.3*t*t-1)}point(e,t){let n=Math.min(1,1.12*Math.sin(Math.min(1,t*1.75)*Math.PI*.5)**.75),r=1-.22*Math.max(0,t-.6),i=this.keelHeight(e),a=F(i,this.railHeight(e),t),o=St(.4,1,-e),s=o>0?Math.min(1,Math.max(0,(a-i)/(this.spec.wing-i))):1,c=t*2*Math.max(0,e)**6*(this.spec.halfLength/15),l=Math.max(0,(-e-.8)/.2)**2*this.overhang(a);return{x:this.halfWidth(e)*n*r*F(1,s**1.6,o),y:a,z:e*this.spec.halfLength+c-l}}overhang(e){let{wing:t,halfWidth:n}=this.spec,r=Math.min(1,Math.max(0,(e-t)/(this.counterTop-t)));return .3*n*r**.75+.13*Math.max(0,e-this.counterTop)}},l=[`port`,`starboard`];function u(e,t){let n=n=>t.flatMap(([t,r,i,a])=>Array.from({length:a},(o,s)=>{let c=r+(i-r)*s/Math.max(a-1,1),l=c/e.spec.halfLength;return{x:n*(e.halfWidth(l)+1.7),y:t+e.sheer(l),z:c}}));return{port:n(1),starboard:n(-1)}}function d(){let e=new c({halfLength:20,halfWidth:5.4,draft:3.3,rail:5,sternRise:3,bowRise:2.2,wing:1.05,paint:3.3,decks:[[-1,-.36,6],[-.36,.62,4],[.62,.97,5.1]]});return{id:`frigate`,name:`Frigate`,hull:e,guns:u(e,[[2.3,-14.8,13.8,12]]),reload:7,shotDamage:5.5,health:190,topSpeed:10.6,agility:.72,upwind:.26,masts:[{z:10.4,top:33,radius:.46,nest:0,sails:[{kind:`square`,y:17.6,top:12.6,bottom:14,height:9},{kind:`square`,y:26,top:9.4,bottom:12,height:7.6},{kind:`square`,y:31,top:6,bottom:8.8,height:4.3}]},{z:0,top:41,radius:.55,nest:31.4,sails:[{kind:`square`,y:19.6,top:14,bottom:15.6,height:11},{kind:`square`,y:30,top:10.4,bottom:13.4,height:9.4},{kind:`square`,y:36.6,top:6.6,bottom:9.8,height:5.4}]},{z:-11,top:30,radius:.4,nest:0,sails:[{kind:`gaff`,y:11.4,boom:10.4,gaff:6.6,height:6.6},{kind:`square`,y:24,top:8,bottom:10,height:5.6},{kind:`square`,y:28.4,top:5.6,bottom:7.6,height:3.8}]}],bowsprit:{from:[0,6.6,17.6],to:[0,13,33]},jib:{head:[0,27.6,15.4],tack:[0,12.4,31.6],clew:[0,9.6,16.5]},wheel:[0,7.3,-13]}}function f(){let e=new c({halfLength:27,halfWidth:7.1,draft:4.4,rail:8.4,sternRise:4,bowRise:2.7,wing:1.35,paint:3.8,decks:[[-1,-.38,9.7],[-.38,.64,7.2],[.64,.97,8.7]]});return{id:`manowar`,name:`Man-of-war`,hull:e,guns:u(e,[[2.4,-20.4,17.3,14],[5.15,-18.95,18.75,14]]),reload:10,shotDamage:5,health:390,topSpeed:8.8,agility:.48,upwind:.24,masts:[{z:14,top:43,radius:.6,nest:0,sails:[{kind:`square`,y:23.6,top:17,bottom:19,height:11.6},{kind:`square`,y:34.6,top:12.8,bottom:16.2,height:10},{kind:`square`,y:41,top:8.4,bottom:12,height:5.7}]},{z:0,top:52.8,radius:.72,nest:40.6,sails:[{kind:`square`,y:26,top:19,bottom:21,height:14},{kind:`square`,y:39,top:14,bottom:18,height:12},{kind:`square`,y:47.4,top:9,bottom:13,height:7.4}]},{z:-15,top:39,radius:.52,nest:0,sails:[{kind:`gaff`,y:16.6,boom:14,gaff:9,height:8.4},{kind:`square`,y:32,top:10.6,bottom:13,height:7.2},{kind:`square`,y:37.4,top:7,bottom:10,height:4.8}]}],bowsprit:{from:[0,10.4,23.8],to:[0,18.4,43]},jib:{head:[0,36.7,20.4],tack:[0,17.6,41.4],clew:[0,13.8,21.1]},wheel:[0,11,-17.6]}}function p(e,{length:t,size:n,oldDeck:r,deck:i}){let a=e=>Math.round(e*100)/100,o=e=>a(i+(e-r)*n),[s]=e.masts,c=([e,r,i],c=0)=>[e,o(r),a((e=>a(s.z*t+(e-s.z)*n))(i)+c)],l=n<1?.45:0;return{masts:e.masts.map(e=>({z:a(e.z*t),top:o(e.top),radius:a(e.radius*n),nest:e.nest&&o(e.nest),sails:e.sails.map(e=>e.kind===`square`?{...e,y:o(e.y),top:a(e.top*n),bottom:a(e.bottom*n),height:a(e.height*n)}:{...e,y:o(e.y),boom:a(e.boom*n),gaff:a(e.gaff*n),height:a(e.height*n)})})),bowsprit:{from:c(e.bowsprit.from),to:c(e.bowsprit.to)},jib:{head:c(e.jib.head,l),tack:c(e.jib.tack),clew:c(e.jib.clew,l)}}}var m=[`cutter`,`corvette`,`sloop`,`frigate`,`heavy`,`razee`,`manowar`],h={cutter:function(){let e=new c({halfLength:8.5,halfWidth:2.5,draft:1.6,rail:2.42,sternRise:.75,bowRise:.7,wing:.45,paint:1.25,decks:[[-1,-.42,1.9],[-.42,.97,1.1]]});return{id:`cutter`,name:`Cutter`,hull:e,guns:u(e,[[1.8,3.4,3.4,1]]),reload:3.2,shotDamage:13,health:55,topSpeed:14,agility:1.6,upwind:.4,masts:[{z:1.4,top:17.9,radius:.27,nest:0,sails:[{kind:`gaff`,y:4.3,boom:8.6,gaff:5.4,height:7.2},{kind:`square`,y:15.2,top:4.8,bottom:6.6,height:3.5}]}],bowsprit:{from:[0,2.8,7.4],to:[0,4.6,14.4]},jib:{head:[0,12.7,4.8],tack:[0,4.3,13.4],clew:[0,3.5,3.4]},wheel:[0,3.2,-5.2]}}(),trader:function(){let e=new c({halfLength:13,halfWidth:4.7,draft:2.8,rail:4.4,sternRise:2.3,bowRise:1.5,wing:.95,paint:2.65,decks:[[-1,-.5,5.4],[-.5,.62,2.9],[.62,.97,3.9]]});return{id:`trader`,name:`Merchantman`,hull:e,guns:u(e,[[3.55,-2.4,2.8,2]]),reload:7,shotDamage:5,health:90,topSpeed:7.7,agility:.8,upwind:.26,masts:[{z:5.6,top:22,radius:.36,nest:0,sails:[{kind:`square`,y:13.4,top:10.4,bottom:11.6,height:7},{kind:`square`,y:19.2,top:7,bottom:9.8,height:5}]},{z:-4.2,top:24.5,radius:.4,nest:20.2,sails:[{kind:`gaff`,y:8.6,boom:8.6,gaff:5.6,height:5.6},{kind:`square`,y:19.4,top:7.6,bottom:9.6,height:5}]}],bowsprit:{from:[0,5,11.4],to:[0,9.6,22]},jib:{head:[0,17,9.9],tack:[0,9,20.8],clew:[0,6.8,10.7]},wheel:[0,6.7,-8.6]}}(),corvette:function(){let e=new c({halfLength:15,halfWidth:4.2,draft:2.6,rail:3.7,sternRise:2,bowRise:1.7,wing:.8,paint:1.7,decks:[[-1,-.36,3.9],[-.36,.62,1.9],[.62,.97,2.9]]});return{id:`corvette`,name:`Corvette`,hull:e,guns:u(e,[[2.6,-4.6,8,4]]),reload:4.2,shotDamage:7.5,health:110,topSpeed:11.6,agility:1,upwind:.28,masts:[{z:7.6,top:23,radius:.36,nest:0,sails:[{kind:`square`,y:12.8,top:9.8,bottom:11,height:6.6},{kind:`square`,y:19.4,top:7.2,bottom:9.4,height:5.8}]},{z:0,top:30.4,radius:.44,nest:23.4,sails:[{kind:`square`,y:14.6,top:11.2,bottom:12.6,height:8.4},{kind:`square`,y:22.2,top:8.2,bottom:10.8,height:6.7},{kind:`square`,y:26.8,top:5.2,bottom:7.6,height:3.7}]},{z:-8.2,top:21,radius:.32,nest:0,sails:[{kind:`square`,y:13.2,top:7.4,bottom:8.6,height:5.4},{kind:`square`,y:18.6,top:5.6,bottom:7.4,height:4.7}]}],bowsprit:{from:[0,4.6,13.2],to:[0,9.6,25.5]},jib:{head:[0,17.2,12.3],tack:[0,9,24.2],clew:[0,6.6,12.4]},wheel:[0,5.2,-9.6]}}(),sloop:function(){let e=new c({halfLength:17.4,halfWidth:4.75,draft:2.95,rail:4.3,sternRise:2.5,bowRise:1.95,wing:.92,paint:2.95,decks:[[-1,-.36,5],[-.36,.62,3.2],[.62,.97,4.2]]});return{id:`sloop`,name:`Sloop-of-war`,hull:e,guns:u(e,[[2.05,-12.2,11.2,8]]),reload:5.6,shotDamage:6.4,health:145,topSpeed:11.1,agility:.86,upwind:.27,...p(d(),{length:.87,size:.86,oldDeck:4,deck:3.2}),wheel:[0,6.3,-11.2]}}(),frigate:d(),heavy:function(){let e=new c({halfLength:23.6,halfWidth:6,draft:3.7,rail:5.6,sternRise:3.3,bowRise:2.35,wing:1.15,paint:3.45,decks:[[-1,-.36,6.7],[-.36,.62,4.5],[.62,.97,5.7]]});return{id:`heavy`,name:`Heavy frigate`,hull:e,guns:u(e,[[2.35,-18.2,16.8,17]]),reload:7.8,shotDamage:5.3,health:245,topSpeed:10.2,agility:.64,upwind:.255,...p(d(),{length:1.18,size:1.12,oldDeck:4,deck:4.5}),wheel:[0,8,-15.4]}}(),razee:function(){let e=new c({halfLength:25,halfWidth:6.55,draft:4.05,rail:7.7,sternRise:3.6,bowRise:2.5,wing:1.25,paint:3.65,decks:[[-1,-.38,8.8],[-.38,.64,6.5],[.64,.97,7.9]]});return{id:`razee`,name:`Razee`,hull:e,guns:u(e,[[2.35,-18.6,16.2,12],[5,-16.6,14,10]]),reload:8.9,shotDamage:5.1,health:300,topSpeed:9.6,agility:.56,upwind:.25,...p(f(),{length:.925,size:.92,oldDeck:7.2,deck:6.5}),wheel:[0,10.1,-16.3]}}(),manowar:f(),battleship:function(){let e=new c({halfLength:34,halfWidth:8.9,draft:5.6,rail:11.5,sternRise:6,bowRise:3.4,wing:1.65,paint:4,decks:[[-1,-.7,15.6],[-.7,-.38,12.9],[-.38,.64,10.2],[.64,.97,12]]}),t=p(f(),{length:1.26,size:1.24,oldDeck:7.2,deck:10.2});for(let e of t.masts){let t=e.sails[e.sails.length-1];e.top+=6.4,e.sails.push({kind:`square`,y:t.y+5.6,top:t.top*.68,bottom:t.top*.95,height:4.7})}return{id:`battleship`,name:`Battleship`,hull:e,guns:u(e,[[2.5,-26,22.2,17],[5.35,-24.5,20.7,17],[8.2,-25.2,18.4,16]]),reload:11,shotDamage:5.4,health:1250,topSpeed:8.2,agility:.44,upwind:.22,...t,wheel:[0,14.2,-20.5]}}(),leviathan:function(){let e=new c({halfLength:56,halfWidth:15,draft:9.5,rail:32,sternRise:15,bowRise:9,wing:2.8,paint:6.2,decks:[[-1,-.78,44],[-.78,-.56,39.6],[-.56,-.34,35],[-.34,.6,30.4],[.6,.78,34],[.78,.97,38]]}),t=p(f(),{length:2.05,size:1.75,oldDeck:7.2,deck:30.4}),[n,r,i]=t.masts,a=(e,t)=>({...e,z:t,sails:e.sails.map(e=>({...e}))}),o=[a(n,n.z),a(n,13),a(r,-3),a(n,-20),a(i,-37)];o[1].top+=6;for(let e of o){for(let t=0;t<2;t++){let t=e.sails[e.sails.length-1];e.sails.push({kind:`square`,y:t.y+8.2,top:t.top*.76,bottom:t.top*.97,height:7})}e.top=Math.max(...e.sails.map(e=>e.y))+7}return o[2].top+=7,{id:`leviathan`,name:`Leviathan`,hull:e,guns:u(e,Array.from({length:10},(e,t)=>[2.9+t*2.75,-41+t%2*1.6,33+t%2*1.6,20])),reload:15,shotDamage:4,health:6e3,upwind:.2,topSpeed:13,agility:.4,masts:o,bowsprit:t.bowsprit,jib:t.jib,wheel:[0,40.9,-38]}}()},g=[`red`,`blue`,`green`,`yellow`],_=Object.keys(h);function v(e,t){return e!==t&&(e.team===null||e.team!==t.team)}function y(e){return e.some(t=>e.some(e=>v(t,e)))}function b(e){let t=({team:e})=>e?g.indexOf(e):g.length;return[...e].sort((e,n)=>t(e)-t(n)).map((e,t,{length:n})=>({contender:e,angle:t/n*Math.PI*2}))}var x=class{scores=new Map;over=!1;shipOf(e){for(let[t,{contender:n}]of this.scores)if(n.seat===e)return t;return null}get log(){return[...this.scores].map(([e,{sunk:t,lostAt:n}])=>[e,t,n])}catchUp(e){for(let[t,n,r]of e){let e=this.scores.get(t);e&&Object.assign(e,{sunk:n,lostAt:r})}}enlist(e,t){this.scores.set(e,{contender:t,sunk:0,lostAt:null})}contender(e){return this.scores.get(e)?.contender??null}areEnemies(e,t){let[n,r]=[this.contender(e),this.contender(t)];return n!==null&&r!==null&&v(n,r)}record(e,t){for(let n of e){if(n.type!==`sunk`)continue;let e=this.scores.get(n.shipId);e&&(e.lostAt=t);let r=n.byId===null?void 0:this.scores.get(n.byId);r&&r.sunk++}return this.over||y(this.afloat)?!1:this.over=!0}get afloat(){return[...this.scores.values()].filter(({lostAt:e})=>e===null).map(({contender:e})=>e)}hasWon(e){return this.over&&this.afloat.some(t=>!v(e,t))}get standings(){let e=({contender:e,lostAt:t})=>(this.hasWon(e)?1e9:0)+(t??1e8);return[...this.scores.values()].sort((t,n)=>e(n)-e(t)||n.sunk-t.sunk)}},S=[`hull`,`band`,`trim`],C=[`sail`,`stripe`],w=[`vertical`,`horizontal`,`diagonal`,`checkers`,`quarters`,`diamonds`,`plain`],T=15e5,E=/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/;function D(e){let{colors:t,pattern:n,flag:r,layers:i}=e??{},a={colors:{}};w.includes(n)&&(a.pattern=n);for(let e of[...S,...C]){let n=t?.[e];typeof n==`string`&&/^#[0-9a-f]{6}$/i.test(n)&&(a.colors[e]=n)}let o=r??i?.flag;return typeof o==`string`&&o.length<T&&E.test(o)&&(a.flag=o),a}var O=9.81,k=78,A=.16,j=.36,ee=3,M=.2,te=3,ne=.6,re=1.2,ie=[.1,.026],ae=.045,oe={port:Math.PI/2,starboard:-Math.PI/2};function se(e){return oe[e]}function ce(e,t){let n=no(e.pose.heading,Math.atan2(t.x-e.pose.x,t.z-e.pose.z)),r=`port`,a=1/0;for(let t of l){if(e.type.guns[t].length===0)continue;let i=Math.abs(no(oe[t],n));i<a&&(r=t,a=i)}return{side:r,offAxis:a,distance:i(e.pose,t)}}function N(e,t,n){if(e.type.guns[t].length===0||e.reload[t]>0)return!1;let r=Math.atan2(n.x-e.pose.x,n.z-e.pose.z);return Math.abs(no(e.pose.heading+oe[t],r))<.6&&i(e.pose,n)<330}function le(e,{side:t,turn:n,range:r},i){let{pose:a}=e,s=F(ie[0],ie[1],St(0,1,e.steadiness)),c=a.roll*(t===`port`?1:-1)*ae,l=P(r,30,330),u=2*k**2*Math.sqrt(1-(O*l/k**2)**2)/O;return e.type.guns[t].map((r,d)=>{let f=e.id*131+e.volleys*977+d,p=a.heading+oe[t]+P(n,-.6,ne)+(de(f,1)-.5)*s,m=P(l+(c+(de(f,2)-.5)*s*.55)*u,15,330*1.1),h=o(a,r),[g,_]=[h.x+Math.sin(p)*m,h.z+Math.cos(p)*m];return{x:g,y:i.levelAt(g,_),z:_}})}function ue(e,t){let n=k**2,r=n*n-O*(O*e*e+2*t*n);return Math.atan((n-Math.sqrt(Math.max(0,r)))/(O*e))}function de(e,t){let n=Math.imul(e^t*7919,374761393);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}var fe=class{balls=[];shots=[];random;constructor(e){this.random=e}fire(e,t,n,r,a,o=null){let s=e.type.guns[t];if(!e.alive||s.length===0||e.reload[t]>0)return;if(e.reload[t]=e.type.reload,e.sinceFired=0,e.volleys++,n){let r=Math.atan2(n.pose.x-e.pose.x,n.pose.z-e.pose.z);(Math.abs(no(e.pose.heading+oe[t],r))>.6||i(e.pose,n.pose)>330)&&(n=null)}let c=Math.min(M*s.length,ee),l=s.map((e,t)=>t);for(let e=l.length-1;e>0;e--){let t=Math.floor(this.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}s.forEach((i,u)=>this.shots.push({delay:c*function(e){return-Math.log(1-e*(1-Math.exp(-3)))/te}((l[u]+this.random())/s.length),ship:e,gun:i,side:t,target:n,aim:r,spread:a,point:o?.[u]??null,volley:s.length}))}update(e,t,n,r,i,a){this.shots=this.shots.filter(t=>(t.delay-=e,t.delay>0||(this.shoot(t,i),!1))),this.balls=this.balls.filter(o=>this.fly(o,e,t,n,r,i,a))}aimPoint(e,t){let{masts:n,hull:r}=e.type,i=n.filter((t,n)=>!e.masts[n].fallen);if(t===`rig`&&i.length>0){let e=i[Math.floor(this.random()*i.length)];return{along:e.z,height:e.top*.45}}return{along:(this.random()-.5)*r.spec.halfLength*1.1,height:r.spec.rail*.35}}shoot({ship:e,gun:t,side:n,target:r,aim:a,point:s,spread:c,volley:l},u){let d=o(e.pose,t),f=e.pose.heading+oe[n],p=.1;if(s){let[e,t]=[s.x-d.x,s.z-d.z];f+=P(no(f,Math.atan2(e,t)),-.78,ne*1.3),p=ue(Math.hypot(e,t),s.y-d.y)}else if(r){let{pose:e,speed:t,course:n,drift:o}=r,s=i(d,e)/k,{along:c,height:l}=this.aimPoint(r,a),u=e.x+(Math.sin(n)*t+o.x)*s+Math.sin(e.heading)*c-d.x,m=e.z+(Math.cos(n)*t+o.z)*s+Math.cos(e.heading)*c-d.z,h=Math.hypot(u,m);f+=P(no(f,Math.atan2(u,m)),-.6,ne);let g=O*h/k**2;p=.5*Math.asin(Math.min(1,g))+Math.atan((e.y+l-d.y)/h)}s||(f+=(this.random()-.5)*c,p+=(this.random()-.5)*c*.55);let m={x:Math.sin(f)*Math.cos(p),y:Math.sin(p),z:Math.cos(f)*Math.cos(p)};this.launch(e,d,m,n,l),u.push({type:`shot`,at:d,direction:m,volley:l,byId:e.id})}launch(e,t,n,r,i){this.balls.push({position:{...t},velocity:{x:n.x*k,y:n.y*k,z:n.z*k},owner:e,passed:[]}),e.kick(Math.sin(oe[r])*.14/i)}repeat(e,t,n,r){let i=no(e.pose.heading,Math.atan2(n.x,n.z))>0?`port`:`starboard`;this.launch(e,t,n,i,r)}coast(e,t){this.balls=this.balls.filter(({position:n,velocity:r})=>(r.y-=O*e,n.x+=r.x*e,n.y+=r.y*e,n.z+=r.z*e,n.y>t.levelAt(n.x,n.z)-3))}land(e){let t=({position:t})=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),[n]=[...this.balls].sort((e,n)=>t(e)-t(n));n&&t(n)<12&&this.balls.splice(this.balls.indexOf(n),1)}fly(e,t,n,r,a,o,s){let{position:c,velocity:l}=e;for(let u=0;u<3;u++){l.y-=O*t/3,c.x+=l.x*t/3,c.y+=l.y*t/3,c.z+=l.z*t/3;for(let t of n)if(t.alive&&s(e.owner,t)&&!(i(t.pose,c)>t.type.hull.spec.halfLength*1.8)&&this.strike(e,t,o))return!1;let u=a.heightAt(c.x,c.z);if(c.y<20&&c.y<r.heightAt(c.x,c.z))return u<0&&o.push({type:`splash`,at:{...c}}),!1;if(c.y<u)return o.push({type:`landHit`,at:{...c}}),!1}return!0}strike(e,t,n){let{hull:r,masts:i}=t.type,a=s(t.pose,e.position),o={...e.position},c={...e.velocity},l=a.z/r.spec.halfLength;if(Math.abs(l)<=1&&Math.abs(a.x)<=r.halfWidth(l)+.2&&a.y>-2&&a.y<r.railHeight(l)+.4)return t.damage(e.owner.type.shotDamage),t.kick(Math.sign(a.x)*.05),n.push({type:`hit`,at:o,velocity:c,shipId:t.id,byId:e.owner.id}),t.alive||(e.owner.sunkShips++,n.push({type:`sunk`,shipId:t.id,byId:e.owner.id})),!0;let u=i[0].top/23;for(let s=0;s<i.length;s++){let d=i[s];if(t.masts[s].fallen||a.y<r.deckHeight(l)+2||a.y>d.top)continue;let f=`${t.id}:${s}`;if(!(e.passed.includes(f)||Math.abs(a.x)>3*u||Math.abs(a.z-d.z)>3.4*u)){if(e.passed.push(f),t.damageCanvas(s,A/u),Math.abs(a.z-d.z)>.9*u)n.push({type:`sailHit`,at:o,velocity:c,shipId:t.id,byId:e.owner.id});else return n.push({type:`mastHit`,at:o,velocity:c,shipId:t.id,byId:e.owner.id}),t.damageMast(s,j/u,-Math.sign(a.x)||1)&&n.push({type:`mastDown`,at:o,shipId:t.id}),!0}}return!1}},e=[{x:900,z:750,radius:600,peak:150,seed:1,name:`Parrot Island`,needles:!0},{x:-1650,z:-850,radius:700,peak:220,seed:3,name:`Rum Island`,needles:!0},{x:-850,z:2150,radius:500,peak:120,seed:5,name:`Anchor Island`},{x:2e3,z:-1500,radius:650,peak:180,seed:6,name:`Serpent Island`,needles:!0},{x:-2500,z:900,radius:480,peak:90,seed:2,name:`Turtle Island`},{x:150,z:1500,radius:110,peak:24,seed:4,name:`Gull Rock`},{x:2300,z:500,radius:170,peak:34,seed:7,name:`Coral Key`,needles:!0},{x:1550,z:1650,radius:80,peak:16,seed:8},{x:500,z:-90,radius:60,peak:10,seed:9},{x:-650,z:-200,radius:90,peak:20,seed:10},{x:-2600,z:-2150,radius:170,peak:38,seed:11,name:`Skull Cay`},{x:-900,z:-1800,radius:60,peak:12,seed:12},{x:-1650,z:2650,radius:85,peak:18,seed:13},{x:-150,z:2700,radius:60,peak:9,seed:14},{x:2950,z:-700,radius:95,peak:26,seed:15},{x:1e3,z:-2100,radius:70,peak:14,seed:16},{x:-3e3,z:1750,radius:75,peak:15,seed:17},{x:-1750,z:350,radius:65,peak:11,seed:18},{x:2e3,z:2450,radius:460,peak:130,seed:19,name:`Mango Island`,needles:!0}],t=[[`Parrot Bay`,0,`haven`],[`Rum Cove`,1,`trade`],[`Old Anchor`,2,`trade`],[`Fort Serpent`,3,`navy`,!0],[`Turtle Harbour`,4,`trade`,!0],[`Mango Bay`,18,`trade`],[`Gull Landing`,5,`trade`],[`Sugar Bay`,1,`trade`,!0],[`Smugglers' Rest`,6,`haven`],[`Skull Cove`,10,`haven`]],pe={open:{name:`Open sea`,islands:[],harbours:[],chart:2400,start:300},cays:{name:`Small islands`,islands:[{x:30,z:-20,radius:60,peak:16,seed:21},{x:-330,z:150,radius:50,peak:11,seed:22},{x:230,z:330,radius:45,peak:9,seed:23},{x:650,z:-130,radius:85,peak:24,seed:24},{x:130,z:-640,radius:70,peak:18,seed:25},{x:-620,z:-430,radius:95,peak:28,seed:26},{x:-330,z:760,radius:80,peak:20,seed:27}],harbours:[],chart:2400,start:420},lake:{name:`Lake`,islands:[],harbours:[],shore:{inner:650,outer:1250,peak:170,seed:31},chart:3e3,start:300},whirlpool:{name:`Whirlpool`,islands:[],harbours:[],whirlpool:!0,depth:260,chart:2400,start:360}},me=Object.keys(pe),he={caribbean:{name:`Caribbean`,islands:e,harbours:t,chart:7e3},...pe},ge=[`calm`,`breeze`,`gale`,`strongGale`,`storm`],_e={calm:`Calm`,breeze:`Breeze`,gale:`Gale`,strongGale:`Strong gale`,storm:`Storm`},ve=[.25,.7,1.6,2.4,3.6],ye={morning:7,day:11,sunset:18,night:23},be={morning:`Morning`,day:`Day`,sunset:`Sunset`,night:`Night`},xe=1440,Se=9,I=240,Ce=[.08,.22,.36,.2,.14];function we(e){if(e<1)return ge.indexOf(`gale`);let t=function(e){let t=Math.imul(e^0x5bd1e995,374761393);return(((t=Math.imul(t^t>>>13,0x4bf19f61))^t>>>16)>>>0)/4294967296}(e),n=Ce.findIndex(e=>(t-=e)<0);return n<0?ge.length-1:n}function Te(e,t){let n=Math.min(e.length-2,Math.floor(t));return F(e[n],e[n+1],t-n)}function L(e){return Te(ve,e)}var Ee=[`id`,`x`,`z`,`heading`,`course`,`speed`,`turnSpeed`,`sail`,`rudder`,`health`,`sinking`,`port`,`starboard`,`volleys`,`wantedSail`,`wantedRudder`];function R(e){let t=e.type===`state`?{...e,ships:e.ships.map(e=>[...Ee.map(t=>e[t]),...e.masts])}:e;return JSON.stringify(t,(e,t)=>typeof t==`number`&&!Number.isInteger(t)?Math.round(t*1e4)/1e4:t)}var z=class extends Error{};function et(e){if(typeof e!=`object`||!e||Array.isArray(e))throw new z;return e}function tt(e){if(typeof e!=`number`||!Number.isFinite(e)||Math.abs(e)>1e9)throw new z;return e}function nt(e,t){if(typeof e!=`string`||e.length>t)throw new z;return e}function rt(e,t){if(!t.includes(e))throw new z;return e}function it(e,t){if(!Array.isArray(e)||e.length>t)throw new z;return e}function at(e){return e.replace(/[\p{C}\p{Z}]+/gu,` `).trim().slice(0,20).trim()||`Nameless`}var ot=4e5,st=[384,256];function ct(e){let t=D(typeof e==`object`?e:null);if(!t.flag)return t;let n=atob(t.flag.slice(t.flag.indexOf(`,`)+1,t.flag.indexOf(`,`)+33)),r=[16,20].map(e=>[0,1,2,3].reduce((t,r)=>t*256+(n.charCodeAt(e+r)||0),0));return(t.flag.length>ot||r.some((e,t)=>e!==st[t]))&&delete t.flag,t}var lt=e=>rt(e,_),ut=e=>rt(e,[...g,null]);function dt(e){let{sail:t,rudder:n,fire:r,aim:i,aiming:a}=et(e);return{sail:P(tt(t),0,1),rudder:P(tt(n),-1,1),fire:rt(r,[...l,`nearest`,null]),aim:rt(i,[`hull`,`rig`]),aiming:a?ft(et(a)):null}}function ft({side:e,turn:t,range:n}){return{side:rt(e,l),turn:P(tt(t),-ne,ne),range:P(tt(n),30,330)}}function pt(e){let{name:t,ship:n,team:r,human:i,seat:a,ready:o}=et(e);return{name:at(nt(t,200)),ship:lt(n),team:ut(r),human:i===!0,...a===void 0?{}:{seat:tt(a)},ready:o===!0}}function mt(e){let{map:t,weather:n,time:r,contenders:i}=et(e);return{map:rt(t,me),weather:rt(n,ge),time:rt(r,Object.keys(ye)),contenders:it(i,9).map(pt)}}function ht(e){let t=it(e,Ee.length+6).map(tt);if(t.length<Ee.length)throw new z;return{...Object.fromEntries(Ee.map((e,n)=>[e,t[n]])),masts:t.slice(Ee.length)}}var gt=[`at`,`direction`,`velocity`],_t=[`shipId`,`byId`,`volley`],vt={shot:[`at`,`direction`,`volley`,`byId`],hit:[`at`,`velocity`,`shipId`,`byId`],sailHit:[`at`,`velocity`,`shipId`,`byId`],mastHit:[`at`,`velocity`,`shipId`,`byId`],mastDown:[`at`,`shipId`],splash:[`at`],landHit:[`at`],sunk:[`shipId`,`byId`],arenaOver:[]};function yt(e){let t=et(e),n=Object.hasOwn(vt,String(t.type))?vt[t.type]:null;if(!n)throw new z;let r={type:t.type};for(let e of n)if(gt.includes(e)){let{x:n,y:i,z:a}=et(t[e]);r[e]={x:tt(n),y:tt(i),z:tt(a)}}else _t.includes(e)&&(r[e]=e===`byId`&&t[e]===null?null:tt(t[e]));return r}function bt(e){try{return e()}catch{return null}}var xt=`wss://pirate-signaling.daniel-hetm.workers.dev`,n=!!xt&&`RTCPeerConnection`in window,Ct=[{urls:`stun:stun.cloudflare.com:3478`}],wt=15e3,Tt=2e6,Et=1e5,en=`No direct connection to the host is possible. Another network may help, or let someone else host.`,tn=class{onMessage=()=>{};onClose=()=>{};peer=new RTCPeerConnection({iceServers:Ct});careful;fast;pieces=``;closed=!1;early=[];signal;constructor(e,t){this.signal=e;let{peer:n}=this;this.careful=n.createDataChannel(`careful`,{negotiated:!0,id:0}),this.fast=n.createDataChannel(`fast`,{negotiated:!0,id:1,ordered:!1,maxRetransmits:0}),n.onicecandidate=({candidate:t})=>t&&e({candidate:t.toJSON()}),n.onconnectionstatechange=()=>{(n.connectionState===`failed`||n.connectionState===`closed`)&&this.close()},this.careful.onopen=t,this.careful.onclose=()=>this.close(),this.careful.onmessage=({data:e})=>{if(typeof e!=`string`||this.pieces.length>Tt)return this.close();if(this.pieces+=e.slice(1),e[0]===`+`)return;let t=this.pieces;this.pieces=``,this.onMessage(t)},this.fast.onmessage=({data:e})=>typeof e==`string`&&this.onMessage(e)}async offer(){await this.peer.setLocalDescription(),this.signal({description:this.peer.localDescription.toJSON()})}async hear(e){let{peer:t,early:n}=this;try{if(`candidate`in e){t.remoteDescription?await t.addIceCandidate(e.candidate):n.push(e.candidate);return}await t.setRemoteDescription(e.description);for(let e of n.splice(0))await t.addIceCandidate(e);e.description.type===`offer`&&await this.offer()}catch{this.close()}}send(e,t=!1){let n=t?this.fast:this.careful;if(n.readyState===`open`){if(t)n.bufferedAmount<Et&&n.send(e);else for(let t=0;t<e.length||t===0;t+=wt)n.send((t+wt<e.length?`+`:`.`)+e.slice(t,t+wt))}}close(){this.closed||(this.closed=!0,setTimeout(()=>this.peer.close(),200),this.onClose())}};function nn(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function rn(e,t,n,r=0){let i=Math.floor(e),a=Math.floor(t),o=e=>r?(e%r+r)%r:e,s=e-i,c=t-a,l=s*s*(3-2*s),u=c*c*(3-2*c),d=(e,t)=>function(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}(o(i+e),o(a+t),n);return(d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u}function an(e,t,n,r,i=0){let a=0,o=.5,s=1,c=0;for(let l=0;l<r;l++)a+=o*rn(e*s,t*s,n+l,i*s),c+=o,o*=.5,s*=2;return a/c}var on={depth:110,width:130,calm:280,reach:640},sn=36,cn=9,ln=2.4;function un(e){let{width:t,calm:n,reach:r}=on;return(1-St(n,r,e))/(1+(e/t)**2)}var dn=8e3,fn=1600;dn/fn;var pn=e=>e.radius*1.5+120;function mn(e,t,n){let{radius:r,peak:i,seed:a}=e,o=Math.hypot(t-e.x,n-e.z);return o>pn(e)?-28:gn(r-o,t,n,r,i,a)}function hn({inner:e,outer:t,peak:n,seed:r},i,a){let o=Math.hypot(i,a);return gn(Math.min(o-e,t-o),i,a,(t-e)*.6,n,r)}function gn(e,t,n,r,i,a){let o=an(t/(r*.55),n/(r*.55),a*10,4)-.5,s=an(t/70,n/70,a*10+3,3)-.5,c=e+o*r*1.5+s*50,l=-28*(1-St(-90,0,c)),u=3*St(0,28,c)+2*St(20,60,c),d=30+r*.32,f=1-Math.abs(2*an(t/d,n/d,a*10+5,5)-1),p=i*St(12+r*.08,r*.75,c)*(.25+.75*f*f);return l+u+p}var _n=new Map,vn=100,yn=new Map,bn=class{id;map;heights;harbours;constructor(e=`caribbean`){this.id=e,this.map=he[e],this.heights=function(e){let t=_n.get(e);if(t)return t;let n=he[e],r=new Float32Array(fn*fn).fill(n.depth===void 0?-28:-n.depth),i=e=>Math.min(1599,Math.max(0,Math.round((e+dn/2)/5-.5))),a=e=>(e+.5)*5-dn/2,o=(e,t,n,o)=>{for(let s=i(t-n);s<=i(t+n);s++)for(let t=i(e-n);t<=i(e+n);t++){let e=s*fn+t;r[e]=Math.max(r[e],o(a(t),a(s)))}};for(let e of n.islands)o(e.x,e.z,pn(e),(t,n)=>mn(e,t,n));let{shore:s}=n;return s&&o(0,0,s.outer*1.6,(e,t)=>hn(s,e,t)),_n.set(e,r),r}(e),this.harbours=yn.get(e)??this.map.harbours.map(e=>this.findHarbour(e)),yn.set(e,this.harbours)}findHarbour([e,t,n,r=!1]){let i=this.map.islands[t],{x:a,z:o,radius:s}=i,c=r?Math.atan2(a,o):Math.atan2(-a,-o),l=null,u=1/0,d=e=>{let t=pn(i);for(;t>0&&mn(i,a+Math.sin(e)*t,o+Math.cos(e)*t)<1.6;)t-=2;return t};for(let r=0;r<Math.PI*2;r+=.05){let i=e=>({x:a+Math.sin(r)*e,z:o+Math.cos(r)*e}),f=e=>this.heightAt(i(e).x,i(e).z),p=d(r),m=p;for(;m<s*2&&f(m)>-9;)m+=1;let h=i(m+22),g=Array.from({length:12},(e,t)=>t/12*Math.PI*2).every(e=>this.heightAt(h.x+Math.sin(e)*32,h.z+Math.cos(e)*32)<-5),_=p-(d(r-.3)+d(r+.3))/2,v=0;for(let e of[25,55,85])for(let t of[-45,0,45]){let n=this.heightAt(i(p-e).x+Math.cos(r)*t,i(p-e).z-Math.sin(r)*t);(n<2||n>8)&&v++}let y=m-p+100*Math.abs(no(c,r))+_+50*v;!g||m-p>vn||f(m+160)>-9||f(m+320)>-9||y>=u||(u=y,l={name:e,kind:n,island:t,shore:i(p),dock:h,angle:r})}if(!l)throw Error(`No room for a harbour on island ${t}`);return l}harbourAt(e,t){return this.harbours.find(({dock:n})=>Math.hypot(n.x-e.x,n.z-e.z)<t)??null}landBetween(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/15);for(let r=1;r<n;r++)if(this.heightAt(e.x+(t.x-e.x)*r/n,e.z+(t.z-e.z)*r/n)>-6)return!0;return!1}poolBetween(e,t){if(!this.map.whirlpool)return!1;let[n,r]=[t.x-e.x,t.z-e.z],i=P(-(e.x*n+e.z*r)/(n*n+r*r||1),0,1);return Math.hypot(e.x+n*i,e.z+r*i)<165}isUnsafe(e,t,n){return this.heightAt(e,t)>-n||this.map.whirlpool===!0&&Math.hypot(e,t)<165}currentAt(e,t){return this.map.whirlpool?function(e,t){let n=Math.hypot(e,t),r=2*un(n),i=cn*r/on.width,a=ln*r/Math.max(n,1);return{x:t*i-e*a,z:-e*i-t*a,turn:i,swallows:n<sn}}(e,t):null}heightAt(e,t){let n=Math.min(1598.999,Math.max(0,(e+dn/2)/5-.5)),r=Math.min(1598.999,Math.max(0,(t+dn/2)/5-.5)),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=(e,t)=>this.heights[t*fn+e];return(c(i,a)*(1-o)+c(i+1,a)*o)*(1-s)+(c(i,a+1)*(1-o)+c(i+1,a+1)*o)*s}},xn=9,Sn=7,Cn=class{ship;evading=0;escape=0;constructor(e){this.ship=e}steer(e,t,n,r){this.evading-=e;let{x:i,z:a}=this.ship.pose;if(r.map.whirlpool&&Math.hypot(i,a)<165*(2-this.ship.rigShare)){let e=Math.atan2(i,a)+.8;return t.sail=1,t.rudder=this.rudderFor(e),e}this.headsForShoal(r)&&(this.escape=this.clearHeading(this.evading>0?this.escape:this.ship.pose.heading,r)??n+Math.PI,this.evading=Sn,t.sail=Math.min(t.sail,.35));let o=this.clearHeading(this.evading>0?this.escape:n,r);return t.rudder=this.rudderFor(o??n+Math.PI),o}rudderFor(e){return P(no(this.ship.pose.heading,e)*2-this.ship.turnSpeed*2.6,-1,1)}headsForShoal(e){let{ship:t}=this,{halfLength:n,draft:r}=t.type.hull.spec,{x:i,z:a}=t.pose,o=t.course;for(let s=0;s<xn;s+=1)if(o+=t.turnSpeed*Math.max(0,1-s/5),i+=Math.sin(o)*t.speed+t.drift.x,a+=Math.cos(o)*t.speed+t.drift.z,e.isUnsafe(i+Math.sin(o)*n,a+Math.cos(o)*n,r+2))return!0;return!1}clearHeading(e,t){let{type:n,pose:r,faction:i}=this.ship,{halfLength:a,draft:o}=n.hull.spec;for(let n=0;n<21;n++){let s=e+Math.ceil(n/2)*.26*(n%2?1:-1),[c,l]=[Math.sin(s),Math.cos(s)];if([2,4.2,6.8,9.6,12.4].every(e=>{let n=e*Math.max(a,15);return[-1,0,1].every(e=>{let s=e*a*1.3,u={x:r.x+c*n+l*s,z:r.z+l*n-c*s};return e===0&&i!==`pirate`&&t.harbourAt(u,240)?.kind===`haven`?!1:!t.isUnsafe(u.x,u.z,o+4.4)})}))return s}return null}},wn=750,Tn=1e3,En=1.5,er=130,tr=230,nr=700,rr=90,ir=.3,ar=class{ship;random;pilot;patrolHeading;hesitation=2;hunting=!1;chartTimer=0;detour=null;masked=!1;constructor(e,t){this.ship=e,this.random=t,this.pilot=new Cn(e),this.patrolHeading=e.pose.heading}decide(e,{prey:t,threat:n,friends:r,leader:a,bound:o,urgent:s},c,l){let{pose:u,reload:d,type:f}=this.ship,p={sail:.6,rudder:0,fire:null,aim:`hull`},m=this.patrolHeading,h=t&&ce(this.ship,t.pose);this.hunting=!!h&&h.distance<(this.hunting?Tn:wn),this.chartTimer-=e;let g=n!==null&&i(u,n.pose)<nr,_=a!==null&&i(u,a.pose)>rr,v=this.hunting?t.pose:a?_?a.pose:null:o;if(this.chartTimer<=0&&(this.chartTimer=En,this.masked=v!==null&&c.landBetween(u,v),this.detour=v&&(this.masked||c.poolBetween(u,v))?l.next(u,v):null),g){let e=Math.atan2(u.x-n.pose.x,u.z-n.pose.z);m=e+P(no(e,o?Math.atan2(o.x-u.x,o.z-u.z):e),-.9,.9),p.sail=1;let{side:t,offAxis:r,distance:i}=ce(this.ship,n.pose);r<.48&&i<tr&&d[t]===0&&(p.fire=t)}else if(this.hunting&&this.detour)m=Math.atan2(this.detour.x-u.x,this.detour.z-u.z),p.sail=1,h&&!this.masked&&this.engage(e,h,p);else if(this.hunting&&t&&h){let{distance:n}=h,r=Math.atan2(t.pose.x-u.x,t.pose.z-u.z),i=no(u.heading,r)>0?-Math.PI/2:Math.PI/2,a=P(1-(n-er)/170,0,1);m=r+i*Math.min(1.25,a*(n<er*.6?1.3:1)),p.sail=n<220?.6:1,this.engage(e,h,p)}else if(v){let{x:e,z:t}=this.detour??v;m=Math.atan2(e-u.x,t-u.z);let n=a!==null&&i(u,a.pose)>180;p.sail=a?n||s?1:.8:s?.9:.65}for(let e of r){let t=1.7*(f.hull.spec.halfLength+e.type.hull.spec.halfLength);if(e.id>this.ship.id||i(u,e.pose)>t)continue;let n=Math.atan2(e.pose.x-u.x,e.pose.z-u.z);Math.abs(no(m,n))>1.3||(m=n+(no(n,m)>=0?1.3:-1.3),p.sail*=.7)}let y=this.pilot.steer(e,p,m,c)??m+Math.PI;return y!==m&&(this.patrolHeading=y),p}engage(e,{side:t,offAxis:n,distance:r},i){let a=n<.48&&r<tr;this.hesitation=a?this.hesitation-e:Math.max(this.hesitation,.8),!a||this.hesitation>0||this.ship.reload[t]>0||(i.fire=t,i.aim=this.random()<ir?`rig`:`hull`,this.hesitation=.6+this.random()*2)}},or=[`sugar`,`rum`,`cloth`,`arms`],sr={sugar:14,rum:20,cloth:28,arms:40},cr=.7,lr=1.4,ur=.1,dr=260,fr=.8,pr={"Rum Cove":{makes:[`rum`,`sugar`],wants:[`arms`]},"Old Anchor":{makes:[`arms`],wants:[`rum`]},"Turtle Harbour":{makes:[`sugar`],wants:[`cloth`,`arms`]},"Mango Bay":{makes:[`cloth`],wants:[`sugar`,`rum`]},"Gull Landing":{makes:[`cloth`],wants:[`sugar`]},"Sugar Bay":{makes:[`sugar`,`arms`],wants:[`cloth`,`rum`]}},mr={cutter:10,corvette:18,sloop:24,frigate:30,heavy:35,razee:39,manowar:44,trader:40,battleship:60,leviathan:400};function hr(){return{sugar:0,rum:0,cloth:0,arms:0}}function gr(e){return or.reduce((t,n)=>t+e[n],0)}function _r({name:e},t,n){let r=pr[e],i=r.makes.includes(t)?cr:r.wants.includes(t)?lr:1,a=or.indexOf(t)*1.9+Object.keys(pr).indexOf(e)*2.7;return Math.round(sr[t]*i*(1+ur*Math.sin(n/dr+a)))}function vr(e,t,n){return e.kind===`haven`?Math.floor(sr[t]*fr):Math.floor(_r(e,t,n)*.95)}function yr(e){return Object.keys(pr).filter(t=>pr[t].wants.includes(e))}function br(e){return{...e,cargo:0,hold:hr(),notoriety:Math.floor(e.notoriety/2)}}function xr(){return{gold:0,cargo:0,hold:hr(),owned:[`cutter`],notoriety:0,sunk:0,pardons:0,service:!1}}var Sr={cutter:0,corvette:500,sloop:1200,frigate:2200,heavy:3600,razee:5200,manowar:7e3,trader:1/0,battleship:1/0,leviathan:1/0},Cr={cutter:1,corvette:1.5,sloop:2,frigate:2.6,heavy:3.3,razee:3.9,manowar:4.6,trader:.5,battleship:12,leviathan:60},wr={cutter:{value:110,pieces:3},corvette:{value:260,pieces:5},sloop:{value:450,pieces:6},frigate:{value:700,pieces:8},heavy:{value:1050,pieces:9},razee:{value:1450,pieces:11},manowar:{value:1900,pieces:12},trader:{value:230,pieces:7},battleship:{value:6e3,pieces:24},leviathan:{value:3e4,pieces:40}},Tr=.7;function Er(e){return Math.min(5,Math.floor(Math.sqrt(e*.8)))}var ei=1.25;function ti(e){e.notoriety=Math.max(e.notoriety,ei),e.service=!1}function ni({notoriety:e,pardons:t}){return Math.round(100*e*(1+.4*t))}function ri({cargo:e,hold:t}){return e+function(e){return or.reduce((t,n)=>t+e[n]*sr[n],0)}(t)}var ii=2,ai=4,oi=8,si=1,ci=2200,li=2500,ui=1300,di=700,fi=6,pi=9,mi=240,hi=480,gi=2700,_i=75,vi=130,yi=[40,110],bi=.4,xi=750,Si=900,Ci=500,wi=900,Ti=1500,Ei=600,ea=90,ta=240,na=new Set([`search`,`raid`,`hunt`]),ra=class{forces=[];routes;terrain;traffic;random;homes;losses=[];sinceTick=0;huntTimer=60;begun=!1;age=0;tempting=null;constructor(e,t,n,r){this.terrain=e,this.routes=t,this.traffic=n,this.random=r;let i=n.lanes.ports.filter(({harbour:e})=>e.kind===`navy`),a=e.harbours.filter(({kind:e})=>e===`haven`).map(({dock:e,angle:t})=>({x:e.x+Math.sin(t)*130,z:e.z+Math.cos(t)*130}));this.homes={navy:i.map(({anchorage:e})=>e),pirate:a}}get afloat(){return this.forces.filter(e=>e.lost===0).map(({faction:e,members:t,errand:n,x:r,z:i,rest:a,foe:o})=>({faction:e,ships:t.map(({type:e})=>e),reason:n.reason,x:r,z:i,goal:n.goals[0]??null,resting:a>0,foe:o}))}owns(e){return this.forceOf(e)!==void 0}command(e,t){let n=this.forceOf(e.id);if(!n)return null;let r=this.shipsOf(n,t)[0]??null;return{leader:r===e?null:r,bound:this.bound(n),retreat:this.retreats(n,t),urgent:na.has(n.errand.reason)}}wants(e,t){let n=this.forceOf(e.id);return n?t.faction===`navy`?n.stance===`fight`:t.faction!==`merchant`||n.plunder===0:!0}provoke(e,t,n){let r=this.forceOf(e);r&&this.turnOn(r,t,n)}reportLoss({x:e,z:t}){if(this.losses.some(n=>aa(n,{x:e,z:t})<Ti))return;let n={x:e,z:t,age:0,searched:!1};this.losses.push(n);let[r]=this.forces.filter(({faction:e,lost:t,rest:n,errand:r})=>e===`navy`&&t===0&&n<=0&&[`cruise`,`patrol`].includes(r.reason)).sort((e,t)=>aa(e,n)-aa(t,n));!r||aa(r,n)>2500||(n.searched=!0,this.assign(r,{reason:`search`,goals:[{x:e,z:t}],stay:120,limit:1/0}))}reportPrize(e){let t=this.forceOf(e);t&&(t.plunder++,this.goHome(t))}update(e,t){if(this.sinceTick+=e,this.sinceTick<si)return;this.sinceTick-=si;let n=e=>Math.min(1/0,...t.players.map(({pose:t})=>Math.hypot(t.x-e.x,t.z-e.z)));this.begun||this.begin(n);for(let e of this.losses)e.age+=si;this.losses=this.losses.filter(({age:e})=>e<Ei),this.sendHunters(t,n),this.sendFlagship(t,n),this.tempting=null;for(let e of t.players){let n=ia(t.profile(e.id),1);e.alive&&!t.isSheltered(e)&&n>(this.tempting?.chance??0)&&(this.tempting={at:e.pose,chance:n})}for(let e of[...this.forces])e.age+=si,e.mercy-=si,e.lost>0?this.replace(e,n):this.isReal(e)?this.follow(e,t,n):(this.sailOn(e,si),n(e)<ci?this.launch(e,t):this.meetUnseen(e))}stowAll(e){for(let t of this.forces)this.isReal(t)&&this.stow(t,e)}begin(e){this.begun=!0;for(let t=0;t<6;t++){let n=this.fitOut(t<ii?`navy`:`pirate`,t);n.rest=0,n.mercy=ea;for(let t=this.random()*700;t>0||e(n)<ui&&t>-3e3;t-=5)this.sailOn(n,5);this.forces.push(n)}}fitOut(e,t=0,n=this.pickShips(e)){let r=this.homes[e],i=r[t%r.length];return{faction:e,home:i,x:i.x,z:i.z,heading:0,members:n.map(e=>({type:e,shipId:null,damage:null})),errand:{reason:`home`,goals:[],way:[],stay:0,limit:1/0},rest:yi[0]+this.random()*(yi[1]-yi[0]),lost:0,special:!1,foe:null,stance:null,mercy:0,plunder:0,alerted:!1,age:0}}pickShips(e){let t=e===`navy`?[.27,.26,.17,.14,.08,.05,.03]:[.44,.3,.15,.09,.02,0,0],n=()=>{let e=this.random();return m.find((n,r)=>(e-=t[r])<0)??`cutter`},r=this.random(),i=e===`navy`?r<.35?1:r<.65?2:r<.85?3:4:r<.6?1:2,a=n(),o=this.random()<.4,s=[a];for(;s.length<i;){let e=o?a:n();if(ca(s)+Cr[e]>oi)break;s.push(e)}return sa(s)}sendHunters(e,t){let n=e.players.filter(t=>t.alive&&e.wantedLevelOf(t)>0),r=this.forces.filter(e=>e.special&&!oa(e)).length;if(n.length===0)return;let i=n[Math.floor(this.random()*n.length)],a=e.wantedLevelOf(i);if(r>=(a>=3?2:1)||(this.huntTimer-=si,this.huntTimer>0||t(this.homes.navy[0])<di))return;this.huntTimer=240-30*a;let o=this.fitOut(`navy`,0,this.chooseHunters(i.type.id,a));Object.assign(o,{special:!0,rest:0});let s=i.id;this.assign(o,{reason:`hunt`,goals:[{x:i.pose.x,z:i.pose.z}],stay:60,limit:wi,target:()=>{let t=e.ship(s);return t?.alive&&e.wantedLevelOf(t)>0&&!e.isSheltered(t)?{x:t.pose.x,z:t.pose.z}:null}}),this.forces.push(o)}sendFlagship(e,t){if(this.age+=si,this.age<hi||this.random()>si/gi||e.players.length===0||this.forces.some(oa)||t(this.homes.navy[0])<di)return;let n=this.fitOut(`navy`,0,[`battleship`,`sloop`,`sloop`]);Object.assign(n,{special:!0,rest:0});let r=this.traffic.lanes.ports.filter(({harbour:e})=>e.kind===`trade`).map(({anchorage:e})=>e),i=Math.floor(this.random()*r.length);this.assign(n,{reason:`patrol`,goals:[0,2,4].map(e=>r[(i+e)%r.length]),stay:60,limit:1/0}),this.forces.push(n),e.announce({type:`battleship`})}chooseHunters(e,t){let n=Cr[e]*(.95+.22*t)*(.8+.4*this.random()),r=Math.min(ai,1+Math.floor(this.random()*(1+.75*t))),i=m.indexOf(e)+1,a=[];for(let e=r;e>0;e--){let t=m.filter((t,r)=>r<=i&&Cr[t]<=n/e),r=t[t.length-1];r&&(a.push(r),n-=Cr[r])}return a.length>0?sa(a):[`cutter`]}replace(e,t){e.lost=Math.max(si,e.lost-si),e.lost>si||t(e.home)<di||Object.assign(e,this.fitOut(e.faction),{...e.home,home:e.home})}assign(e,t){e.errand={...t,way:[]}}goHome(e){this.assign(e,{reason:`home`,goals:[e.home],stay:0,limit:1/0})}setOut(e){e.special?this.forces.splice(this.forces.indexOf(e),1):(Object.assign(e,{plunder:0,foe:null,alerted:!1}),this.assign(e,this.quietest(e,()=>e.faction===`navy`?this.navyErrand(e):this.pirateErrand(e))))}quietest(e,t){let n=this.forces.filter(t=>t!==e&&t.lost===0).flatMap(({x:e,z:t,errand:n})=>[{x:e,z:t},...n.goals.slice(-1)]),r=({goals:e})=>Math.min(...n.map(t=>Math.min(...e.map(e=>aa(e,t)))),5e3),i=t();for(let e=0;e<4&&!na.has(i.reason);e++){let e=t();(na.has(e.reason)||r(e)>r(i))&&(i=e)}return i}navyErrand(e){let t=this.traffic.lanes.ports.map(({anchorage:e})=>e),n=e=>e[Math.floor(this.random()*e.length)],r=la(e)>6,i=this.losses.find(({searched:e})=>!e),a=this.random();if(i&&a<.6)return i.searched=!0,{reason:`search`,goals:[i],stay:120,limit:1/0};if(r||a<.35){let[t]=[...this.terrain.map.islands].sort((t,n)=>aa(t,e.home)-aa(n,e.home));return{reason:`cruise`,goals:this.around(r?t:n(this.terrain.map.islands.filter(({radius:e})=>e>300))),stay:0,limit:1/0}}let o=a<.6?n(this.traffic.underWay):void 0;return o?{reason:`escort`,goals:[{x:o.x,z:o.z}],stay:20,limit:1200,target:()=>o.lost===0&&!o.trip.inPort?o:null}:{reason:`patrol`,goals:[n(t),n(t)],stay:45,limit:1/0}}pirateErrand(e){let{tempting:t}=this,n=this.forces.some(t=>t!==e&&t.faction===`pirate`&&t.lost===0&&t.errand.reason===`raid`);if(t&&!n&&this.random()<t.chance/3)return{reason:`raid`,goals:[{x:t.at.x,z:t.at.z}],stay:60,limit:700,target:()=>this.tempting?.at??null};let{ways:r}=this.traffic.lanes,i=Math.floor(this.random()*r.length),a=r.flatMap((e,t)=>r[i][t].length>0?[t]:[]),o=a[Math.floor(this.random()*a.length)],s=this.traffic.lanes.ports[i].anchorage,c=r[i][o],l=[s,...c[Math.floor(this.random()*c.length)]],u=Math.floor(this.random()*(l.length-1)),[d,f]=[l[u],l[u+1]],p=.3+.4*this.random(),m=(this.random()<.5?-1:1)*200,h=aa(d,f)||1;return{reason:`lurk`,goals:[{x:d.x+(f.x-d.x)*p+(f.z-d.z)/h*m,z:d.z+(f.z-d.z)*p-(f.x-d.x)/h*m}],stay:180+this.random()*200,limit:1/0}}around({x:e,z:t,radius:n}){let r=this.random()*Math.PI*2,i=this.random()<.5?1:-1;return[0,1,2,3].map(a=>{let o=r+i*a*Math.PI/3;return{x:e+Math.sin(o)*n*1.5,z:t+Math.cos(o)*n*1.5}})}advance(e,t){if(e.rest>0){if(e.rest-=t,e.rest>0)return null;this.setOut(e)}let{errand:n}=e;if(n.limit-=t,n.limit<=0&&this.goHome(e),n.target&&Math.floor(e.age)%10==0){let e=n.target();e?Object.assign(n,{goals:[{x:e.x,z:e.z}],way:[]}):delete n.target}let{goals:r}=e.errand;if(r.length===0){if(e.errand.reason===`home`){for(let t of e.members)t.damage=null;return e.rest=yi[0]+this.random()*(yi[1]-yi[0]),null}return e.errand.stay-=t,e.errand.stay<=0&&this.goHome(e),null}let{way:i}=e.errand;for(i.length===0&&i.push(...this.routes.path(e,r[0]));i.length>1&&aa(i[0],e)<vi;)i.shift();let a=i.length>1||aa(i[0],e)>vi?i[0]:r[0];return i.length===1&&aa(i[0],e)<vi&&(e.errand.reason!==`home`||aa(r[0],e)<vi)&&(r.shift(),e.errand.way=[]),a}bound(e){let{way:t,goals:n}=e.errand;if(e.rest<=0&&t.length>0)return t.length===1&&n.length>0&&aa(t[0],e)<vi?n[0]:t[0];let r=e.age*.025,i=e.rest>0?40:200;return{x:e.x+Math.sin(r)*i,z:e.z+Math.cos(r)*i}}sailOn(e,t){let n=this.advance(e,t);if(!n)return;let r=e.errand.reason===`hunt`?pi:fi,i=Math.min(r*t,aa(n,e));i<.01||(e.heading=Math.atan2(n.x-e.x,n.z-e.z),e.x+=Math.sin(e.heading)*i,e.z+=Math.cos(e.heading)*i)}meetUnseen(e){if(e.faction!==`pirate`||e.rest>0)return;let t=this.forces.find(t=>t.faction===`navy`&&t.lost===0&&!this.isReal(t)&&aa(t,e)<Ci);if(t&&aa(e,e.home)>Ci&&e.mercy<=0){let[n,r]=[la(e)**2,la(t)**2];e.mercy=ta,this.random()<.5?this.goHome(e):this.random()<n/(n+r)?this.lose(t):this.lose(e)}else if(e.errand.reason===`lurk`&&e.plunder===0){let t=t=>this.forces.some(n=>n!==e&&n.errand.reason===`raid`&&n.errand.target?.()===t),n=this.traffic.nearestUnseen(e,900,e=>!t(e));n&&this.assign(e,{reason:`raid`,goals:[{x:n.x,z:n.z}],stay:0,limit:300,target:()=>n.lost===0&&!n.trip.inPort?n:null})}else if(e.errand.reason===`raid`){let t=this.traffic.nearestUnseen(e,250);if(!t)return;this.random()<.6&&(this.traffic.lose(t),this.reportLoss(t),e.plunder++),this.goHome(e)}}lose(e){e.special?this.forces.splice(this.forces.indexOf(e),1):e.lost=mi}forceOf(e){return this.forces.find(t=>t.members.some(t=>t.shipId===e))}isReal(e){return e.members.some(e=>e.shipId!==null)}shipsOf(e,t){return e.members.flatMap(({shipId:e})=>e===null?[]:t.ship(e)??[]).filter(e=>e.alive)}launch(e,t){let n=[];for(let r of e.members){let i=this.berth(e,n);n.push(i);let a=t.addCaptain(e.faction,r.type,i.x,i.z,e.heading);r.damage&&a.restore({...r.damage,...i,heading:e.heading},a.pose.y),a.foe=e.foe,e.rest<=0&&Object.assign(a,{speed:4,sail:.6}),r.shipId=a.id}}berth(e,t){if(t.length===0)return{x:e.x,z:e.z};for(let n=1;n<5;n++)for(let r=0;r<12;r++){let i=e.heading+Math.PI+(r%2?1:-1)*Math.ceil(r/2)*.5,a={x:e.x+Math.sin(i)*_i*n,z:e.z+Math.cos(i)*_i*n};if(t.every(e=>aa(e,a)>_i*.8)&&this.terrain.heightAt(a.x,a.z)<-13&&!this.terrain.landBetween(e,a))return a}return{x:e.x+25*t.length,z:e.z}}follow(e,t,n){let r=this.shipsOf(e,t);if(e.members=e.members.filter(e=>r.some(t=>t.id===e.shipId)),r.length===0){this.lose(e);return}let{x:i,z:a,heading:o}=r[0].pose;if(Object.assign(e,{x:i,z:a,heading:o}),n(e)>li)this.stow(e,t);else if(this.advance(e,si),!this.forces.includes(e))for(let e of r)t.removeShip(e.id);else{if(e.rest>0)for(let e of r)e.sinceDamaged>20&&e.overhaul();ua(r)<bi&&e.errand.reason!==`home`&&this.goHome(e),e.faction===`pirate`&&this.weighUp(e,r,t),this.alert(e,r,t)}}stow(e,t){for(let n of e.members){let e=n.shipId===null?void 0:t.ship(n.shipId);e&&(n.damage=e.voyage(),t.removeShip(e.id)),n.shipId=null}e.errand.way=[],Object.assign(e,{foe:null,stance:null,alerted:!1})}retreats(e,t){return e.stance===`flee`||ua(this.shipsOf(e,t))<bi}weighUp(e,t,n){let r=t.reduce((e,t)=>e+Cr[t.type.id]*t.hullShare,0),i=e.stance?700:e.errand.reason===`raid`?350:500,a=n.ships.filter(t=>t.faction===`navy`&&t.alive&&aa(t.pose,e)<i);if(a.length===0||n.isSheltered(t[0])?e.stance=null:e.stance||(e.stance=r>1.1*a.reduce((e,t)=>e+Cr[t.type.id]*t.hullShare,0)&&this.random()<.6?`fight`:`flee`,e.stance===`flee`&&this.goHome(e)),e.foe!==null){let t=n.ship(e.foe);(!t?.alive||aa(t.pose,e)>1200||n.isSheltered(t))&&(this.turnOn(e,null,n),this.goHome(e));return}if(e.mercy>0||e.stance||e.rest>0)return;let o=n.players.find(t=>t.alive&&aa(t.pose,e)<Si&&!n.isSheltered(t));if(!o)return;e.mercy=ta;let s=ia(n.profile(o.id),r/(Cr[o.type.id]*o.hullShare));this.random()>=s||(this.turnOn(e,o.id,n),this.assign(e,{reason:`raid`,goals:[{x:o.pose.x,z:o.pose.z}],stay:0,limit:300,target:()=>e.foe===o.id?o.pose:null}))}turnOn(e,t,n){e.foe=t,e.mercy=ta;for(let r of this.shipsOf(e,n))r.foe=t}alert(e,t,n){let r=n.players.find(e=>e.alive&&!n.isSheltered(e)&&n.isHostile(t[0],e)),i=r&&aa(r.pose,e)<xi;i&&!e.alerted&&n.announce({type:`sighted`,faction:e.faction,shipId:t[0].id,count:t.length}),e.alerted=!!i||e.alerted&&!!r}};function ia(e,t){let{gold:n,service:r}=e,i=ri(e)+.3*n+(r?900:0);return Math.min(.75,.03+i/3e3)*Math.min(1,t)}function aa(e,t){return Math.hypot(e.x-t.x,e.z-t.z)}function oa({members:e}){return e.some(({type:e})=>e===`battleship`)}function sa(e){return e.sort((e,t)=>Cr[t]-Cr[e])}function ca(e){return e.reduce((e,t)=>e+Cr[t],0)}function la({members:e}){return ca(e.map(({type:e})=>e))}function ua(e){return e.reduce((e,t)=>e+t.hullShare,0)/Math.max(1,e.length)}var da=260,fa=420,pa=150,ma=3,ha=class{ship;trip;random;pilot;fleeing=!1;hesitation=3;chartTimer=0;constructor(e,t,n){this.ship=e,this.trip=t,this.random=n,this.pilot=new Cn(e)}decide(e,t,n,r,a){let{pose:o,reload:s}=this.ship,c={sail:.8,rudder:0,fire:null,aim:`rig`},l=t?i(o,t.pose):1/0;if(this.fleeing=l<(this.fleeing?fa:da),t&&this.fleeing){c.sail=1;let i=Math.atan2(o.x-t.pose.x,o.z-t.pose.z),{side:a,offAxis:u}=ce(this.ship,t.pose),d=l<pa&&u<.48;return this.hesitation=d?this.hesitation-e:Math.max(this.hesitation,1.5),d&&this.hesitation<=0&&s[a]===0&&(c.fire=a,this.hesitation=1+this.random()*3),this.pilot.steer(e,c,i+.45*no(i,n.angle),r),c}let u=this.trip.next(e,o);return u?(this.chartTimer-=e,this.chartTimer<=0&&(this.chartTimer=ma,r.landBetween(o,u)&&this.trip.replan(o,a)),this.pilot.steer(e,c,Math.atan2(u.x-o.x,u.z-o.z),r),c):{...c,sail:0}}},ga=50,_a=dn/ga,va=13,ya=new Map,ba=class{open;constructor(e){this.open=ya.get(e.id)??function(e){let t=new Uint8Array(_a*_a);for(let n=0;n<t.length;n++){let{x:r,z:i}=Sa(n),a=e.harbourAt({x:r,z:i},240+ga)?.kind!==`haven`;for(let t=-85;a&&t<=85;t+=17)for(let n=-85;a&&n<=85;n+=17)a=!e.isUnsafe(r+t,i+n,va);t[n]=+!!a}return t}(e),ya.set(e.id,this.open)}clear(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/(ga/2));for(let r=0;r<=n;r++){let i=n?r/n:0;if(!this.open[Ca(e.x+(t.x-e.x)*i,e.z+(t.z-e.z)*i)])return!1}return!0}next(e,t){let n=this.cells(e,t);return n&&Sa(n[this.furthest(n,0)])}path(e,t,n){let r=this.cells(e,t,n);if(!r)return[t];let i=[],a=0;do a=this.furthest(r,a,n),i.push(Sa(r[a]));while(a<r.length-1);return i}anchorage(e){let t=this.nearestOpen(e);if(t===null)throw Error(`No safe water off this dock`);return Sa(t)}cells(e,t,n){let r=this.nearestOpen(e),i=this.nearestOpen(t);return r===null||i===null?null:this.search(r,i,n)}furthest(e,t,n){let r=Sa(e[t]),i=e.length-1,a=e=>n!==void 0&&!xa(r,n)&&!xa(e,n)&&function(e,t,n){let r=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/ga);for(let i=1;i<r;i++){let a=i/r;if(xa({x:e.x+(t.x-e.x)*a,z:e.z+(t.z-e.z)*a},n))return!0}return!1}(r,e,n);for(;i>t+1&&(!this.clear(r,Sa(e[i]))||a(Sa(e[i])));)i--;return i}nearestOpen(e){let t=Ca(e.x,e.z);if(this.open[t])return t;let n=null,r=1/0;for(let i=-10;i<=10;i++)for(let a=-10;a<=10;a++){let o=wa(t,a,i);if(o===null||!this.open[o])continue;let{x:s,z:c}=Sa(o),l=Math.hypot(s-e.x,c-e.z);l<r&&([n,r]=[o,l])}return n}search(e,t,n){let r=Sa(t),i=new Float64Array(_a*_a).fill(1/0),a=new Int32Array(_a*_a).fill(-1),o=new Ta;i[e]=0,o.push(e,0);for(let e=o.pop();e!==null;e=o.pop()){if(e===t){let e=[t];for(;a[e[0]]>=0;)e.unshift(a[e[0]]);return e}for(let t=-1;t<=1;t++)for(let s=-1;s<=1;s++){let c=wa(e,s,t);if(c===null||!this.open[c])continue;let l=n&&xa(Sa(c),n)?5:1,u=i[e]+l*ga*Math.hypot(s,t);if(u>=i[c])continue;i[c]=u,a[c]=e;let{x:d,z:f}=Sa(c);o.push(c,u+Math.hypot(d-r.x,f-r.z))}}return null}};function xa(e,{x:t,z:n,radius:r}){return Math.hypot(e.x-t,e.z-n)<r}function Sa(e){return{x:(e%_a+.5)*ga-dn/2,z:(Math.floor(e/_a)+.5)*ga-dn/2}}function Ca(e,t){let n=e=>Math.min(_a-1,Math.max(0,Math.floor((e+dn/2)/ga)));return n(t)*_a+n(e)}function wa(e,t,n){let r=e%_a+t,i=Math.floor(e/_a)+n;return r<0||i<0||r>=_a||i>=_a?null:i*_a+r}var Ta=class{items=[];push(e,t){let{items:n}=this,r=n.push({k:e,cost:t})-1;for(;r>0;){let e=r-1>>1;if(n[e].cost<=n[r].cost)break;[n[e],n[r]]=[n[r],n[e]],r=e}}pop(){let{items:e}=this;if(e.length===0)return null;let t=e[0].k,n=e.pop();if(e.length===0)return t;e[0]=n;for(let n=0;;){let r=n;for(let t of[2*n+1,2*n+2])t<e.length&&e[t].cost<e[r].cost&&(r=t);if(r===n)return t;[e[r],e[n]]=[e[n],e[r]],n=r}}},Ea=.6;function eo(e){return{angle:Ea+1.05*Math.sin(e/71)+.45*Math.sin(e/29+2)-.41,strength:1+.14*Math.sin(e/23)+.08*Math.sin(e/7.3)}}var to=9.81,r=[[124,1.5,.05],[87,1.05,-.38],[61,.68,.42],[43,.42,-.15],[30,.25,.7],[21,.25,-.75],[14,.17,.25],[9,.1,-.5]],ro={depth:1.1,length:4.3},io={depth:.4,length:5.3,width:6.1},ao=r.map(([e,t,n],r)=>{let i=2*Math.PI/e;return{dirX:Math.sin(Ea+n),dirZ:Math.cos(Ea+n),k:i,amplitude:t,omega:Math.sqrt(to*i),offset:r*2.4}});function oo(e,t){return(e.omega*t+e.offset)%(2*Math.PI)}function so(e,t){return(e.omega*t/(2*io.length)+e.offset)%(2*Math.PI)}var co=class{time=0;strength=.7;terrain;phases=new Float64Array(ao.length);groups=new Float64Array(ao.length);clock=NaN;constructor(e){this.terrain=e}levelAt(e,t){return this.terrain.map?.whirlpool?-on.depth*un(Math.hypot(e,t)):0}heightAt(e,t){return this.levelAt(e,t)+this.wavesAt(e,t)}wavesAt(e,t){let n=this.strength*function(e){let t=Math.min(1,Math.max(0,(-e-.5)/15));return t*t*(3-2*t)}(this.terrain.heightAt(e,t));if(n===0)return 0;let r=n*function(e){return Math.min(1,fo/e)}(n);this.setClock();for(let n=0;n<ao.length;n++){let r=ao[n],i=r.k*(r.dirX*e+r.dirZ*t),a=r.k*(r.dirX*t-r.dirZ*e);lo[n]=ro.depth*Math.sin(a/ro.length+n*1.7)-this.phases[n],uo[n]=r.amplitude*(1+io.depth*Math.sin(i/io.length-this.groups[n])*Math.cos(a/io.width+n*2.1))}let i=e,a=t,o=0;for(let s=0;s<3;s++){let s=0,c=0;o=0;for(let e=0;e<ao.length;e++){let t=ao[e],l=t.k*(t.dirX*i+t.dirZ*a)+lo[e],u=uo[e]*r*Math.sin(l);s-=t.dirX*u,c-=t.dirZ*u,o+=uo[e]*n*Math.cos(l)}i=e-s,a=t-c}return o}setClock(){this.clock!==this.time&&(this.clock=this.time,ao.forEach((e,t)=>{this.phases[t]=oo(e,this.time),this.groups[t]=so(e,this.time)}))}},lo=new Float64Array(ao.length),uo=new Float64Array(ao.length),fo=1.7,po=.3,mo=.25,ho=.15,go=9,_o=.02,vo=.6,yo=.05,bo=.045,xo=.35,So=[];for(let e of[-.9,-.45,0,.45,.85])for(let t of[-1,0,1])So.push([e,t]);function Co(e,t,n){let r=Math.abs(no(e,t.angle));return F(n,1,St(.38,1.3,Math.PI-r))*(r<.5?.86+.28*r:1)}function wo(e){return e.masts.map(()=>({strength:1,canvas:1,fallen:!1,fallSide:1}))}var To=class{id;faction;type;pose;masts;speed=0;sail=0;rudder=0;health;sinking=0;sunkShips=0;aground=!1;plundered=!1;slam=0;reload={port:0,starboard:0};sinceDamage=99;foe=null;sinceFired=999;steadiness=0;volleys=0;load=0;riseSpeed=0;lastHeight=null;pitchSpeed=0;rollSpeed=0;mends=!0;turnSpeed=0;course;drift={x:0,z:0};constructor(e,t,n,r,i,a,o){this.id=e,this.faction=t,this.type=h[n],this.health=this.type.health,this.masts=wo(this.type),this.pose={x:r,y:i,z:a,heading:o,pitch:0,roll:0},this.course=o}get sinceDamaged(){return this.sinceDamage}get alive(){return this.health>0}get gone(){return this.sinking>14}get hullShare(){return this.health/this.type.health}get rigShare(){let e=0,t=0;return this.type.masts.forEach((n,r)=>{t+=n.top,this.masts[r].fallen||(e+=n.top*this.masts[r].canvas)}),e/t}damage(e){this.health=Math.max(0,this.health-e),this.sinceDamage=0}damageCanvas(e,t){this.masts[e].canvas=Math.max(.1,this.masts[e].canvas-t),this.sinceDamage=0}damageMast(e,t,n){let r=this.masts[e];return this.sinceDamage=0,r.fallen||(r.strength=Math.max(0,r.strength-t),r.strength>0)?!1:(r.fallen=!0,r.fallSide=n,this.kick(n*-.12),!0)}voyage(){let{pose:e,speed:t,sail:n,health:r}=this;return{x:e.x,z:e.z,heading:e.heading,speed:t,sail:n,health:r,masts:this.masts.map(e=>({...e}))}}restore({x:e,z:t,heading:n,speed:r,sail:i,health:a,masts:o},s){Object.assign(this.pose,{x:e,y:s,z:t,heading:n}),Object.assign(this,{course:n,speed:r,sail:i,health:a}),this.masts.forEach((e,t)=>Object.assign(e,o[t]))}overhaul(){this.health=this.type.health;for(let e of this.masts)Object.assign(e,{strength:1,canvas:1,fallen:!1})}settle(e){this.steadiness=e!==null&&this.alive?Math.min(1,this.steadiness+e/re):0}kick(e){let t=Math.sign(e)*(this.rollSpeed/po+this.pose.roll/mo);this.rollSpeed+=e*Math.min(1.5,this.type.agility)*P(1-t,0,1)}update(e,t,n,r,i){this.alive||(this.sinking+=e),this.sinceDamage+=e,this.sinceFired+=e,this.mends&&this.alive&&this.sinceDamage>go&&this.repair(e),this.steer(e,t,i),this.goWithCurrent(e,r),this.touchGround(e,r),this.float(e,n,i);for(let t of Object.keys(this.reload))this.reload[t]=Math.max(0,this.reload[t]-e)}repair(e){this.hullShare<vo&&(this.health+=_o*this.type.health*e);for(let t of this.masts)t.strength=Math.min(1,t.strength+bo*e),t.fallen?t.strength===1&&(t.fallen=!1,t.canvas=xo):t.canvas=Math.min(1,t.canvas+yo*e)}steer(e,t,n){let{pose:r,type:i}=this,a=this.alive?P(t.sail,0,1):0;this.sail+=P(a-this.sail,-.4*e,.3*e),this.rudder+=((this.alive?P(t.rudder,-1,1):0)-this.rudder)*(1-Math.exp(-1.8*e));let o=(.15+.85*this.rigShare)*(.7+.3*this.hullShare),s=i.topSpeed*(1-ho*this.load)*this.sail*Co(r.heading,n,i.upwind)*n.strength*o,c=i.agility**.8,l=(s>this.speed?.19:.12)*c;this.speed+=(s-this.speed)*(1-Math.exp(-l*e)),this.speed*=Math.exp(-.12*Math.abs(this.rudder)*e);let u=(.07+.22*Math.min(1,this.speed/(i.topSpeed*.54)))*c;this.turnSpeed+=(this.rudder*u-this.turnSpeed)*(1-Math.exp(-.75*c*e)),r.heading+=this.turnSpeed*e,this.course+=no(this.course,r.heading)*(1-Math.exp(-1.3*c*e)),r.x+=Math.sin(this.course)*this.speed*e,r.z+=Math.cos(this.course)*this.speed*e}goWithCurrent(e,t){let{pose:n,drift:r}=this,i=t.currentAt(n.x,n.z);i&&(r.x=i.x,r.z=i.z,n.x+=i.x*e,n.z+=i.z*e,n.heading+=i.turn*e,this.course+=i.turn*e,i.swallows&&this.alive&&this.damage(this.health))}touchGround(e,t){let{pose:n}=this,{halfLength:r,draft:i}=this.type.hull.spec;this.aground=!1;for(let a of[1.05,.5,0,-.5,-1]){let o=n.x+Math.sin(n.heading)*a*r,s=n.z+Math.cos(n.heading)*a*r,c=t.heightAt(o,s)+i+.4;if(c<=0)continue;this.aground=!0;let l=t.heightAt(o-6,s)-t.heightAt(o+6,s),u=t.heightAt(o,s-6)-t.heightAt(o,s+6),d=Math.hypot(l,u)||1,f=Math.min(c*2+1,9)*e;n.x+=l/d*f,n.z+=u/d*f}this.aground&&(this.speed>4&&this.damage((this.speed-4)*.015*this.type.health*e),this.speed*=Math.exp(-2.5*e))}float(e,t,n){let{pose:r}=this,{hull:i}=this.type,{halfLength:a,draft:o}=i.spec,s=Math.sin(r.heading),c=Math.cos(r.heading),l=0,u=0,d=0,f=0,p=0,m=0;for(let[e,n]of So){let o=e*a,h=n*i.halfWidth(e),g=t.heightAt(r.x+s*o+c*h,r.z+c*o-s*h);l+=g/So.length,u+=g*o,d+=o*o,f+=g*h,p+=h*h,e>.8&&n===0&&(m=g)}let h=-Math.atan(u/d),g=.085*(this.sail*this.rigShare*n.strength*Math.min(1.3,.5+.5*t.strength))*Math.sin(no(r.heading,n.angle)),_=Math.atan(f/p)*.75-g+this.turnSpeed*this.speed*.055,v=Math.min(1,this.sinking/14),y=(1-this.hullShare)*.16*o,b=l+.1-y-1.7*a*v*v,x=Math.min(1,.85*(15/a)**.4),S=x*x,C=.85*St(1.7,2.8,t.strength)*((b-(this.lastHeight??b))/e);this.lastHeight=b,this.riseSpeed+=((b-r.y)*5.9*S-(this.riseSpeed-C)*2.9*x)*e,this.riseSpeed=Math.max(this.riseSpeed,-9.81),this.pitchSpeed+=((h-.55*v-r.pitch)*1.9*S-this.pitchSpeed*2.2*x)*e,this.rollSpeed+=((_+.9*v-r.roll)*1.25*S-this.rollSpeed*1.7*x)*e,r.y+=this.riseSpeed*e,r.pitch+=this.pitchSpeed*e,r.roll+=this.rollSpeed*e;let w=r.y-Math.sin(r.pitch)*a*.85;this.slam=this.alive?Math.max(0,m-w)*Math.min(1,this.speed/6):0}},Eo=5,es=9,ts=240,ns=2200,rs=2500,is=4.5,as=1,os=180,ss=700,cs=1300,ls=90,us=60,ds=[30,90],fs=3,ps=2,ms={x:0,z:200,radius:1300},hs=new Map;function gs(e,t,n){let r=t=>Math.hypot(e[t].anchorage.x-e[n].anchorage.x,e[t].anchorage.z-e[n].anchorage.z);return e.filter((e,i)=>i!==n&&r(i)<r(t)).length<fs}function _s(e){return e.slice(1).reduce((t,n,r)=>t+Math.hypot(n.x-e[r].x,n.z-e[r].z),0)}var vs=class{lanes;random;port;way=[];stay=0;constructor(e,t,n){this.lanes=e,this.port=t,this.random=n}get destination(){return this.lanes.ports[this.port].harbour}get inPort(){return this.way.length===0}depart(){let e=this.port,t=this.lanes.ports.flatMap((t,n)=>this.lanes.ways[e][n].length>0?[n]:[]);this.port=t[Math.floor(this.random()*t.length)];let n=this.lanes.ways[e][this.port];this.way=[...n[Math.floor(this.random()*n.length)]]}replan(e,t){this.way=t.path(e,this.lanes.ports[this.port].anchorage)}next(e,t){if(this.inPort){if(this.stay-=e,this.stay>0)return null;this.depart()}let n=(e,n)=>Math.hypot(e.x-t.x,e.z-t.z)<n;for(;this.way.length>1&&n(this.way[0],us);)this.way.shift();return this.way.length>1||!n(this.way[0],ls)?this.way[0]:(this.way=[],this.stay=ds[0]+this.random()*(ds[1]-ds[0]),null)}},ys=class{lanes;routes;random;traders=[];sinceTick=as;age=0;constructor(e,t,n){this.lanes=e,this.routes=t,this.random=n}get size(){return this.traders.filter(e=>e.lost===0).length}get afloat(){return this.traders.filter(({lost:e})=>e===0).map(({x:e,z:t,trip:n})=>({x:e,z:t,port:n.destination,inPort:n.inPort}))}get underWay(){return this.traders.filter(({lost:e,trip:t})=>e===0&&!t.inPort)}nearestUnseen(e,t,n=()=>!0){let r=t=>Math.hypot(t.x-e.x,t.z-e.z),[i]=this.underWay.filter(e=>e.shipId===null&&n(e)).sort((e,t)=>r(e)-r(t));return i&&r(i)<t?i:null}lose(e){Object.assign(e,{shipId:null,damage:null,lost:os})}owns(e){return this.traders.some(t=>t.shipId===e)}update(e,t){if(this.sinceTick+=e,this.sinceTick<as)return;this.sinceTick-=as;let n=e=>Math.min(1/0,...t.players.map(({pose:t})=>Math.hypot(t.x-e.x,t.z-e.z)));this.traders.length===0&&this.populate(n),this.age+=as,this.traders.length<Math.min(es,Eo+Math.floor(this.age/ts))&&this.traders.push({...this.fitOut(this.traders.length),lost:as});for(let e of this.traders)e.lost>0?this.replace(e,n):e.shipId===null?(this.sailOn(e,as),n(e)<ns&&this.launch(e,t)):this.follow(e,t,n)}stowAll(e){for(let t of this.traders)t.shipId!==null&&this.follow(t,e,()=>1/0)}populate(e){for(let t=0;t<Eo;t++){let n=this.fitOut(t);for(let t=this.random()*900;t>0||e(n)<cs&&t>-3e3;t-=5)this.sailOn(n,5);this.traders.push(n)}}fitOut(e){let t=e%this.lanes.ports.length;return{home:t,trip:new vs(this.lanes,t,this.random),...this.lanes.ports[t].anchorage,heading:0,shipId:null,damage:null,lost:0}}sailOn(e,t){let n=e.trip.next(t,e);if(!n){e.damage=null;return}e.heading=Math.atan2(n.x-e.x,n.z-e.z);let r=Math.min(is*t,Math.hypot(n.x-e.x,n.z-e.z));e.x+=Math.sin(e.heading)*r,e.z+=Math.cos(e.heading)*r}follow(e,t,n){let r=t.ship(e.shipId);if(!r?.alive){this.lose(e);return}let{x:i,z:a,heading:o}=r.pose;Object.assign(e,{x:i,z:a,heading:o}),n(e)<rs||(e.damage=r.voyage(),e.shipId=null,t.removeShip(r.id),e.trip.inPort||e.trip.replan(e,this.routes))}launch(e,t){let{x:n,z:r,heading:i,trip:a,damage:o}=e,s=t.addMerchant(n,r,i,a);o&&s.restore({...o,x:n,z:r,heading:i},s.pose.y),s.speed=a.inPort?0:is,s.sail=a.inPort?0:.8,e.shipId=s.id}replace(e,t){e.lost=Math.max(as,e.lost-as);let{anchorage:n}=this.lanes.ports[e.home];e.lost>as||t(n)<ss||Object.assign(e,{...n,trip:new vs(this.lanes,e.home,this.random),lost:0})}},bs=1/60,xs={x:0,z:-60,heading:.1},Ss=1e3,Cs=230,ws=60,Ts=4,Es=2.5,ec=180,tc=6,nc=.63,rc=.115,ic=.13,ac={sail:0,rudder:0,fire:null,aim:`hull`},oc=class e{terrain;sea;routes;lanes;traffic;forces;gunnery;weather=`gale`;fixedHour=ye.day;changing=!1;wind=eo(0);ships=[];crates=[];patrols=!0;arena=null;random;orders=new Map;captains=new Map;merchants=new Map;profiles=new Map;events=[];nextId=1;constructor(e,t=`caribbean`){this.terrain=new bn(t),this.sea=new co(this.terrain),this.sea.strength=L(this.roughness),this.routes=new ba(this.terrain),this.lanes=function(e,t){let n=hs.get(e.id);if(n)return n;let r=e.harbours.filter(({kind:e})=>e!==`haven`).map(e=>({harbour:e,anchorage:t.anchorage(e.dock)})),i=r.map(()=>r.map(()=>[]));r.forEach(({anchorage:e},n)=>{r.slice(0,n).forEach(({anchorage:a},o)=>{if(!gs(r,n,o)&&!gs(r,o,n))return;let s=t.path(e,a),c=t.path(e,a,ms),l=_s([e,...c])/_s([e,...s]);i[n][o]=l>1.03&&l<ps?[s,c]:[s],i[o][n]=i[n][o].map(t=>[...t.slice(0,-1).reverse(),e])})});let a={ports:r,ways:i};return hs.set(e.id,a),a}(this.terrain,this.routes),this.random=nn(e),this.gunnery=new fe(this.random),this.traffic=new ys(this.lanes,this.routes,this.random),this.forces=new ra(this.terrain,this.routes,this.traffic,this.random)}get roughness(){return this.changing?function(e){let t=Math.floor(e/I),n=St(140,I,e-t*I),r=.22*Math.sin(e/31)*Math.sin(e/83);return P(F(we(t),we(t+1),n)+r,0,ge.length-1)}(this.sea.time):ge.indexOf(this.weather)}get hour(){return this.changing?function(e){return(Se+e/xe*24)%24}(this.sea.time):this.fixedHour}setChanging(e){this.weather=ge[Math.round(this.roughness)],this.fixedHour=this.hour,this.changing=e}get players(){return this.ships.filter(e=>this.profiles.has(e.id))}addPlayer(e=`corvette`,t=xr(),n=xs){let r=this.profiles.size,i=this.addShip(`pirate`,e,n.x+(n===xs?r*60:0),n.z,n.heading);return this.profiles.set(i.id,t),i}addMerchant(e,t,n,r){let i=this.addShip(`merchant`,`trader`,e,t,n);return r||(r=new vs(this.lanes,Math.floor(this.random()*this.lanes.ports.length),this.random)).replan({x:e,z:t},this.routes),this.merchants.set(i.id,new ha(i,r,this.random)),i}addCaptain(e,t,n,r,i){let a=this.addShip(e,t,n,r,i);return this.captains.set(a.id,new ar(a,this.random)),a}profile(e){return this.profiles.get(e)}respawn(e){let t=this.ship(e),n=this.profile(e);return!t||!n?null:(this.removeShip(e),this.players.length===0&&(this.traffic.stowAll(this),this.forces.stowAll(this),this.ships=[],this.captains.clear(),this.merchants.clear()),this.addPlayer(t.type.id,br(n)))}begin({ship:e,profile:t,voyage:n,clock:r=0}){this.sea.time=r,this.sea.strength=L(this.roughness);for(let e of[...this.ships])this.removeShip(e.id);this.crates=[],this.gunnery.balls=[],this.traffic=new ys(this.lanes,this.routes,this.random),this.forces=new ra(this.terrain,this.routes,this.traffic,this.random);let i=this.addPlayer(e,t);if(n){let{x:e,z:t}=n,r=this.terrain.heightAt(e,t)<-i.type.hull.spec.draft-1;i.restore(r?n:{...n,...xs,speed:0},this.sea.heightAt(e,t))}return i}static forBattle(t,n,r,i=`gale`,a=`day`){let o=new e(t,n);o.patrols=!1,o.weather=i,o.fixedHour=ye[a],o.sea.strength=L(o.roughness),o.arena=new x;for(let{contender:e,angle:t}of b(r)){let r=pe[n].start,i=()=>({x:Math.sin(t)*r,z:Math.cos(t)*r});for(;!o.isOpenWater(i().x,i().z);)r+=10;let{x:a,z:s}=i(),c=t+Math.PI/2,l=e.human?o.addPlayer(e.ship,xr(),{x:a,z:s,heading:c}):o.addCaptain(`pirate`,e.ship,a,s,c);o.arena.enlist(l.id,e)}return o}get merchantsAtSea(){return this.traffic.size}get merchantsAfloat(){return this.traffic.afloat}get strays(){return this.ships.filter(e=>e.alive&&!this.profiles.has(e.id)&&!this.traffic.owns(e.id)&&!this.forces.owns(e.id))}get forcesAfloat(){return this.forces.afloat}announce(e){this.events.push(e)}wantedLevelOf(e){return Er(this.profile(e.id)?.notoriety??0)}isHostile(e,t){if(this.arena)return this.arena.areEnemies(e.id,t.id);let[n,r]=this.profiles.has(e.id)?[e,t]:[t,e];return this.profiles.has(n.id)?this.profiles.has(r.id)?!1:r.foe===n.id||r.faction!==`pirate`&&this.wantedLevelOf(n)>0:function(e,t){return e===`pirate`!=(t===`pirate`)}(e.faction,t.faction)}mayHit(e,t){return this.profiles.has(e.id)&&!this.arena?!this.profiles.has(t.id):this.isHostile(e,t)}savedGame(e){let t=this.ship(e),n=this.profile(e);if(!t||!n)return null;let r=this.sea.time;return t.alive?{profile:n,ship:t.type.id,voyage:t.voyage(),clock:r}:{profile:br(n),ship:t.type.id,clock:r}}harbourOf(e){let t=e.alive?this.terrain.harbourAt(e.pose,75):null;return t?.kind===`navy`&&this.wantedLevelOf(e)>0?null:t}isSheltered(e){let t=this.terrain.harbourAt(e.pose,240)?.kind;return t===`haven`||t===`trade`&&e.sinceFired>ws&&this.wantedLevelOf(e)<3}welcomes({kind:e},t){let n=this.wantedLevelOf(t);return e===`haven`||(e===`trade`?n<3:n===0)}canTrade(e){let t=this.harbourOf(e);return t!==null&&e.speed<Ts&&(t.kind===`navy`||this.isSheltered(e))}repairPrice(e){return Math.ceil((e.type.health-e.health)*Tr)}trade(e,t){let n=this.ship(e),r=this.profile(e);if(!n||!r||!this.canTrade(n))return null;let{kind:i}=this.harbourOf(n);if(t.type===`pardon`){let e=ni(r);return i!==`haven`||r.notoriety===0||r.gold<e?null:(r.gold-=e,r.notoriety=0,r.pardons++,n)}if(t.type===`service`)return i===`navy`?(r.service=t.on,n):null;if(i===`navy`&&t.type!==`repair`)return null;if(t.type===`buy`||t.type===`unload`)return this.deal(n,r,t.type,t.good,t.units)?n:null;if(t.type===`sell`)return r.cargo===0?null:(r.gold+=r.cargo,r.cargo=0,n);if(t.type===`repair`){let e=this.repairPrice(n);return r.gold<e?null:(r.gold-=e,n.overhaul(),n)}if(t.id===n.type.id||gr(r.hold)>mr[t.id])return null;if(!r.owned.includes(t.id)){if(r.gold<Sr[t.id])return null;r.gold-=Sr[t.id],r.owned.push(t.id)}return this.changeShip(e,t.id)}deal(e,t,n,r,i){let a=this.harbourOf(e);if(!Number.isInteger(i)||i<1)return!1;if(n===`unload`)return t.hold[r]<i?!1:(t.hold[r]-=i,t.gold+=i*vr(a,r,this.sea.time),!0);let o=a.kind===`trade`?i*_r(a,r,this.sea.time):1/0;return t.gold<o||gr(t.hold)+i>mr[e.type.id]?!1:(t.hold[r]+=i,t.gold-=o,!0)}changeShip(e,t){let n=this.ship(e);if(!n)return null;let r=this.profile(e);this.removeShip(e);let i=this.addShip(n.faction,t,n.pose.x,n.pose.z,n.pose.heading);i.sunkShips=n.sunkShips,r&&this.profiles.set(i.id,r);for(let t of this.ships)t.foe===e&&(t.foe=i.id);return i}removeShip(e){this.ships=this.ships.filter(t=>t.id!==e),this.orders.delete(e),this.captains.delete(e),this.merchants.delete(e),this.profiles.delete(e)}ship(e){return this.ships.find(t=>t.id===e)}command(e,t){this.orders.set(e,{...t})}enemiesOf(e){return this.ships.filter(t=>t!==e&&t.alive&&this.isHostile(e,t))}nearestEnemy(e,t=()=>!0){return this.nearest(e,n=>this.isHostile(e,n)&&t(n))}nearest(e,t){let n=null;for(let r of this.ships)r!==e&&r.alive&&t(r)&&(!n||i(e.pose,r.pose)<i(e.pose,n.pose))&&(n=r);return n}standIn(e,t){let n=this.ship(e);t&&n?this.captains.set(e,new ar(n,this.random)):this.captains.delete(e)}ordersOf(e){return this.orders.get(e)??ac}passTime(){this.sea.time+=bs,this.wind=eo(this.sea.time),this.sea.strength+=(L(this.roughness)-this.sea.strength)*(1-Math.exp(-.5*bs))}stepCopy(){this.passTime();for(let e of this.ships){let{health:t}=e,n=e.masts.map(e=>({...e})),r=this.ordersOf(e.id);e.settle(r.aiming?bs:null),e.update(bs,r,this.sea,this.terrain,this.wind),e.health=t,e.masts.forEach((e,t)=>Object.assign(e,n[t]))}this.keepApart(),this.gunnery.coast(bs,this.sea)}step(){this.events=[],this.passTime();for(let[e,t]of this.captains){let n=this.ship(e);if(!n)continue;let r=this.forces.command(n,this),i=this.nearestEnemy(n,e=>this.isPrey(n,e)),a=this.ships.filter(e=>e!==n&&e.alive&&this.areFriends(n,e)),o={prey:r?.retreat?null:i,threat:r?.retreat?this.nearestEnemy(n):null,friends:a,leader:r?r.leader:this.arena?null:a.find(t=>t.id<e)??null,bound:r?.bound??(this.arena&&i?i.pose:null),urgent:r?.urgent??this.arena!==null};this.orders.set(e,t.decide(bs,o,this.terrain,this.routes))}for(let[e,t]of this.merchants){let n=this.ship(e);if(!n)continue;let r=this.nearestEnemy(n,e=>!this.isSheltered(e));this.orders.set(e,t.decide(bs,r,this.wind,this.terrain,this.routes))}for(let e of this.ships)this.follow(e,this.orders.get(e.id)??ac);return this.keepApart(),this.gunnery.update(bs,this.ships,this.sea,this.terrain,this.events,(e,t)=>this.mayHit(e,t)),this.arena?this.arena.record(this.events,this.sea.time)&&this.announce({type:`arenaOver`}):(this.judge([...this.events]),this.manageCrates()),this.clearAway(),this.patrols&&(this.traffic.update(bs,this),this.forces.update(bs,this)),this.events}areFriends(e,t){return this.arena?!this.arena.areEnemies(e.id,t.id):e.faction===t.faction&&!this.profiles.has(t.id)}isPrey(e,t){return t.faction===`merchant`&&this.terrain.harbourAt(t.pose,240)||this.isSheltered(t)&&(e.faction===`navy`||this.profiles.has(t.id))?!1:e.faction!==`pirate`||this.forces.wants(e,t)}judge(e){for(let t of e){if(t.type!==`hit`&&t.type!==`mastHit`&&t.type!==`sailHit`&&t.type!==`sunk`||t.byId===null)continue;let e=this.ship(t.shipId),n=this.ship(t.byId);if(!e||!n)continue;let r=this.profile(n.id),i=e.faction===`pirate`;if(r&&!i){let e=this.wantedLevelOf(n);ti(r),e===0&&this.announce({type:`wanted`,shipId:n.id})}if(r&&i&&this.enrage(e,n),t.type===`sunk`&&(i||this.forces.reportLoss(e.pose),e.faction===`merchant`&&this.forces.reportPrize(n.id),r)){if(r.sunk++,!i)r.notoriety+=Cr[e.type.id];else if(r.service){let t=Math.round(130*Cr[e.type.id]);r.gold+=t,this.announce({type:`bounty`,shipId:n.id,value:t})}}}}enrage(e,t){e.foe=t.id,this.forces.provoke(e.id,t.id,this)}follow(e,t){let{aiming:n}=t;if(e.settle(n?bs:null),n&&t.fire===n.side&&(this.gunnery.fire(e,n.side,null,t.aim,0,le(e,n,this.sea)),t.fire=null),t.fire){let{side:n,target:r}=this.chooseTarget(e,t.fire);this.gunnery.fire(e,n,r,t.aim,this.profiles.has(e.id)?rc:ic),t.fire=null}let r=this.profile(e.id);r&&(e.load=Math.min(1,gr(r.hold)/mr[e.type.id]));let i=e.alive;e.update(bs,t,this.sea,this.terrain,this.wind),i&&!e.alive&&this.events.push({type:`sunk`,shipId:e.id,byId:null})}takeAim(e,t,n){let r=this.nearestEnemy(e),a=t===`nearest`?n??(r?ce(e,r.pose).side:`port`):t,o=e.pose.heading+Math.PI/2*(a===`port`?1:-1),s=t=>no(o,Math.atan2(t.pose.x-e.pose.x,t.pose.z-e.pose.z)),c=t=>Math.abs(s(t))<.6&&i(e.pose,t.pose)<330,l=this.nearestEnemy(e,c)??this.nearest(e,c);return l?{side:a,turn:s(l),range:i(e.pose,l.pose)}:{side:a,turn:0,range:160}}chooseTarget(e,t){let n=t===`nearest`?l:[t],r=t=>n.some(n=>N(e,n,t.pose)),i=this.nearestEnemy(e,r)??(this.profiles.has(e.id)?this.nearest(e,t=>r(t)&&this.mayHit(e,t)):null);if(i)return{side:n.find(t=>N(e,t,i.pose)),target:i};if(t!==`nearest`)return{side:t,target:null};let a=this.nearestEnemy(e);return{side:a?ce(e,a.pose).side:`port`,target:null}}manageCrates(){for(let e of this.ships){if(this.profiles.has(e.id)||e.plundered||e.sinking<Es)continue;e.plundered=!0;let{value:t,pieces:n}=wr[e.type.id],{halfLength:r}=e.type.hull.spec;for(let i=0;i<n;i++){let a=i/n*Math.PI*2+this.random(),o=r*(.4+.9*this.random());this.crates.push({id:this.nextId++,x:e.pose.x+Math.sin(a)*o,z:e.pose.z+Math.cos(a)*o,value:Math.round(t/n*(.7+.6*this.random())),age:0})}}this.crates=this.crates.filter(e=>{e.age+=bs,e.x+=Math.sin(this.wind.angle)*.25*bs,e.z+=Math.cos(this.wind.angle)*.25*bs;let t=this.ships.find(t=>this.profiles.has(t.id)&&t.alive&&this.reaches(t,e));if(t){this.profiles.get(t.id).cargo+=e.value;let n={x:e.x,y:this.sea.heightAt(e.x,e.z),z:e.z};this.events.push({type:`plunder`,at:n,shipId:t.id,value:e.value})}return!t&&e.age<ec})}reaches(e,t){let{halfLength:n,halfWidth:r}=e.type.hull.spec,i=t.x-e.pose.x,a=t.z-e.pose.z,o=i*Math.sin(e.pose.heading)+a*Math.cos(e.pose.heading),s=i*Math.cos(e.pose.heading)-a*Math.sin(e.pose.heading);return Math.abs(o)<n+tc&&Math.abs(s)<r+tc}keepApart(){for(let e=0;e<this.ships.length;e++)for(let t=e+1;t<this.ships.length;t++){let n=this.ships[e],r=this.ships[t],a=i(n.pose,r.pose)||1,o=nc*(n.type.hull.spec.halfLength+r.type.hull.spec.halfLength)-a;if(o<=0)continue;let s=o*2*bs/a,c=(r.pose.x-n.pose.x)*s,l=(r.pose.z-n.pose.z)*s;r.pose.x+=c,r.pose.z+=l,n.pose.x-=c,n.pose.z-=l,n.speed*=Math.exp(-.016666666666666666),r.speed*=Math.exp(-.016666666666666666)}}clearAway(){let{players:e}=this;for(let t of[...this.ships]){if(e.includes(t))continue;let n=t.alive&&this.patrols&&!this.traffic.owns(t.id)&&!this.forces.owns(t.id)&&e.every(e=>i(e.pose,t.pose)>Ss);(t.gone||n)&&this.removeShip(t.id)}}spawnNear(e,t,n=`navy`){for(let r=0;r<80;r++){let i=e.pose.heading+(this.random()-.5)*(1+r*.08),a=Cs+r*3,o=e.pose.x+Math.sin(i)*a,s=e.pose.z+Math.cos(i)*a;if(!this.isOpenWater(o,s)||this.ships.some(e=>Math.hypot(e.pose.x-o,e.pose.z-s)<70))continue;let c=i+Math.PI/2;if(t===`trader`)return this.addMerchant(o,s,c);let l=this.addCaptain(n,t,o,s,c);return l.foe=e.id,l}return null}isOpenWater(e,t){return!this.terrain.harbourAt({x:e,z:t},240)&&[0,1,2,3,4,5].every(n=>this.terrain.heightAt(e+Math.sin(n)*45,t+Math.cos(n)*45)<-12)}addShip(e,t,n,r,i){let a=new To(this.nextId++,e,t,n,this.sea.heightAt(n,r),r,i);return a.mends=!this.arena,this.ships.push(a),a}},sc=120,cc=.06,lc=25,uc=60,dc=[`x`,`z`,`heading`,`course`,`speed`,`turnSpeed`,`sail`,`rudder`];function fc({pose:e,course:t,speed:n,turnSpeed:r,sail:i,rudder:a}){return{x:e.x,z:e.z,heading:e.heading,course:t,speed:n,turnSpeed:r,sail:i,rudder:a}}function pc(e,t,n){e.pose.x+=t.x*n,e.pose.z+=t.z*n,e.pose.heading+=t.heading*n,e.course+=t.course*n,e.speed+=t.speed*n,e.turnSpeed+=t.turnSpeed*n,e.sail+=t.sail*n,e.rudder+=t.rudder*n}var mc=class{world;tick=0;memory=[];errors=new Map;states=[];events=[];known=!1;behind=0;constructor({seed:e,map:t,contenders:n,weather:r,time:i},a){this.world=oc.forBattle(e,t,n,r,i),this.world.arena.catchUp(a)}receiveState(e,t){(!this.known||Math.abs(e-this.tick)>uc)&&this.jumpTo(e),this.known=!0,this.behind+=(e-this.tick-this.behind)*.1,this.states.push({tick:e,ships:t})}receiveEvents(e,t){this.events.push({tick:e,events:t})}get pace(){return 1+P(this.behind*.02,-.1,.1)}get ready(){return this.known}step(e){let{world:t}=this;for(this.tick++,e&&t.command(e.shipId,{...e.orders,fire:null}),t.stepCopy(),this.correct(),this.memory.push({tick:this.tick,ships:new Map(t.ships.map(e=>[e.id,fc(e)]))}),this.memory.length>sc&&this.memory.shift();this.states.length>0&&this.states[0].tick<=this.tick;)this.compare(this.states.shift(),e?.shipId??null);let n=[];for(;this.events.length>0&&this.events[0].tick<=this.tick;)n.push(...this.events.shift().events);for(let e of n)this.repeat(e);return t.arena.record(n,t.sea.time),n}jumpTo(e){this.world.sea.time+=(e-this.tick)*bs,this.tick=e,this.behind=0,this.memory=[],this.errors.clear(),this.states.length=0}correct(){for(let[e,t]of this.errors){let n=this.world.ship(e);if(n){pc(n,t,cc);for(let n of dc){let r=t[n]*cc;t[n]-=r;for(let{ships:t}of this.memory)t.has(e)&&(t.get(e)[n]+=r)}}}}compare({tick:e,ships:t},n){let{world:r}=this,i=this.memory.find(t=>t.tick===e)?.ships,a=(this.tick-e)*bs;for(let e of[...r.ships])t.some(({id:t})=>t===e.id)||r.removeShip(e.id);for(let e of t){let t=r.ship(e.id);if(!t)continue;let o=i?.get(e.id),s=Object.fromEntries(dc.map(n=>[n,e[n]-(o??fc(t))[n]]));for(let e of[`heading`,`course`])s[e]=no(0,s[e]);if(!o||Math.hypot(s.x,s.z)>lc){pc(t,s,1),this.errors.delete(e.id);for(let{ships:t}of this.memory)t.delete(e.id)}else this.errors.set(e.id,s);t.health=Math.min(e.health,t.type.health),t.volleys=e.volleys,Math.abs(t.sinking-e.sinking)>.5&&(t.sinking=e.sinking),t.reload.port=Math.max(0,e.port-a),t.reload.starboard=Math.max(0,e.starboard-a),t.masts.forEach((t,n)=>{let r=e.masts[n]??1;t.fallen=r<0,t.fallen?t.fallSide=r===-1?1:-1:t.canvas=r}),e.id!==n&&r.command(e.id,{sail:e.wantedSail,rudder:e.wantedRudder,fire:null,aim:`hull`})}}repeat(e){let{gunnery:t}=this.world;if(e.type===`shot`){let n=this.world.ship(e.byId);n&&t.repeat(n,e.at,e.direction,e.volley)}else(e.type===`hit`||e.type===`mastHit`||e.type===`splash`||e.type===`landHit`)&&t.land(e.at)}},hc=4,gc=60,_c=2,vc=class{mirror=null;seat=-1;shipId=-1;link=null;hello;connect;actions;over=!1;connecting=!1;silent=0;away=0;sincePing=0;lastOrders=``;sinceOrders=0;constructor(e,t,n){this.hello=e,this.connect=t,this.actions=n}async join(){this.take(await this.connect())}take(e){if(this.over)return e.close();this.link=e,this.silent=this.away=0,this.lastOrders=``,e.onMessage=t=>{if(e!==this.link)return;this.silent=0;let n=function(e){return bt(()=>{let t=et(JSON.parse(e));switch(t.type){case`welcome`:return{type:`welcome`,seat:tt(t.seat)};case`refused`:return{type:`refused`,reason:nt(t.reason,200)};case`plan`:return{type:`plan`,plan:mt(t.plan)};case`design`:return{type:`design`,seat:tt(t.seat),design:ct(t.design)};case`battle`:{let e=it(t.log,9).map(e=>{let[t,n,r]=it(e,3);return[tt(t),tt(n),r===null?null:tt(r)]});return{type:`battle`,battle:{...mt(t.battle),seed:tt(et(t.battle).seed)},log:e}}case`events`:return{type:`events`,tick:tt(t.tick),events:it(t.events,2e3).map(yt)};case`state`:return{type:`state`,tick:tt(t.tick),ships:it(t.ships,9).map(ht)};case`ping`:return{type:`ping`};default:throw new z}})}(t);n?this.receive(n):this.end(`The host sent something this game does not understand.`)},e.onClose=()=>{e!==this.link||this.over||(this.link=null,this.actions.lost())},this.send({type:`hello`,...this.hello})}receive(e){switch(e.type){case`welcome`:this.seat=e.seat;return;case`refused`:return this.end(e.reason);case`plan`:return this.mirror=null,this.actions.plan(e.plan,this.seat);case`design`:return this.actions.design(e.seat,e.design);case`battle`:{let t=new mc(e.battle,e.log),n=t.world.arena.shipOf(this.seat);return n===null?this.end(`There is no ship for you.`):(this.mirror=t,this.shipId=n,this.actions.battle(t,n))}case`events`:return this.mirror?.receiveEvents(e.tick,e.events);case`state`:return this.mirror?.receiveState(e.tick,e.ships)}}choose(e,t,n){Object.assign(this.hello,{ship:e,team:t}),this.send({type:`choose`,ship:e,team:t,ready:n})}step(e){let{mirror:t}=this;if(!t?.ready)return[];if(this.sinceOrders++,e.fire||this.sinceOrders>=_c){let t=R({type:`orders`,orders:e});(e.fire||t!==this.lastOrders)&&this.link?.send(t),this.lastOrders=t,this.sinceOrders=0}return t.step({shipId:this.shipId,orders:e})}update(e){if(this.over)return;if(this.link){this.silent+=e,this.sincePing+=e,this.sincePing>2&&(this.sincePing=0,this.send({type:`ping`})),this.silent>8&&this.link.close();return}if(this.seat<0)return;let t=Math.floor(this.away/hc);if(this.away+=e,this.away>gc)return this.end(`The connection to the host is lost.`);this.connecting||Math.floor(this.away/hc)===t||(this.connecting=!0,this.connect().then(e=>this.take(e)).catch(()=>{}).finally(()=>this.connecting=!1))}leave(){this.over=!0,this.mirror=null,this.link?.close()}end(e){this.over||(this.leave(),this.actions.ended(e))}send(e){this.link?.send(R(e))}},yc=6,bc=2,xc=40,Sc=120,Cc=class{guests=[];plan;design;actions;battle=null;lastSeat=0;sincePing=0;second=0;constructor(e,t,n){this.plan=e,this.design=t,this.actions=n}accept(e){let t=null;e.onMessage=n=>{let r=function(e){return bt(()=>{let t=et(JSON.parse(e));switch(t.type){case`hello`:{let{token:e,name:n,ship:r,team:i,design:a}=t;return{type:`hello`,token:nt(e,64),name:at(nt(n,200)),ship:lt(r),team:ut(i),design:ct(a)}}case`choose`:return{type:`choose`,ship:lt(t.ship),team:ut(t.team),ready:t.ready===!0};case`orders`:return{type:`orders`,orders:dt(t.orders)};case`ping`:return{type:`ping`};default:throw new z}})}(n);if(!r||t&&++t.messages>Sc)return e.close();t?this.receive(t,r):r.type===`hello`&&(t=this.welcome(e,r))},e.onClose=()=>{t?.link===e&&this.lose(t)}}welcome(e,{token:t,name:n,ship:r,team:i,design:a}){let o=t=>(wc(e,{type:`refused`,reason:t}),null),s=this.guests.find(e=>e.token===t);if(s){let t=s.link;s.link=e,t?.close(),this.actions.say(`${this.nameOf(s)} is back.`)}else{if(this.battle)return o(`They are fighting already. Try again after the battle.`);let c=this.lastSeat+1;if(!this.actions.seat({name:this.freeName(n),ship:r,team:i,human:!0,seat:c,ready:!1}))return o(`There is no room left.`);this.lastSeat=c,s={seat:c,token:t,link:e,design:a,silent:0,waiting:[],messages:0},this.guests.push(s),this.actions.design(c,a),this.tellAll({type:`design`,seat:c,design:a})}Object.assign(s,{silent:0,waiting:[]}),wc(e,{type:`welcome`,seat:s.seat}),wc(e,{type:`design`,seat:0,design:this.design});for(let t of this.guests)t!==s&&wc(e,{type:`design`,seat:t.seat,design:t.design});if(this.battle){let{battle:t,world:n}=this.battle;this.standIn(s,!1),wc(e,{type:`battle`,battle:t,log:n.arena.log})}else this.sharePlan();return s}receive(e,t){if(e.silent=0,t.type===`orders`&&e.waiting.length<xc&&e.waiting.push(t.orders),t.type!==`choose`||this.battle)return;let n=this.contenderOf(e);n&&(Object.assign(n,{ship:t.ship,team:t.team,ready:t.ready}),this.actions.changed(),this.sharePlan())}lose(e){e.link=null;let t=this.nameOf(e);this.battle?(this.standIn(e,!0),this.actions.say(`${t} is gone. The computer takes over.`)):this.remove(e)}remove(e){this.guests.splice(this.guests.indexOf(e),1),this.actions.left(e.seat),this.sharePlan()}dismiss(e){let t=this.guests.find(t=>t.seat===e);if(!t)return;let{link:n}=t;t.link=null,n&&wc(n,{type:`refused`,reason:`The host has closed your place.`}),this.remove(t)}sharePlan(){this.battle||this.tellAll({type:`plan`,plan:this.plan})}begin(e,t){this.battle={battle:e,world:t,tick:0,events:[]};for(let e of this.guests)e.waiting=[];this.tellAll({type:`battle`,battle:e,log:[]})}finish(){if(this.battle){this.battle=null;for(let e of this.guests.filter(({link:e})=>!e))this.remove(e);for(let e of this.plan.contenders)e.seat&&(e.ready=!1);this.actions.changed(),this.sharePlan()}}beforeStep(){if(!this.battle)return;let{world:e}=this.battle;for(let t of this.guests){let n=t.waiting.shift();for(;n&&!n.fire&&t.waiting.length>0;)n=t.waiting.shift();let r=this.shipOf(t);n&&r!==null&&e.command(r,n)}}afterStep(e){let{battle:t}=this;if(!t)return;t.tick++,t.events.push(...e);let{tick:n}=t;n%bc===0&&t.events.length>0&&(this.tellAll({type:`events`,tick:n,events:t.events}),t.events=[]),n%yc===0&&this.tellAll({type:`state`,tick:n,ships:function(e){return e.ships.map(t=>function(e,t){let{id:n,pose:r,course:i,speed:a,turnSpeed:o,sail:s,rudder:c,health:l,sinking:u,reload:d,volleys:f}=e,p=e.masts.map(({canvas:e,fallen:t,fallSide:n})=>t?n>0?-1:-2:e);return{id:n,x:r.x,z:r.z,heading:r.heading,course:i,speed:a,turnSpeed:o,sail:s,rudder:c,health:l,sinking:u,...d,volleys:f,wantedSail:t.sail,wantedRudder:t.rudder,masts:p}}(t,e.ordersOf(t.id)))}(t.world)},!0)}update(e){if(this.second+=e,this.second>1){this.second=0;for(let e of this.guests)e.messages=0}for(let t of[...this.guests])t.link&&(t.silent+=e,t.silent>8&&t.link.close());this.sincePing+=e,this.sincePing<2||(this.sincePing=0,this.tellAll({type:`ping`}))}close(){this.tellAll({type:`refused`,reason:`The host has left.`});let e=this.guests.splice(0);this.battle=null;for(let{link:t}of e)t?.close()}tellAll(e,t=!1){let n=R(e);for(let{link:e}of this.guests)e?.send(n,t)}standIn(e,t){let n=this.shipOf(e);n!==null&&this.battle.world.standIn(n,t)}shipOf({seat:e}){return this.battle?.world.arena?.shipOf(e)??null}contenderOf({seat:e}){return this.plan.contenders.find(t=>t.seat===e)}nameOf(e){return this.contenderOf(e)?.name??`Someone`}freeName(e){let t=e=>this.plan.contenders.some(t=>t.name===e),n=e;for(let r=2;t(n);r++)n=`${e} ${r}`;return n}};function wc(e,t){e.send(R(t))}function Tc(e){return e.code!==`Backspace`||e.repeat||e.defaultPrevented?!1:!(e.target instanceof HTMLInputElement&&e.target.type===`text`)}function Ec(e,t){window.addEventListener(`keydown`,n=>{!e.hidden&&Tc(n)&&(n.preventDefault(),t())})}function el(e){e.tabIndex=-1,e.addEventListener(`keydown`,t=>{Tc(t)&&e.close()})}function tl(e){e.addEventListener(`keydown`,t=>{let n={ArrowDown:1,KeyS:1,ArrowUp:-1,KeyW:-1}[t.code];if(!n)return;t.preventDefault();let r=[...e.querySelectorAll(`button:enabled`)].filter(e=>e.offsetParent!==null);r[(r.indexOf(document.activeElement)+n+r.length)%r.length].focus()})}var nl=class{dialog=document.getElementById(`result`);constructor(e){for(let[t,n]of[[`again`,e.again],[`lobby`,e.lobby],[`start`,e.leave]])document.getElementById(`result-${t}`).addEventListener(`click`,()=>{this.dialog.close(),n()});tl(this.dialog),el(this.dialog)}show(e,t,n){let{standings:r,afloat:i}=e,a=r.some(({contender:t})=>n(t)&&e.hasWon(t)),[o]=i;this.dialog.querySelector(`h2`).textContent=a?`Victory!`:o?o.team?`The ${o.team} team wins`:`${o.name} wins`:`Nobody is left afloat`;let s=r.map(({contender:e,sunk:r,lostAt:i})=>{let{name:a,ship:o,team:s}=e,c=document.createElement(`tr`);c.classList.toggle(`you`,n(e));let l=i===null?`Afloat`:`${Math.round(i-t)} s`;for(let e of[a,h[o].name,s??`-`,String(r),l])c.insertCell().textContent=e;return c});this.dialog.querySelector(`tbody`).replaceChildren(...s),this.dialog.open||this.dialog.showModal()}close(){this.dialog.close()}},rl=class{panel=document.getElementById(`harbour`);onTrade;shown=``;constructor(e){this.onTrade=e,this.panel.addEventListener(`keydown`,e=>{let t={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.code],n=Tc(e)||e.code===`KeyH`;t&&this.moveFocus(t),n&&document.activeElement.blur(),(t||n)&&e.preventDefault(),(t||n||e.code===`Space`||e.code===`Enter`)&&e.stopPropagation()})}focus(){this.panel.querySelector(`button:enabled`)?.focus()}update(e,t){let n=e.harbourOf(t),r=e.profile(t.id);if(this.panel.hidden=!n||!r,!n||!r)return;let i=e.wantedLevelOf(t),a=!e.welcomes(n,t),o=n.kind===`navy`||e.isSheltered(t),s=e.canTrade(t),c=e.repairPrice(t),l=c===0&&t.rigShare>.99,u=n.kind===`navy`?[]:or.map(t=>vr(n,t,e.sea.time)),d=JSON.stringify([n.name,a,o,s,r,c,l,u,t.type.id]);if(d===this.shown)return;this.shown=d;let f=this.buttons().indexOf(document.activeElement);if(this.panel.replaceChildren(),this.text(`h2`,n.name),a)this.text(`p`,`You are wanted. Nobody here will deal with you. Buy a pardon in a pirate haven.`);else if(!s)this.text(`p`,o?`Take in sail (S) and slow down to trade.`:`They saw you fire your guns. Hold your fire for a minute.`);else{if(n.kind!==`navy`&&this.sellPlunder(r),this.button(l?`Ship is in good repair`:`Repair everything for ${c} gold`,!l&&r.gold>=c,{type:`repair`}),n.kind===`navy`&&this.offerService(r),n.kind===`haven`&&r.notoriety>0){let e=ni(r);this.button(`Buy a pardon for ${e} gold${i>0?` (${`★`.repeat(i)})`:``}`,r.gold>=e,{type:`pardon`})}n.kind!==`navy`&&(this.market(n,r,t,e.sea.time),this.shipyard(r,t))}f>=0&&this.focusNear(f)}sellPlunder({cargo:e}){this.button(e>0?`Sell plunder for ${e} gold`:`No plunder to sell`,e>0,{type:`sell`})}offerService({service:e}){this.text(`h3`,`Letter of marque`),this.text(`p`,e?`You sail for the navy. Every pirate you sink brings a bounty. Attack merchants or the navy, and it is over.`:`Hunt pirates for the navy and earn a bounty for each one. Pirates will not like it.`),this.button(e?`Give the letter back`:`Enter the service`,!0,{type:`service`,on:!e})}market(e,{gold:t,hold:n},r,i){let a=mr[r.type.id]-gr(n);this.text(`h3`,`Market, ${gr(n)} of ${mr[r.type.id]} loaded`);for(let r of or){let o=vr(e,r,i),s=n[r],c=document.createElement(`div`);c.className=`good`;let l=document.createElement(`span`);if(l.textContent=`${il(r)}${s>0?` (${s})`:``}`,l.title=`Wanted in ${yr(r).filter(t=>t!==e.name).join(` and `)}`,c.append(l),e.kind===`trade`){let n=_r(e,r,i),o=Math.min(a,Math.floor(t/n));this.button(`Buy ${n}`,o>=1,{type:`buy`,good:r,units:1},c,`Buy one unit of ${r} for ${n} gold`),this.button(o>1?`Buy ${o}×`:`Buy all`,o>1,{type:`buy`,good:r,units:o},c,`Buy ${o} units of ${r} for ${o*n} gold`)}this.button(s>0?`Sell all ${o}`:`Sell ${o}`,s>0,{type:`unload`,good:r,units:s},c,`Sell all ${r} for ${o} gold a unit`),this.panel.append(c)}if(e.kind===`trade`){let t=or.filter(t=>n[t]>0&&!yr(t).includes(e.name));for(let e of t)this.text(`p`,`${il(e)} is wanted in ${yr(e).join(` and `)}.`)}}shipyard({gold:e,hold:t,owned:n},{type:r}){this.text(`h3`,`Shipyard`);for(let i of m){let a=h[i],o=l.reduce((e,t)=>e+a.guns[t].length,0),s=`${a.name}, ${o} guns`,c=gr(t)<=mr[i];i===r.id?this.button(`${s}: your ship`,!1,{type:`ship`,id:i}):c?n.includes(i)?this.button(`${s}: take over`,!0,{type:`ship`,id:i}):this.button(`${s}: ${Sr[i]} gold`,e>=Sr[i],{type:`ship`,id:i}):this.button(`${s}: hold too small`,!1,{type:`ship`,id:i})}}text(e,t){let n=document.createElement(e);n.textContent=t,this.panel.append(n)}button(e,t,n,r=this.panel,i){let a=document.createElement(`button`);a.textContent=e,a.disabled=!t,i&&a.setAttribute(`aria-label`,i),a.addEventListener(`click`,e=>{e.detail>0&&a.blur(),this.onTrade(n)}),r.append(a)}buttons(){return[...this.panel.querySelectorAll(`button`)]}moveFocus(e){let t=this.buttons(),n=t.indexOf(document.activeElement);for(let r=n+e;r>=0&&r<t.length;r+=e)if(!t[r].disabled){t[r].focus(),t[r].scrollIntoView({block:`nearest`});return}}focusNear(e){this.buttons().map((t,n)=>({button:t,away:Math.abs(n-e)})).filter(({button:e})=>!e.disabled).sort((e,t)=>e.away-t.away)[0]?.button.focus()}};function il(e){return e[0].toUpperCase()+e.slice(1)}var al=1500,ol={navy:`#1f4f9c`,merchant:`#2b7a4f`,pirate:`#3a2530`},sl={haven:`#a3261c`,trade:`#2b7a4f`,navy:`#1f4f9c`},cl=`#4b3420`,ll=class{course=null;panel=document.getElementById(`chart`);canvas=this.panel.querySelector(`canvas`);paper=null;across=1;constructor(){this.canvas.addEventListener(`click`,e=>{let t=this.canvas.getBoundingClientRect(),n={x:(.5-(e.clientX-t.left)/t.width)*this.across,z:(.5-(e.clientY-t.top)/t.height)*this.across},r=this.course&&Math.hypot(this.course.x-n.x,this.course.z-n.z)<this.across*.02;this.course=r?null:n}),this.panel.querySelector(`button`).addEventListener(`click`,()=>this.toggle(!1))}get open(){return!this.panel.hidden}toggle(e=!this.open){this.panel.hidden=!e}draw(e,t){if(!this.open)return;this.paper?.world!==e&&(this.paper={world:e,canvas:function(e,t){let n=1400,r=e.map.chart,i=document.createElement(`canvas`);i.width=i.height=n;let a=i.getContext(`2d`),o=a.createImageData(n,n),s=(t,i)=>{let a=(.5-t/n)*r,o=(.5-i/n)*r;return Math.max(Math.abs(a),Math.abs(o))<3995?e.heightAt(a,o):-28};for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=s(t,e),i=[233,214,172];if(r>-9&&(i=[205,214,186]),r>-3.2&&(i=[186,206,184]),r>0){let n=Math.max(-26,Math.min(26,(r-s(t+4,e+4))*-5));i=r<3?[226,190,122]:[166+n,160+n,98+n*.7]}(r>0!=s(t+2,e)>0||r>0!=s(t,e+2)>0)&&(i=[75,52,32]);let a=1-.16*Math.max(0,Math.hypot(t/n-.5,e/n-.5)*2-.75),c=(t*7919^e*104729)%11-5,l=(e*n+t)*4;for(let e=0;e<3;e++)o.data[l+e]=i[e]*a+c*.6;o.data[l+3]=255}a.putImageData(o,0,0),a.scale(2,2);let c=({x:e,z:t})=>[(.5-e/r)*700,(.5-t/r)*700];a.strokeStyle=`rgba(75, 52, 32, 0.16)`,a.lineWidth=.8;for(let e=1;e<7;e++)a.beginPath(),a.moveTo(e*100,0),a.lineTo(e*100,700),a.moveTo(0,e*100),a.lineTo(700,e*100),a.stroke();a.strokeStyle=`rgba(43, 122, 79, 0.55)`,a.lineWidth=1.4,a.setLineDash([2,5]),t.ports.forEach(({anchorage:e},n)=>{for(let r of t.ways[n].slice(n+1).flat()){a.beginPath(),a.moveTo(...c(e));for(let e of r)a.lineTo(...c(e));a.stroke()}}),a.setLineDash([]),a.strokeStyle=cl,a.lineWidth=2.5,a.strokeRect(9,9,682,682),a.lineWidth=.8,a.strokeRect(14,14,672,672),a.textAlign=`center`;let l=(e,t,n,r)=>{a.font=r;let i=a.measureText(e).width/2+20;t=Math.min(700-i,Math.max(i,t)),a.lineWidth=4,a.strokeStyle=`rgba(238, 222, 184, 0.85)`,a.strokeText(e,t,n),a.fillStyle=cl,a.fillText(e,t,n)};e.map.islands.forEach((t,n)=>{if(!t.name)return;let[i,a]=c(t),o=e.harbours.find(e=>e.island===n),s=o?Math.sin(o.angle)*22:0,u=t.radius/r*700,d=t.radius>=200?5:o&&Math.cos(o.angle)<0?-u-6:u+16;l(t.name,i+s,a+d,`italic 600 15px Georgia, serif`)});for(let t of e.harbours){let[e,n]=c(t.dock);a.strokeStyle=sl[t.kind],a.lineWidth=1.8,a.beginPath(),a.arc(e,n-6.5,1.8,0,7),a.moveTo(e,n-4.5),a.lineTo(e,n+7),a.moveTo(e-4,n-2),a.lineTo(e+4,n-2),a.moveTo(e-7,n+2),a.quadraticCurveTo(e-5,n+7,e,n+7),a.quadraticCurveTo(e+5,n+7,e+7,n+2),a.stroke(),l(t.name,e-Math.sin(t.angle)*34,n-Math.cos(t.angle)*20+4,`13px Georgia, serif`)}if(e.map.whirlpool){a.strokeStyle=`rgba(31, 79, 156, 0.6)`,a.lineWidth=2;for(let e=0;e<3;e++){a.beginPath();for(let t=0;t<7;t+=.1){let n=95*Math.exp(-t*.38),r=t+e*Math.PI*2/3;a.lineTo(350-Math.sin(r)*n,350-Math.cos(r)*n)}a.stroke()}}a.save(),a.translate(72,626);for(let e=0;e<8;e++){let t=e%2==0?36:22;a.fillStyle=e%2==0?cl:`#a3261c`,a.beginPath(),a.moveTo(0,-t),a.lineTo(4.5,-6),a.lineTo(0,0),a.lineTo(-4.5,-6),a.fill(),a.rotate(Math.PI/4)}return a.restore(),l(`N`,72,584,`600 15px Georgia, serif`),i}(e.terrain,e.lanes)});let n=this.across=e.terrain.map.chart,{canvas:r}=this,a=Math.round(r.clientWidth*Math.min(window.devicePixelRatio,2));r.width!==a&&(r.width=r.height=a);let o=r.getContext(`2d`);o.setTransform(1,0,0,1,0,0),o.drawImage(this.paper.canvas,0,0,a,a);let s=a/700;o.scale(s,s);let c=({x:e,z:t})=>[(.5-e/n)*700,(.5-t/n)*700];if(this.course){let[e,n]=c(this.course);o.strokeStyle=`#a3261c`,o.lineWidth=2,o.setLineDash([7,6]),o.beginPath(),o.moveTo(...c(t.pose)),o.lineTo(e,n),o.stroke(),o.setLineDash([]),o.lineWidth=4,o.beginPath(),o.moveTo(e-7,n-7),o.lineTo(e+7,n+7),o.moveTo(e+7,n-7),o.lineTo(e-7,n+7),o.stroke()}o.fillStyle=`#b0801f`;for(let t of e.crates)o.beginPath(),o.arc(...c(t),2.2,0,7),o.fill();for(let n of e.ships){if(!n.alive||n===t||i(n.pose,t.pose)>1500)continue;let r=e.arena&&!e.isHostile(n,t)?ol.merchant:ol[n.faction];ul(o,c(n.pose),n,r)}ul(o,c(t.pose),t,`#a3261c`)}};function ul(e,[t,n],r,i){let a=e=>Math.min(690,Math.max(10,e)),o=.75+r.type.hull.spec.halfLength/40;e.save(),e.translate(a(t),a(n)),e.rotate(-r.pose.heading),e.scale(o,o),e.fillStyle=i,e.strokeStyle=`#f6ead0`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-11),e.quadraticCurveTo(6,-2,4.5,9),e.lineTo(-4.5,9),e.quadraticCurveTo(-6,-2,0,-11),e.fill(),e.stroke(),e.restore()}var dl=43,fl=28,pl=400;function ml(e){let t=document.getElementById(e);if(!t)throw Error(`Missing element #${e}`);return t}var hl=class{speed=ml(`speed`);sail=ml(`sail`);wind=ml(`wind-arrow`);windText=ml(`wind-text`);hull=ml(`hull`);rig=ml(`rig`);aim=ml(`aim`);harbour=ml(`harbour-text`);guns=l.map(e=>{let t=ml(`gun-${e}`);return{side:e,group:t,load:t.querySelector(`.load`)}});marks;enemy=ml(`enemy`);enemyHull=ml(`enemy-hull`);enemyRig=ml(`enemy-rig`);enemyText=ml(`enemy-text`);purse=ml(`purse`);message=ml(`message`);frames=ml(`frames`);messageTime=0;frameTime=1/60;constructor(){let e=ml(`marks`);this.marks=Array.from({length:fl},()=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`circle`);return e.append(t),t})}say(e,t){this.message.textContent=e,this.message.classList.add(`visible`),this.messageTime=t}clearMessage(){this.messageTime=0}update(e,t,n,r,a,o){let{wind:s}=e;this.messageTime-=o,this.messageTime<=0&&this.message.classList.remove(`visible`),this.frameTime+=(o-this.frameTime)*.05,this.frames.textContent=`${Math.round(1/this.frameTime)} fps`;let c=Er(n.notoriety);this.purse.textContent=e.arena?function(e){let{afloat:t}=e,n=g.map(e=>[e,t.filter(t=>t.team===e).length]),r=t.filter(({team:e})=>!e).length,i=n.filter(([,e])=>e>0).map(([e,t])=>`${e[0].toUpperCase()}${e.slice(1)} ${t}`);return r>0&&i.push(`${i.length>0?`Alone`:`Everyone for themselves`} ${r}`),`Afloat: ${i.join(` · `)}`}(e.arena):`Gold ${n.gold} · Plunder ${n.cargo} · Hold ${gr(n.hold)}/${mr[t.type.id]} · ${n.service?`In the service of the navy`:`Wanted ${`★`.repeat(c)}${`☆`.repeat(5-c)}`} · Sunk ${n.sunk}`,this.speed.textContent=`${(t.speed*1.94).toFixed(0)} kn`,this.sail.textContent=`${Math.round(t.sail*100)} %`,this.wind.style.transform=`rotate(${-no(t.pose.heading,s.angle)}rad)`;let l=Co(t.pose.heading,s,t.type.upwind);this.windText.textContent=l>.85?`good wind`:l>.5?`fair wind`:`head wind`,this.aim.textContent=r,this.hull.style.width=`${t.hullShare*100}%`,this.rig.style.width=`${t.rigShare*100}%`;for(let{side:e,group:n,load:r}of this.guns)n.style.display=t.type.guns[e].length>0?``:`none`,n.classList.toggle(`ready`,t.reload[e]===0),r.style.transform=`scaleX(${1-t.reload[e]/t.type.reload})`;let u=e=>i(e.pose,t.pose)<al,d=e.ships.filter(e=>e!==t&&e.alive&&u(e)),f=d.filter(n=>e.isHostile(n,t)),p=e.nearest(t,e=>f.includes(e)&&e.faction!==`merchant`)??e.nearest(t,u);this.enemy.hidden=!p,p&&(this.enemyHull.style.width=`${p.hullShare*100}%`,this.enemyRig.style.width=`${p.rigShare*100}%`,this.enemyText.textContent=`${gl(p,e)}, ${Math.round(i(p.pose,t.pose))} m${d.length>1?` (+${d.length-1})`:``}`,this.enemy.classList.toggle(`hostile`,f.includes(p)&&p.faction!==`merchant`)),this.drawMarks(e,t,d,a)}drawMarks(e,t,n,r){let i=0,a=(e,n,r)=>{let a=this.marks[i++];if(!a)return;let{x:o,y:s}=function(e,t){let n=no(e.heading,Math.atan2(t.x-e.x,t.z-e.z));return{x:-Math.sin(n)*dl,y:-Math.cos(n)*dl}}(t.pose,e);a.setAttribute(`class`,n),a.setAttribute(`r`,String(r)),a.setAttribute(`cx`,o.toFixed(1)),a.setAttribute(`cy`,s.toFixed(1))},o=e=>Math.hypot(e.x-t.pose.x,e.z-t.pose.z),[s]=e.terrain.harbours.filter(n=>e.welcomes(n,t)).sort((e,t)=>o(e.dock)-o(t.dock));s&&(a(s.dock,`harbour`,4),this.harbour.textContent=`${s.name}, ${Math.round(o(s.dock))} m`),r&&a(r,`course`,3.4);for(let r of n){let n=r.faction!==`merchant`&&e.isHostile(r,t);a(r.pose,n?`enemy`:e.arena?`friend`:r.faction,n?3.6:3)}for(let t of e.crates)o(t)<pl&&a(t,`plunder`,1.8);for(let e=i;e<this.marks.length;e++)this.marks[e].setAttribute(`r`,`0`)}};function gl({id:e,faction:t,type:n},r){let i=r.arena?.contender(e);return i?`${i.name}${i.team?` (${i.team})`:``}, ${n.name.toLowerCase()}`:t===`merchant`?n.name:`${t===`navy`?`Navy`:`Pirate`} ${n.name.toLowerCase()}`}var _l=.2,vl=.42,yl=95,bl={Space:`nearest`,KeyQ:`port`,KeyE:`starboard`},xl=class{onKey=()=>{};aim=`hull`;held=new Set;sail=.5;fire=null;trigger=null;aiming=null;atHelm=!1;sight=null;aimSpeed={turn:0,range:0};takeAim=()=>null;constructor(){window.addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey||e.altKey)&&!(e.target instanceof Element&&e.target.closest(`dialog, .screen`))&&((e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault(),this.held.add(e.code),!e.repeat)){if(bl[e.code]&&(this.dropAim(),this.atHelm?this.fireFromHelm(bl[e.code]):this.trigger={code:e.code,held:0}),e.code===`KeyX`&&this.aiming)return this.dropAim();e.code===`KeyC`&&(this.aim=this.aim===`hull`?`rig`:`hull`),this.onKey(e.code)}}),window.addEventListener(`keyup`,e=>{this.held.delete(e.code),this.trigger?.code===e.code&&(this.fire=this.aiming?this.aiming.side:bl[e.code],this.trigger=null)}),window.addEventListener(`blur`,()=>{this.held.clear(),this.dropAim()}),window.addEventListener(`pointermove`,e=>this.trigger&&this.moveAim(-e.movementX*.0022,-e.movementY*.7))}reset(e=.5){this.sail=e,this.fire=null,this.dropAim()}fireFromHelm(e){this.fire=e===`nearest`&&this.sight?this.sight.side:e}dropAim(){this.trigger=null,this.aiming=null}moveAim(e,t){this.aiming&&={...this.aiming,turn:P(this.aiming.turn+e,-ne,ne),range:P(this.aiming.range+t,30,330)}}aimOn(e){let{trigger:t,aimSpeed:n}=this;if(!t)return;t.held+=e,!this.aiming&&t.held>_l&&(this.aiming=this.takeAim(bl[t.code]),Object.assign(n,{turn:0,range:0}));let r=1-Math.exp(-10*e);n.turn+=(this.axis(`ArrowLeft`,`ArrowRight`)*vl-n.turn)*r,n.range+=(this.axis(`ArrowUp`,`ArrowDown`)*yl-n.range)*r,this.moveAim(n.turn*e,n.range*e)}look(){return this.trigger?{turn:0,tilt:0,zoom:this.axis(`KeyT`,`KeyG`)}:{turn:this.axis(`ArrowLeft`,`ArrowRight`),tilt:this.axis(`ArrowDown`,`ArrowUp`),zoom:this.axis(`KeyT`,`KeyG`)}}get handAim(){return this.atHelm?this.sight:this.aiming}axis(e,t){return Number(this.held.has(e))-Number(this.held.has(t))}read(e){this.aimOn(e),this.sail=Math.min(1,Math.max(0,this.sail+this.axis(`KeyW`,`KeyS`)*.6*e));let t={sail:this.sail,rudder:this.axis(`KeyA`,`KeyD`),fire:this.fire,aim:this.aim,aiming:this.handAim};return this.fire=null,this.trigger||(this.aiming=null),t}},Sl=`pirate-name`;function Cl(){try{return window.parent.location.href,window.parent.location}catch{return window.location}}var wl=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6);function Tl(){return wl(new URLSearchParams(Cl().search).get(`join`)??``)}var El=class{screen=document.getElementById(`online`);name=document.getElementById(`online-name`);code=document.getElementById(`online-code`);note=this.screen.querySelector(`p[role=status]`);form=document.getElementById(`online-join`);constructor(e){this.name.value=function(){try{return localStorage.getItem(Sl)??``}catch{return``}}(),this.code.value=Tl(),this.code.addEventListener(`input`,()=>this.code.value=wl(this.code.value)),document.getElementById(`online-host`).addEventListener(`click`,()=>this.attempt(`Opening the battle…`,t=>e.host(t))),this.form.addEventListener(`submit`,t=>{if(t.preventDefault(),this.code.value.length<6)return this.say(`The code has six letters and digits.`);this.attempt(`Looking for the battle…`,t=>e.join(t,this.code.value))}),document.getElementById(`online-back`).addEventListener(`click`,e.back),Ec(this.screen,e.back)}say(e){this.note.textContent=e}async attempt(e,t){let n=at(this.name.value);this.name.value=n===`Nameless`?``:n,function(e){try{localStorage.setItem(Sl,e)}catch{}}(this.name.value);let r=this.screen.querySelectorAll(`button`);this.say(e),r.forEach(e=>e.disabled=!0);try{await t(n),this.say(``)}catch(e){this.say(e.message)}finally{r.forEach(e=>e.disabled=!1)}}},eu=[`Salty Meg`,`One-Eyed Tom`,`Black Bess`,`Barnacle Bill`,`Mad Molly`,`Iron Pete`,`Red Rosa`,`Old Cutlass`],tu={red:`#d0383f`,blue:`#4a85dd`,green:`#3da56b`,yellow:`#e6ac2e`},nu={open:`<path d="M14 24q9-8 18 0t18 0M52 44q9-8 18 0t18 0M66 18q7-6 14 0t14 0M20 56q7-6 14 0t14 0" fill="none" stroke="#9fd6df" stroke-width="2.5"/>`,cays:`<g fill="#5fae48" stroke="#f0d490" stroke-width="3"><ellipse cx="58" cy="36" rx="10" ry="7"/><circle cx="24" cy="20" r="6"/><circle cx="95" cy="22" r="8"/><circle cx="84" cy="56" r="6"/><circle cx="30" cy="55" r="7"/></g>`,lake:`<path d="M0 0H120V70H0Z" fill="#4c9a44"/><path d="M26 18Q58 4 92 16T98 50Q66 66 34 56T26 18Z" fill="#17627a" stroke="#f0d490" stroke-width="4"/>`,whirlpool:`<g fill="none" stroke="#c9eef2" stroke-width="2.5"><ellipse cx="60" cy="35" rx="50" ry="28" opacity=".35"/><ellipse cx="60" cy="36" rx="36" ry="19" opacity=".6"/><ellipse cx="60" cy="38" rx="21" ry="10"/></g><ellipse cx="60" cy="39" rx="9" ry="4" fill="#04141b"/>`},ru=class{map=`open`;weather=`gale`;time=`day`;contenders;seat=null;share=()=>{};dismiss=()=>{};code=``;screen=document.getElementById(`lobby`);list=document.getElementById(`captains`);add=document.getElementById(`add-captain`);battle=document.getElementById(`battle`);ready=document.getElementById(`ready`);note=this.screen.querySelector(`p[role=status]`);constructor(e,t,n){this.contenders=[{name:`You`,ship:_.includes(e)?e:`corvette`,team:null,human:!0}];for(let e=0;e<3;e++)this.addBot();this.showMaps(),iu(`lobby-weather`,ge,_e,this.weather,e=>{this.weather=e,this.share()}),iu(`lobby-time`,Object.keys(ye),be,this.time,e=>{this.time=e,this.share()}),this.add.addEventListener(`click`,()=>{this.addBot(),this.show(),this.share()}),this.ready.addEventListener(`click`,()=>{let e=this.me;e.ready=!e.ready,this.show(),this.share()}),document.getElementById(`invitation-copy`).addEventListener(`click`,()=>void this.copyLink()),this.battle.addEventListener(`click`,t),document.getElementById(`lobby-back`).addEventListener(`click`,n),Ec(this.screen,n),this.show()}get isGuest(){return this.seat!==null&&this.seat>0}get me(){return this.contenders.find(e=>this.seat===null?e.human:e.seat===this.seat)}isMe=e=>this.seat===null?e.human:e.seat===this.seat;openTo(e,t,n,r){Object.assign(this,{seat:0,code:t,share:n,dismiss:r}),Object.assign(this.me??this.contenders[0],{name:e,seat:0}),this.show()}visit(e,t,n){Object.assign(this,{map:e.map,weather:e.weather,time:e.time,seat:t}),this.share=()=>n(this.me),this.contenders.splice(0,1/0,...e.contenders),this.show()}closeToOthers(){if(this.seat===null)return;let e=this.me??this.contenders[0],t=this.contenders.filter(({human:e})=>!e);this.contenders.splice(0,1/0,{name:`You`,ship:e.ship,team:e.team,human:!0},...t),Object.assign(this,{seat:null,code:``,share:()=>{},dismiss:()=>{}}),t.length===0&&this.addBot(),this.show()}welcome(e){if(this.contenders.length>8){if(this.contenders.at(-1).human)return!1;this.contenders.pop()}return this.contenders.splice(this.contenders.filter(({human:e})=>e).length,0,e),this.show(),!0}leave(e){let t=this.contenders.findIndex(t=>t.seat===e);t>=0&&this.contenders.splice(t,1),this.show()}async copyLink(){let e=document.getElementById(`invitation-note`),t=function(e){let{origin:t,pathname:n,protocol:r}=Cl();return r===`file:`?e:`${t}${n}?join=${e}`}(this.code);try{await navigator.clipboard.writeText(t),e.textContent=`Copied. Send it to your friends.`}catch{e.textContent=t}}addBot(){let e=eu.find(e=>this.contenders.every(t=>t.name!==e));this.contenders.push({name:e,ship:this.contenders[0].ship,team:null,human:!1})}showMaps(){let e=document.getElementById(`maps`);for(let t of me){let n=document.createElement(`label`);n.innerHTML=`<input type="radio" name="map" value="${t}"><svg viewBox="0 0 120 70" aria-hidden="true">${nu[t]}</svg>${pe[t].name}`;let r=n.querySelector(`input`);r.checked=t===this.map,r.addEventListener(`change`,()=>{this.map=t,this.share()}),e.append(n)}}show(){let{isGuest:e,seat:t}=this,n=document.activeElement?.getAttribute(`aria-label`);this.list.replaceChildren(...this.contenders.map(e=>this.row(e))),n&&[...this.list.querySelectorAll(`[aria-label]`)].find(e=>e.getAttribute(`aria-label`)===n)?.focus(),this.add.disabled=this.contenders.length>8,this.add.hidden=this.battle.hidden=e,this.ready.hidden=!e,this.ready.setAttribute(`aria-pressed`,String(this.me?.ready===!0)),this.screen.classList.toggle(`guest`,e),document.getElementById(`invitation`).hidden=t!==0,document.getElementById(`invitation-code`).textContent=this.code,document.getElementById(`invitation-note`).textContent=``,document.getElementById(`lobby-title`).textContent=t===null?`Arena`:`Battle with friends`,e&&(this.screen.querySelector(`input[value="${this.map}"]`).checked=!0,document.getElementById(`lobby-weather`).value=this.weather,document.getElementById(`lobby-time`).value=this.time);for(let t of this.screen.querySelectorAll(`#maps input, #lobby-weather, #lobby-time`))t.disabled=e;this.check()}check(){let e=this.contenders.filter(({seat:e,ready:t})=>e&&!t).map(({name:e})=>e);this.battle.disabled=!y(this.contenders)||e.length>0;let t=this.contenders.filter(({human:e})=>!e).length;this.note.textContent=this.isGuest?this.me?.ready?`The host starts the battle.`:`Choose your ship and team, then say that you are ready.`:y(this.contenders)&&e.length>0?`Waiting for ${e.join(`, `)}.`:this.contenders.length===1?`Add at least one captain to fight against.`:this.battle.disabled?`Everyone is in the same team. Somebody has to change sides.`:`${t} of 8 computer captains. Without a team (-) a captain fights everyone.`}row(e){let t=document.createElement(`li`),n=(!this.isGuest||this.isMe(e))&&(!e.seat||this.isGuest);t.classList.toggle(`ready`,e.ready===!0&&!!e.seat);let r=document.createElement(`span`);r.textContent=e.name;let i=()=>t.style.setProperty(`--team`,e.team?tu[e.team]:`transparent`);i();let a=au(`Ship of ${e.name}`,_.map(e=>[e,h[e].name]),e.ship,t=>{e.ship=t,this.share()}),o=au(`Team of ${e.name}`,[[``,`-`],...g.map(e=>[e,`${e[0].toUpperCase()}${e.slice(1)}`])],e.team??``,t=>{e.team=t||null,i(),this.check(),this.share()});if(a.disabled=o.disabled=!n,t.append(r,a,o),!this.isGuest&&!this.isMe(e)){let n=document.createElement(`button`);n.textContent=`Remove`,n.setAttribute(`aria-label`,`Remove ${e.name}`),n.addEventListener(`click`,()=>{if(e.seat)return this.dismiss(e.seat);this.contenders.splice(this.contenders.indexOf(e),1),this.show(),this.add.focus(),this.share()}),t.append(n)}return t}};function iu(e,t,n,r,i){let a=document.getElementById(e);for(let e of t)a.append(new Option(n[e],e,!1,e===r));a.addEventListener(`change`,()=>i(a.value))}function au(e,t,n,r){let i=document.createElement(`select`);i.setAttribute(`aria-label`,e);for(let[e,r]of t)i.append(new Option(r,e,!1,e===n));return i.addEventListener(`change`,()=>r(i.value)),i}var ou={deck:`#d3a25f`,dark:`#5b3822`,metal:`#3a3d45`,spar:`#a8713d`,hat:`#2b2331`,wheel:`#8a5227`,rudder:`#6b4327`,gold:`#f0b13c`},su={pirate:{paint:{...ou,hull:`#94582f`,band:`#5d3a78`,trim:`#d9953f`,bone:`#efe3c4`,rags:`#b3302a`},stripes:[`#50306b`,`#d08a3a`],hem:`#2fc9b4`},navy:{paint:{...ou,hull:`#7d5230`,band:`#22508f`,trim:`#f0dcae`,skin:`#e0a57c`,coat:`#2a4f9c`},stripes:[`#f3e9d0`,`#3f73b8`],hem:`#d9a53a`},merchant:{paint:{...ou,hull:`#8f6038`,band:`#2f7d55`,trim:`#ecd9a6`,skin:`#e0a57c`,coat:`#5c7d3a`},stripes:[`#f4e8c8`,`#cf6f4a`],hem:`#2f7d55`}},cu={battleship:{hull:`#3d322d`,band:`#16274f`,trim:`#e3b449`,lid:`#a3231c`,dark:`#241a17`,gold:`#ffc74d`},leviathan:{hull:`#4a2f3f`,band:`#2a1638`,trim:`#e3b449`,lid:`#a3231c`,dark:`#241a17`,gold:`#ffc74d`}},lu={battleship:{stripes:[`#f1e4c6`,`#a01f24`],hem:`#e3b449`}},uu={red:{stripes:[`#8f1d24`,`#f0dfc0`],hem:`#f0b13c`,band:`#8f1d24`},blue:{stripes:[`#1f4f9c`,`#f0e6cf`],hem:`#8fd0ff`,band:`#1f4f9c`},green:{stripes:[`#1f7a4d`,`#f0e6cf`],hem:`#bfe36a`,band:`#1f7a4d`},yellow:{stripes:[`#d99a1c`,`#3b2a20`],hem:`#fff0b8`,band:`#d99a1c`}};function du(e,t){let n=su[e];if(!t)return{key:e,faction:e,livery:n,grand:!0,accents:{},art:null,pennant:[n.stripes[1],n.hem]};let{band:r,stripes:i,hem:a}=uu[t];return{key:t,faction:e,livery:{...n,stripes:i,hem:a,flag:r},grand:!1,accents:{band:r},art:null,pennant:[r,a]}}function fu(e,t,n=0){let{sail:r,stripe:i}=e.colors,a=du(`pirate`,t).pennant,o=t?a:[i??a[0],r??a[1]];return{...du(`pirate`,null),key:`player ${n} ${t??`alone`}`,accents:{...e.colors},art:e,pennant:o}}var pu=(e,t)=>e.grand&&lu[t]!==void 0;function mu(e,t){return{...e.livery.paint,...cu[t],...e.accents}}function hu(e,t){let{stripes:n,hem:r}=pu(e,t)?lu[t]:e.livery,{sail:i=n[0],stripe:a=n[1]}=e.art?.colors??{};return{sail:i,stripe:a,hem:i===n[0]&&a===n[1]?r:a}}function gu(e){let[t,n,r]=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));return t*.3+n*.59+r*.11>120?`#17121c`:`#f1e6cf`}function _u(e,t,n,r,i,a){e.save(),e.translate(t,n),e.scale(r,r),e.strokeStyle=i,e.fillStyle=i,e.lineCap=`round`,e.lineWidth=.17;for(let t of[-1,1]){e.beginPath(),e.moveTo(-.85*t,.25),e.lineTo(.85*t,1.05),e.stroke();for(let[n,r]of[[-.85*t,.25],[.85*t,1.05]])for(let i of[-.1,.1])e.beginPath(),e.arc(n+i*.6,r+i*t,.13,0,7),e.fill()}e.beginPath(),e.ellipse(0,-.25,.62,.6,0,0,7),e.fill(),e.fillRect(-.34,.1,.68,.48),e.fillStyle=a;for(let t of[-1,1])e.beginPath(),e.ellipse(.25*t,-.17,.17,.2,.2*t,0,7),e.fill();e.beginPath(),e.moveTo(0,.02),e.lineTo(-.09,.22),e.lineTo(.09,.22),e.fill();for(let t of[-.17,0,.17])e.fillRect(t-.02,.36,.04,.22);e.restore()}function vu(e,t,n,r,i){e.save(),e.translate(t,n),e.scale(r,r),e.strokeStyle=e.fillStyle=i,e.lineWidth=.17,e.lineCap=`round`,e.beginPath(),e.arc(0,-.78,.17,0,7),e.moveTo(0,-.6),e.lineTo(0,.8),e.moveTo(-.4,-.3),e.lineTo(.4,-.3),e.moveTo(.8,.2),e.arc(0,.05,.8,.2,Math.PI-.2),e.stroke();for(let t of[-1,1])e.beginPath(),e.moveTo(.98*t,.34),e.lineTo(.76*t,-.12),e.lineTo(.5*t,.32),e.fill();e.restore()}function yu(e,t,n,r,i,a){for(let[o,s,c]of[[4,.68,Math.PI/4],[4,1,0]])for(let l=0;l<o;l++){let u=c+l/o*Math.PI*2;for(let o of[-1,1])e.fillStyle=o<0?i:a,e.beginPath(),e.moveTo(t,n),e.lineTo(t+Math.sin(u)*r*s,n-Math.cos(u)*r*s),e.lineTo(t+Math.sin(u+o*.6)*r*.28,n-Math.cos(u+o*.6)*r*.28),e.fill()}}function bu(e,{faction:t,livery:n}){if(t===`pirate`){let t=n.flag??`#17121c`;e.fillStyle=t,e.fillRect(0,0,384,256),_u(e,192,112,82,`#f1e6cf`,t)}else t===`merchant`?(e.fillStyle=`#2f7d55`,e.fillRect(0,0,384,256),e.fillStyle=`#f4e8c8`,e.fillRect(0,64,384,128),yu(e,192,128,92,`#2f7d55`,`#e0a63a`)):(e.fillStyle=`#c51f33`,e.fillRect(0,0,384,256),e.fillStyle=`#1f3b85`,e.fillRect(0,0,192,128),e.strokeStyle=`#ffffff`,e.lineWidth=22,e.save(),e.beginPath(),e.rect(0,0,192,128),e.clip(),e.beginPath(),e.moveTo(0,0),e.lineTo(192,128),e.moveTo(192,0),e.lineTo(0,128),e.stroke(),e.restore(),e.fillStyle=`#ffffff`,e.fillRect(74,0,44,128),e.fillRect(0,42,192,44),e.fillStyle=`#c51f33`,e.fillRect(83,0,26,128),e.fillRect(0,51,192,26))}function xu(e,t){bu(e,t),t.art&&e.drawImage(t.art.flag,0,0)}function Su(e,{pennant:[t,n]}){e.fillStyle=t,e.fillRect(0,0,64,8),e.fillStyle=n,e.fillRect(0,3,64,2)}var Cu=20,wu={brush:`Brush`,eraser:`Eraser`,skull:`Skull`,anchor:`Anchor`,star:`Star`},Tu=[`#17121c`,`#f1e6cf`,`#b3302a`,`#e0702c`,`#f0b13c`,`#7fae3a`,`#1f7a4d`,`#2fc9b4`,`#2a6fc0`,`#22336b`,`#6b3d8c`,`#d97aa6`],Eu={hull:`Hull`,sails:`Sails`,flag:`Flag`},ed={vertical:`Vertical stripes`,horizontal:`Horizontal stripes`,diagonal:`Diagonal stripes`,checkers:`Checkers`,quarters:`Quarters`,diamonds:`Diamonds`,plain:`One colour`},td={hull:`Hull`,band:`Upper works`,trim:`Ornaments`,sail:`Main colour`,stripe:`Second colour`},nd=class{dirty=!1;art;easel=document.getElementById(`easel`);color=document.getElementById(`paint-color`);size=document.getElementById(`paint-size`);undoButton=document.getElementById(`paint-undo`);parts=new Map;pattern=document.getElementById(`sail-pattern`);ships=document.getElementById(`paint-ship`);undo=[];tool=`brush`;last=null;waiting=!1;recolored=!1;onChange;constructor(e,t){this.art=e,this.onChange=t.change;let n=document.getElementById(`customize`),r=e=>{for(let t of Object.keys(Eu))document.getElementById(`paint-${t}`).hidden=t!==e};rd(`paint-tabs`,Eu,Object.keys(Eu),`hull`,e=>{r(e),t.turn(e)}),r(`hull`),rd(`tools`,wu,Object.keys(wu),this.tool,e=>this.tool=e);for(let e of Tu){let t=document.createElement(`button`);t.style.setProperty(`--ink`,e),t.setAttribute(`aria-label`,`Colour ${e}`),t.addEventListener(`click`,()=>this.color.value=e),document.getElementById(`swatches`).append(t)}this.addColors(`hull-colors`,S),this.addColors(`sail-colors`,C);for(let e of w)this.pattern.append(new Option(ed[e],e));this.pattern.addEventListener(`change`,()=>{this.art.pattern=this.pattern.value,this.changed()});for(let e of _)this.ships.append(new Option(h[e].name,e));this.ships.addEventListener(`change`,()=>{t.show(this.shipType),this.showParts()}),document.getElementById(`paint-fill`).addEventListener(`click`,()=>this.alter((e,{width:t,height:n})=>{e.fillStyle=this.color.value,e.fillRect(0,0,t,n)})),document.getElementById(`paint-clear`).addEventListener(`click`,()=>this.alter((e,{width:t,height:n})=>e.clearRect(0,0,t,n))),this.undoButton.addEventListener(`click`,()=>this.takeBack()),document.getElementById(`customize-done`).addEventListener(`click`,t.done),Ec(n,t.done),n.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`&&(e.preventDefault(),this.takeBack())}),this.usePointer()}open(e){this.ships.value=e,this.undo.length=0,document.querySelector(`#paint-tabs button`).click(),this.pattern.value=this.art.pattern,this.showParts(),this.refresh()}get shipType(){return this.ships.value}addColors(e,t){let n=document.getElementById(e);for(let e of t){let t=document.createElement(`label`),r=document.createElement(`input`);r.type=`color`,r.addEventListener(`input`,()=>{this.art.colors[e]=r.value,this.changed(!0)}),t.append(r,td[e]),n.append(t),this.parts.set(e,r)}let r=document.createElement(`button`);r.textContent=`Usual colours`,r.addEventListener(`click`,()=>{for(let e of t)delete this.art.colors[e];this.showParts(),this.changed(!0)}),n.append(r)}showParts(){let e=fu(this.art,null),t={...mu(e,this.shipType),...hu(e,this.shipType)};for(let[e,n]of this.parts)n.value=t[e]}usePointer(){let{easel:e}=this,t=t=>{let n=e.getBoundingClientRect();return{x:(t.clientX-n.left)/n.width*e.width,y:(t.clientY-n.top)/n.height*e.height}};e.addEventListener(`pointerdown`,n=>{n.button===0&&(e.setPointerCapture(n.pointerId),this.remember(),this.last=t(n),this.paintTo(this.last))}),e.addEventListener(`pointermove`,e=>{if(!(!this.last||this.tool!==`brush`&&this.tool!==`eraser`))for(let n of e.getCoalescedEvents?.()??[e])this.paintTo(t(n))});for(let t of[`pointerup`,`pointercancel`])e.addEventListener(t,()=>this.last=null)}paintTo(e){let t=this.art.flag.getContext(`2d`),n=this.color.value,r=this.size.valueAsNumber;t.save(),this.tool===`skull`?_u(t,e.x,e.y,r,n,gu(n)):this.tool===`anchor`?vu(t,e.x,e.y,r,n):this.tool===`star`?yu(t,e.x,e.y,r,n,gu(n)):(this.tool===`eraser`&&(t.globalCompositeOperation=`destination-out`),t.strokeStyle=n,t.lineWidth=r,t.lineCap=`round`,t.beginPath(),t.moveTo(this.last.x,this.last.y),t.lineTo(e.x,e.y),t.stroke(),this.last=e),t.restore(),this.changed()}alter(e){this.remember(),e(this.art.flag.getContext(`2d`),this.art.flag),this.changed()}remember(){let{width:e,height:t}=this.art.flag;this.undo.push(this.art.flag.getContext(`2d`).getImageData(0,0,e,t)),this.undo.length>Cu&&this.undo.shift()}takeBack(){let e=this.undo.pop();e&&(this.art.flag.getContext(`2d`).putImageData(e,0,0),this.changed())}changed(e=!1){this.dirty=!0,this.recolored||=e,this.waiting||(this.waiting=!0,requestAnimationFrame(()=>{this.waiting=!1,this.refresh(),this.onChange(this.recolored),this.recolored=!1}))}refresh(){this.undoButton.disabled=this.undo.length===0,xu(this.easel.getContext(`2d`),fu(this.art,null))}};function rd(e,t,n,r,i){let a=n.map(e=>{let n=document.createElement(`button`);return n.textContent=t[e],n.setAttribute(`aria-pressed`,String(e===r)),n.addEventListener(`click`,()=>{for(let e of a)e.setAttribute(`aria-pressed`,String(e===n));i(e)}),n});document.getElementById(e).append(...a)}var id=class{sight=document.getElementById(`sight`);update(e,t){if(this.sight.hidden=!e,!e)return;let n=1-t.reload[e.aiming.side]/t.type.reload;this.sight.style.transform=`translate(${(50+50*e.x).toFixed(3)}vw, ${(50-50*e.y).toFixed(3)}vh)`,this.sight.style.opacity=String(e.strength),this.sight.style.setProperty(`--load`,String(n)),this.sight.classList.toggle(`ready`,n===1)}hide(){this.sight.hidden=!0}},ad=class{dialog=document.getElementById(`pause`);note=this.dialog.querySelector(`p`);newGame;sure=!1;constructor(e){let t=(e,t)=>{let n=document.getElementById(e);return n.addEventListener(`click`,t),n};t(`resume`,()=>this.close()),t(`export`,e.exportGame),t(`import`,e.importGame);for(let[n,r]of[[`again`,e.again],[`to-lobby`,e.lobby],[`to-start`,e.leave]])t(n,()=>{this.close(),r()});this.newGame=t(`new-game`,()=>{this.sure?(e.newGame(),this.close()):(this.sure=!0,this.newGame.textContent=`Lose all progress?`)}),this.dialog.addEventListener(`close`,()=>this.calmDown()),this.dialog.addEventListener(`focusin`,e=>{e.target!==this.newGame&&this.calmDown()}),tl(this.dialog),el(this.dialog)}get open(){return this.dialog.open}show(){this.note.textContent=``,this.dialog.showModal()}close(){this.dialog.close()}say(e){this.note.textContent=e}calmDown(){this.sure=!1,this.newGame.textContent=`New game`}};function od(e){return JSON.stringify({game:`pirates`,version:1,...e},null,2)}function sd(e){let t;try{t=JSON.parse(e)}catch{throw Error(`This file is damaged or not a saved game.`)}if(!cd(t)||!cd(t.profile))throw Error(`This file is not a saved game.`);if(t.version!==void 0&&!(ld(t.version)&&t.version<=1))throw Error(`This file comes from a newer version of the game.`);let{gold:n,cargo:r,notoriety:i,sunk:a,pardons:o,service:s,hold:c,owned:l}={...xr(),...t.profile};if(![n,r,i,a,o].every(e=>ld(e)&&e>=0)||!Array.isArray(l)||!cd(c))throw Error(`The progress in this file is damaged.`);let u={hold:Object.fromEntries(or.map(e=>[e,ld(c[e])?P(Math.floor(c[e]),0,1e3):0])),gold:n,cargo:r,notoriety:i,sunk:a,pardons:o,service:s===!0,owned:m.filter(e=>e===`cutter`||l.includes(e))},d=u.owned.find(e=>e===t.ship);return{profile:u,ship:d??`cutter`,voyage:d&&function(e,t){let n=h[t];if(!cd(e)||!Array.isArray(e.masts)||e.masts.length!==n.masts.length)return;let{x:r,z:i,heading:a,speed:o,sail:s,health:c}=e;if(!(![r,i,a,o,s,c].every(ld)||c<=0)&&e.masts.every(e=>cd(e)&&ld(e.strength)&&ld(e.canvas)))return{x:r,z:i,heading:a,speed:P(o,0,n.topSpeed),sail:P(s,0,1),health:Math.min(c,n.health),masts:e.masts.map(e=>({strength:P(e.strength,0,1),canvas:P(e.canvas,.1,1),fallen:e.fallen===!0,fallSide:e.fallSide===-1?-1:1}))}}(t.voyage,d),clock:ld(t.clock)&&t.clock>=0?t.clock:void 0,savedAt:typeof t.savedAt==`string`&&!Number.isNaN(Date.parse(t.savedAt))?t.savedAt:void 0,gameVersion:typeof t.gameVersion==`string`?t.gameVersion.slice(0,60):void 0,design:cd(t.design)?D(t.design):void 0}}function cd(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function ld(e){return typeof e==`number`&&Number.isFinite(e)}var ud=`pirate-game`,dd=`pirate-design`,fd=`v0.1-1-g517bc4b`,pd=6e6;function md(e){try{return localStorage.setItem(dd,JSON.stringify(e)),!0}catch{return!1}}var hd=class{picker=document.getElementById(`import-file`);dialog=document.getElementById(`import-dialog`);chosen=null;constructor(e,t){this.picker.addEventListener(`change`,async()=>{let e=this.picker.files?.[0];if(e){try{if(e.size>pd)throw Error(`This file is not a saved game.`);this.chosen=sd(await e.text()),this.dialog.querySelector(`p`).textContent=gd(this.chosen),this.dialog.returnValue=``,this.dialog.showModal()}catch(e){t(e.message)}this.picker.value=``}}),el(this.dialog),this.dialog.addEventListener(`close`,()=>{this.dialog.returnValue===`load`&&this.chosen&&e(this.chosen),this.chosen=null})}get open(){return this.dialog.open}pick(){this.picker.click()}};function gd({profile:e,ship:t,savedAt:n,gameVersion:r,design:i}){let a=r?` with version ${r}`:``,o=n?`, saved on ${new Date(n).toLocaleString(`en-GB`,{dateStyle:`medium`,timeStyle:`short`})}${a}`:``;return`${h[t].name}, ${e.gold} gold, ${e.sunk} ships sunk${o}.${i?` It brings its own paint for your ships.`:``}`}var _d=`pirate-settings`,vd=class{settings=function(){try{let{aimCamera:e}=JSON.parse(localStorage.getItem(_d)??`{}`);return{aimCamera:e===`guns`?`guns`:`ship`}}catch{return{aimCamera:`ship`}}}();constructor(e,t){let n=document.getElementById(`settings`);for(let t of n.querySelectorAll(`input[name=aim-camera]`))t.checked=t.value===this.settings.aimCamera,t.addEventListener(`change`,()=>{this.settings.aimCamera=t.value,yd(this.settings),e(this.settings)});document.getElementById(`settings-back`).addEventListener(`click`,t),Ec(n,t),e(this.settings)}};function yd(e){try{localStorage.setItem(_d,JSON.stringify(e))}catch{}}var bd=class{muted=!1;context=null;noise=null;seaVolume=null;rainVolume=null;master=null;listener=null;start(){if(this.context)return;let e=new AudioContext,t=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.context=e,this.noise=t,this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination),this.seaVolume=this.loop(e,t,this.master,`lowpass`,420),this.rainVolume=this.loop(e,t,this.master,`highpass`,2600)}loop(e,t,n,r,i){let a=e.createBufferSource();a.buffer=t,a.loop=!0;let o=e.createBiquadFilter();o.type=r,o.frequency.value=i;let s=e.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(n),a.start(),s}toggleMute(){this.muted=!this.muted,this.master&&(this.master.gain.value=this.muted?0:.7)}update(e,t,n,r,i){if(this.listener=e,!this.seaVolume||!this.rainVolume)return;this.rainVolume.gain.value=.055*r;let a=1+.35*Math.sin(i*.7)*Math.sin(i*.23);this.seaVolume.gain.value=(.05+.06*t+.006*n)*a}thunder(e){let t=1-Math.min(1,e/2e3),n=e/340;t>.45&&this.noiseAt(n,.5*t,2600,220,.5),this.noiseAt(n+.05,.5+.7*t,170,38,4.5),this.noiseAt(n+.9,.35+.4*t,110,32,4)}cannon(e,t){let n=Math.min(1,2/Math.sqrt(t));this.burst(e,.9*n,190,45,1.3),this.burst(e,.35*n,2400,300,.18)}plunder(){let{context:e,master:t}=this;e&&t&&[1320,1980].forEach((n,r)=>{let i=e.currentTime+r*.07,a=e.createOscillator();a.type=`triangle`,a.frequency.value=n;let o=e.createGain();o.gain.setValueAtTime(.12,i),o.gain.exponentialRampToValueAtTime(.001,i+.35),a.connect(o).connect(t),a.start(i),a.stop(i+.4)})}mastDown(e){this.burst(e,.8,1400,90,1.1)}hit(e,t){let n=t?1.6:1;this.burst(e,.8*n,260,48,.55),this.burst(e,.55*n,3400,380,.16),this.burst(e,.3*n,1500,240,.7)}splash(e){this.burst(e,.16,2600,700,.8)}burst(e,t,n,r,i){let{listener:a}=this,o=a?Math.hypot(e.x-a.x,e.y-a.y,e.z-a.z):0;this.noiseAt(o/340,t*2.2/(1+o/60),n,r,i)}noiseAt(e,t,n,r,i){let{context:a,noise:o,master:s}=this;if(!a||!o||!s)return;let c=a.currentTime+e,l=a.createBufferSource();l.buffer=o,l.loop=!0;let u=a.createBiquadFilter();u.type=`lowpass`,u.frequency.setValueAtTime(n,c),u.frequency.exponentialRampToValueAtTime(r,c+i);let d=a.createGain();d.gain.setValueAtTime(t,c),d.gain.exponentialRampToValueAtTime(.001,c+i),l.connect(u).connect(d).connect(s),l.start(c,Math.random()*1.5,i+.1)}},xd=class{screen=document.getElementById(`start`);note=this.screen.querySelector(`p`);constructor(e){let t=(e,t)=>document.getElementById(`start-${e}`).addEventListener(`click`,()=>{this.say(``),t()});t(`sandbox`,e.sandbox),t(`arena`,e.arena),t(`online`,e.online),t(`customize`,e.customize),t(`settings`,e.settings),t(`import`,e.importGame),t(`export`,e.exportGame),document.getElementById(`start-version`).textContent=`Version v0.1-1-g517bc4b`,tl(this.screen)}withoutOnline(){document.getElementById(`start-online`).disabled=!0,document.getElementById(`start-online-note`).textContent=`Not on this website yet`}show(e){if(this.say(``),!e)return;let{profile:t,ship:n}=e;document.getElementById(`start-progress`).textContent=`${h[n].name}, ${t.gold} gold, ${t.sunk} ships sunk`}say(e){this.note.textContent=e}};async function Sd({colors:e,pattern:t=w[0],flag:n}){let r=document.createElement(`canvas`);if(r.width=384,r.height=256,n){let e=new Image;e.src=n;try{await e.decode(),r.getContext(`2d`).drawImage(e,0,0,r.width,r.height)}catch{}}return{colors:{...e},pattern:t,flag:r}}function Cd({colors:e,pattern:t,flag:n}){let r={colors:{...e},pattern:t},{data:i}=n.getContext(`2d`).getImageData(0,0,n.width,n.height);return i.some((e,t)=>t%4==3&&e>0)&&(r.flag=n.toDataURL(`image/png`)),r}var wd=`attached`,Td=1e3,Ed=1001,ef=1002,tf=1003,nf=1004,rf=1005,af=1006,of=1007,sf=1008,cf=1009,lf=1010,uf=1011,df=1012,ff=1013,pf=1014,mf=1015,hf=1016,gf=1017,_f=1018,vf=1020,yf=35902,bf=35899,xf=1021,Sf=1022,Cf=1023,wf=1026,Tf=1027,Ef=1028,ep=1029,tp=1030,np=1031,rp=1033,ip=33776,ap=33777,op=33778,sp=33779,cp=35840,lp=35841,up=35842,dp=35843,fp=36196,pp=37492,mp=37496,hp=37488,gp=37489,_p=37490,vp=37491,yp=37808,bp=37809,xp=37810,Sp=37811,Cp=37812,wp=37813,Tp=37814,Ep=37815,em=37816,tm=37817,nm=37818,rm=37819,im=37820,am=37821,om=36492,sm=36494,cm=36495,lm=36283,um=36284,dm=36285,fm=36286,pm=2300,mm=2301,hm=2302,gm=2303,_m=2400,vm=2401,ym=2402,bm=2500,xm=3200,Sm=`srgb`,Cm=`srgb-linear`,wm=`linear`,Tm=`srgb`,Em=7680,eh=35044,th=2e3;function nh(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var rh={};function ih(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ah(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=ah(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=ah(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function oh(...e){let t=e.join(` `);t in rh||(rh[t]=!0,B(...e))}var sh={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ch=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lh=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),uh=1234567,dh=Math.PI/180,fh=180/Math.PI;function ph(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(lh[e&255]+lh[e>>8&255]+lh[e>>16&255]+lh[e>>24&255]+`-`+lh[t&255]+lh[t>>8&255]+`-`+lh[t>>16&15|64]+lh[t>>24&255]+`-`+lh[n&63|128]+lh[n>>8&255]+`-`+lh[n>>16&255]+lh[n>>24&255]+lh[r&255]+lh[r>>8&255]+lh[r>>16&255]+lh[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function mh(e,t){return(e%t+t)%t}function hh(e,t,n){return(1-n)*e+n*t}function gh(e){return 2**Math.floor(Math.log2(e))}function _h(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vh(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_h(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yh(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_h(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bh={DEG2RAD:dh,RAD2DEG:fh,generateUUID:ph,clamp:H,euclideanModulo:mh,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hh,damp:function(e,t,n,r){return hh(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mh(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(uh=e);let t=uh+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dh},radToDeg:function(e){return e*fh},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gh,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yh,denormalize:vh},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xh=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new W,Ch=new xh,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return oh(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wh.makeScale(e,t)),this}rotate(e){return oh(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return oh(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wh=new G,Th=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:Cm,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=eg(e.r),e.g=eg(e.g),e.b=eg(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tg(e.r),e.g=tg(e.g),e.b=tg(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?wm:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Cm]:{primaries:t,whitePoint:r,transfer:wm,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Sm},outputColorSpaceConfig:{drawingBufferColorSpace:Sm}},[Sm]:{primaries:t,whitePoint:r,transfer:Tm,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Sm}}}),e}();function eg(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tg(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ng,rg=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ng===void 0&&(ng=nh(`canvas`)),ng.width=e.width,ng.height=e.height;let t=ng.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ng}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nh(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=eg(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(eg(t[e]/255)*255):t[e]=eg(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ig=0,ag=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ph(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(og(r[t].image)):e.push(og(r[t]))}else e=og(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function og(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var sg=0,cg=new W,lg=class e extends ch{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ed,i=Ed,a=af,o=sf,s=Cf,c=cf,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ph(),this.name=``,this.source=new ag(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cg).x}get height(){return this.source.getSize(cg).y}get depth(){return this.source.getSize(cg).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Td:e.x-=Math.floor(e.x);break;case Ed:e.x=e.x<0?0:1;break;case ef:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Td:e.y-=Math.floor(e.y);break;case Ed:e.y=e.y<0?0:1;break;case ef:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lg.DEFAULT_IMAGE=null,lg.DEFAULT_MAPPING=300,lg.DEFAULT_ANISOTROPY=1;var q=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ug=class extends ch{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:af,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new q(0,0,e,t),this.scissorTest=!1,this.viewport=new q(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lg({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:af,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ag(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dg=class extends ug{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fg=class extends lg{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tf,this.minFilter=tf,this.wrapR=Ed,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pg=class extends lg{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tf,this.minFilter=tf,this.wrapR=Ed,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mg.setFromMatrixColumn(e,0).length(),i=1/mg.setFromMatrixColumn(e,1).length(),a=1/mg.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,_g)}lookAt(e,t,n){let r=this.elements;return bg.subVectors(e,t),bg.lengthSq()===0&&(bg.z=1),bg.normalize(),vg.crossVectors(n,bg),vg.lengthSq()===0&&(Math.abs(n.z)===1?bg.x+=1e-4:bg.z+=1e-4,bg.normalize(),vg.crossVectors(n,bg)),vg.normalize(),yg.crossVectors(bg,vg),r[0]=vg.x,r[4]=yg.x,r[8]=bg.x,r[1]=vg.y,r[5]=yg.y,r[9]=bg.y,r[2]=vg.z,r[6]=yg.z,r[10]=bg.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mg.set(r[0],r[1],r[2]).length(),o=mg.set(r[4],r[5],r[6]).length(),s=mg.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hg.copy(this);let c=1/a,l=1/o,u=1/s;return hg.elements[0]*=c,hg.elements[1]*=c,hg.elements[2]*=c,hg.elements[4]*=l,hg.elements[5]*=l,hg.elements[6]*=l,hg.elements[8]*=u,hg.elements[9]*=u,hg.elements[10]*=u,t.setFromRotationMatrix(hg),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=th,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=th,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mg=new W,hg=new J,gg=new W(0,0,0),_g=new W(1,1,1),vg=new W,yg=new W,bg=new W,xg=new J,Sg=new xh,Cg=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cg.DEFAULT_ORDER=`XYZ`;var wg=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tg=0,Eg=new W,e_=new xh,t_=new J,n_=new W,r_=new W,i_=new W,a_=new xh,o_=new W(1,0,0),s_=new W(0,1,0),c_=new W(0,0,1),l_={type:`added`},u_={type:`removed`},d_={type:`childadded`,child:null},f_={type:`childremoved`,child:null},p_=!0,m_=!0,h_=class e extends ch{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ph(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Cg,r=new xh,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new G}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=p_,this.matrixWorldAutoUpdate=m_,this.matrixWorldNeedsUpdate=!1,this.layers=new wg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return e_.setFromAxisAngle(e,t),this.quaternion.multiply(e_),this}rotateOnWorldAxis(e,t){return e_.setFromAxisAngle(e,t),this.quaternion.premultiply(e_),this}rotateX(e){return this.rotateOnAxis(o_,e)}rotateY(e){return this.rotateOnAxis(s_,e)}rotateZ(e){return this.rotateOnAxis(c_,e)}translateOnAxis(e,t){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o_,e)}translateY(e){return this.translateOnAxis(s_,e)}translateZ(e){return this.translateOnAxis(c_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(t_.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?n_.copy(e):n_.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),r_.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?t_.lookAt(r_,n_,this.up):t_.lookAt(n_,r_,this.up),this.quaternion.setFromRotationMatrix(t_),r&&(t_.extractRotation(r.matrixWorld),e_.setFromRotationMatrix(t_),this.quaternion.premultiply(e_.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l_),d_.child=e,this.dispatchEvent(d_),d_.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u_),f_.child=e,this.dispatchEvent(f_),f_.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),t_.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),t_.multiply(e.parent.matrixWorld)),e.applyMatrix4(t_),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l_),d_.child=e,this.dispatchEvent(d_),d_.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(r_,e,i_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(r_,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oh(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),p_}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oh(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),p_=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oh(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),m_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oh(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),m_=e}};h_.DEFAULT_UP=new W(0,1,0);var g_=class extends h_{constructor(){super(),this.isGroup=!0,this.type=`Group`}},__={type:`move`},v_=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new g_,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new g_,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new g_,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(__)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new g_;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},y_={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},b_={h:0,s:0,l:0},x_={h:0,s:0,l:0};function S_(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sm){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=mh(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=S_(i,r,e+1/3),this.g=S_(i,r,e),this.b=S_(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=Sm){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sm){let n=y_[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=eg(e.r),this.g=eg(e.g),this.b=eg(e.b),this}copyLinearToSRGB(e){return this.r=tg(e.r),this.g=tg(e.g),this.b=tg(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sm){return K.workingToColorSpace(C_.copy(this),e),Math.round(H(C_.r*255,0,255))*65536+Math.round(H(C_.g*255,0,255))*256+Math.round(H(C_.b*255,0,255))}getHexString(e=Sm){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(C_.copy(this),t);let n=C_.r,r=C_.g,i=C_.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(C_.copy(this),t),e.r=C_.r,e.g=C_.g,e.b=C_.b,e}getStyle(e=Sm){K.workingToColorSpace(C_.copy(this),e);let t=C_.r,n=C_.g,r=C_.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(b_),this.setHSL(b_.h+e,b_.s+t,b_.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(b_),e.getHSL(x_),b_.s===0&&(b_.h=x_.h),x_.s===0&&(x_.h=b_.h);let n=hh(b_.h,x_.h,t),r=hh(b_.s,x_.s,t),i=hh(b_.l,x_.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},C_=new Y;Y.NAMES=y_;var w_=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},T_=class extends h_{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cg,this.environmentIntensity=1,this.environmentRotation=new Cg,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},E_=new W,e1=new W,t1=new W,n1=new W,r1=new W,i1=new W,a1=new W,o1=new W,s1=new W,c1=new W,l1=new q,u1=new q,d1=new q,f1=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),E_.subVectors(e,t),r.cross(E_);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){E_.subVectors(r,t),e1.subVectors(n,t),t1.subVectors(e,t);let a=E_.dot(E_),o=E_.dot(e1),s=E_.dot(t1),c=e1.dot(e1),l=e1.dot(t1),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,n1)!==null&&n1.x>=0&&n1.y>=0&&n1.x+n1.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,n1)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,n1.x),s.addScaledVector(a,n1.y),s.addScaledVector(o,n1.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return l1.setScalar(0),u1.setScalar(0),d1.setScalar(0),l1.fromBufferAttribute(e,t),u1.fromBufferAttribute(e,n),d1.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(l1,i.x),a.addScaledVector(u1,i.y),a.addScaledVector(d1,i.z),a}static isFrontFacing(e,t,n,r){return E_.subVectors(n,t),e1.subVectors(e,t),E_.cross(e1).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return E_.subVectors(this.c,this.b),e1.subVectors(this.a,this.b),E_.cross(e1).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;r1.subVectors(r,n),i1.subVectors(i,n),o1.subVectors(e,n);let s=r1.dot(o1),c=i1.dot(o1);if(s<=0&&c<=0)return t.copy(n);s1.subVectors(e,r);let l=r1.dot(s1),u=i1.dot(s1);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(r1,a);c1.subVectors(e,i);let f=r1.dot(c1),p=i1.dot(c1);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(i1,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return a1.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(a1,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(r1,a).addScaledVector(i1,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},p1=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(h1.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(h1.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,h1):h1.fromBufferAttribute(r,t),h1.applyMatrix4(e.matrixWorld),this.expandByPoint(h1);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),g1.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),g1.copy(e.boundingBox)),g1.applyMatrix4(e.matrixWorld),this.union(g1)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,h1),h1.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(C1),w1.subVectors(this.max,C1),_1.subVectors(e.a,C1),v1.subVectors(e.b,C1),y1.subVectors(e.c,C1),!t0(e0,_1,v1,y1,w1)))return!1;b1.subVectors(v1,_1),x1.subVectors(y1,v1),S1.subVectors(_1,y1);let t=[0,-b1.z,b1.y,0,-x1.z,x1.y,0,-S1.z,S1.y,b1.z,0,-b1.x,x1.z,0,-x1.x,S1.z,0,-S1.x,-b1.y,b1.x,0,-x1.y,x1.x,0,-S1.y,S1.x,0];return t0(t,_1,v1,y1,w1)?(T1.crossVectors(b1,x1),t=[T1.x,T1.y,T1.z],t0(t,_1,v1,y1,w1)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h1).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(h1).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(m1[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),m1[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),m1[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),m1[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),m1[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),m1[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),m1[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),m1[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(m1)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},m1=[new W,new W,new W,new W,new W,new W,new W,new W],h1=new W,g1=new p1,_1=new W,v1=new W,y1=new W,b1=new W,x1=new W,S1=new W,C1=new W,w1=new W,T1=new W,E1=new W,e0=[1,0,0,0,1,0,0,0,1];function t0(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){E1.fromArray(e,a);let o=i.x*Math.abs(E1.x)+i.y*Math.abs(E1.y)+i.z*Math.abs(E1.z),s=t.dot(E1),c=n.dot(E1),l=r.dot(E1);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var n0=new W,r0=new U,i0=0,a0=class extends ch{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=mf,this.version=0,this._normalizationScale=e===void 0?void 0:_h(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)r0.fromBufferAttribute(this,t),r0.applyMatrix3(e),this.setXY(t,r0.x,r0.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.applyMatrix3(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.applyMatrix4(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.applyNormalMatrix(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)n0.fromBufferAttribute(this,t),n0.transformDirection(e),this.setXYZ(t,n0.x,n0.y,n0.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vh(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yh(e,this.array):Math.round(e*t)}},o0=class extends a0{constructor(e,t,n){super(new Uint16Array(e),t,n)}},s0=class extends a0{constructor(e,t,n){super(new Uint32Array(e),t,n)}},c0=class extends a0{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=new p1,u0=new W,d0=new W,f0=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?l0.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;u0.subVectors(e,this.center);let t=u0.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(u0,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(d0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(u0.copy(e.center).add(d0)),this.expandByPoint(u0.copy(e.center).sub(d0)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p0=0,m0=new J,h0=new h_,g0=new W,_0=new p1,v0=new p1,y0=new W,b0=new W,x0=new W,S0=class e extends ch{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ph(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?s0:o0)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return m0.makeRotationFromQuaternion(e),this.applyMatrix4(m0),this}rotateX(e){return m0.makeRotationX(e),this.applyMatrix4(m0),this}rotateY(e){return m0.makeRotationY(e),this.applyMatrix4(m0),this}rotateZ(e){return m0.makeRotationZ(e),this.applyMatrix4(m0),this}translate(e,t,n){return m0.makeTranslation(e,t,n),this.applyMatrix4(m0),this}scale(e,t,n){return m0.makeScale(e,t,n),this.applyMatrix4(m0),this}lookAt(e){return h0.lookAt(e),h0.updateMatrix(),this.applyMatrix4(h0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(g0).negate(),this.translate(g0.x,g0.y,g0.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new c0(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new p1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_0.setFromBufferAttribute(n),this.morphTargetsRelative?(b0.addVectors(this.boundingBox.min,_0.min),x0.addVectors(this.boundingBox.max,_0.max),this.boundingBox.expandByPoint(b0),this.boundingBox.expandByPoint(x0)):(this.boundingBox.expandByPoint(_0.min),this.boundingBox.expandByPoint(_0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new f0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(_0.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];v0.setFromBufferAttribute(n),this.morphTargetsRelative?(b0.addVectors(_0.min,v0.min),x0.addVectors(_0.max,v0.max),_0.expandByPoint(b0),_0.expandByPoint(x0)):(_0.expandByPoint(v0.min),_0.expandByPoint(v0.max))}_0.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)y0.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(y0));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)y0.fromBufferAttribute(a,t),o&&(g0.fromBufferAttribute(e,t),y0.add(g0)),r=Math.max(r,n.distanceToSquared(y0))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new a0(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new a0(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)y0.fromBufferAttribute(e,t),y0.normalize(),e.setXYZ(t,y0.x,y0.y,y0.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new a0(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},C0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=ph()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=w0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=w0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function w0(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ph()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var T0=new W,E0=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_h(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.applyMatrix4(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.applyNormalMatrix(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)T0.fromBufferAttribute(this,t),T0.transformDirection(e),this.setXYZ(t,T0.x,T0.y,T0.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ih(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new a0(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ih(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?vh(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yh(e,this.data.array):Math.round(e*t)}},ev=new W,tv=new W,nv=new G,rv=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ev.subVectors(n,t).cross(tv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ev),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nv.getNormalMatrix(e),r=this.coplanarPoint(ev).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iv=0,av=class extends ch{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=ph(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Em,this.stencilZFail=Em,this.stencilZPass=Em,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rv().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ov=new W,sv=new W,cv=class extends h_{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ov.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(ov);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ov.setFromMatrixPosition(e.matrixWorld),sv.setFromMatrixPosition(this.matrixWorld);let n=ov.distanceTo(sv)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},lv=new W,uv=new W,dv=new W,fv=new W,pv=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lv)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lv.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lv.copy(this.origin).addScaledVector(this.direction,t),lv.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uv.copy(e).add(t).multiplyScalar(.5),dv.copy(t).sub(e).normalize(),fv.copy(this.origin).sub(uv);let i=e.distanceTo(t)*.5,a=-this.direction.dot(dv),o=fv.dot(this.direction),s=-fv.dot(dv),c=fv.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uv).addScaledVector(dv,d),f}intersectSphere(e,t){if(e.radius<0)return null;lv.subVectors(e.center,this.origin);let n=lv.dot(this.direction),r=lv.dot(lv)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,lv)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let P=re*(le*D+ue*A+de*M);return(fe>0?P<0:P>0)?null:this.at(P/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mv=class extends av{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cg,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hv=new J,gv=new pv,_v=new f0,vv=new W,yv=new W,bv=new W,xv=new W,Sv=new W,Cv=new W,wv=new W,Tv=new U,Ev=new U,ey=new U,ty=new q,ny=new q,ry=new W,iy=new W,ay=class extends h_{constructor(e=new S0,t=new mv){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ny.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ty.fromBufferAttribute(a[e],t),o?ny.addScaledVector(ty,r):ny.addScaledVector(ty.sub(n),r))}n.add(ny)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_v.copy(n.boundingSphere),_v.applyMatrix4(i),gv.copy(e.ray).recast(e.near),_v.containsPoint(gv.origin)===!1&&(gv.intersectSphere(_v,vv)===null||gv.origin.distanceToSquared(vv)>(e.far-e.near)**2)||(hv.copy(i).invert(),gv.copy(e.ray).applyMatrix4(hv),(n.boundingBox===null||gv.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gv)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oy(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oy(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oy(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oy(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oy(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,yv),e.getVertexAttribute(`position`,c,bv),e.getVertexAttribute(`position`,l,xv);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;iy.copy(s),iy.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(iy);return c<n.near||c>n.far?null:{distance:c,point:iy.clone(),object:e}}(e,t,n,r,yv,bv,xv,ry);if(u){let t=new W;f1.getBarycoord(ry,yv,bv,xv,t),i&&(e.getVertexAttribute(`uv`,s,Tv),e.getVertexAttribute(`uv`,c,Ev),e.getVertexAttribute(`uv`,l,ey),u.uv=new U().addScaledVector(Tv,t.x).addScaledVector(Ev,t.y).addScaledVector(ey,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Tv),e.getVertexAttribute(`uv1`,c,Ev),e.getVertexAttribute(`uv1`,l,ey),u.uv1=new U().addScaledVector(Tv,t.x).addScaledVector(Ev,t.y).addScaledVector(ey,t.z)),o&&(e.getVertexAttribute(`normal`,s,Sv),e.getVertexAttribute(`normal`,c,Cv),e.getVertexAttribute(`normal`,l,wv),u.normal=new W().addScaledVector(Sv,t.x).addScaledVector(Cv,t.y).addScaledVector(wv,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};f1.getNormal(yv,bv,xv,n.normal),u.face=n,u.barycoord=t}return u}var sy=new q,cy=new q,ly=new q,uy=new q,dy=new q,fy=new W,py=new f0,my=new J,hy=new pv,gy=class extends ay{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=wd,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new p1),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fy),this.boundingBox.expandByPoint(fy)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new f0),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fy),this.boundingSphere.expandByPoint(fy)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),py.copy(this.boundingSphere),py.applyMatrix4(r),e.ray.intersectsSphere(py)!==!1&&(my.copy(r).invert(),hy.copy(e.ray).applyMatrix4(my),this.boundingBox===null||hy.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,hy))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(dy.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,dy),n.x=dy.x,n.y=dy.y,n.z=dy.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new q,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cy.fromBufferAttribute(r.attributes.skinIndex,e),ly.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(sy.copy(t),t.set(0,0,0,0)):(sy.set(t.x,t.y,t.z,1),t.set(0,0,0)),sy.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ly.getComponent(e);if(r!==0){let i=cy.getComponent(e);uy.copy(sy).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(uy,r)}}return t.isVector4&&(t.w=sy.w),t.applyMatrix4(this.bindMatrixInverse)}},_y=class extends h_{constructor(){super(),this.isBone=!0,this.type=`Bone`}},vy=class extends lg{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tf,l=tf,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yy=new J,by=new J,xy=class e{constructor(e=[],t=[]){this.uuid=ph(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:by;yy.multiplyMatrices(i,t[r]),yy.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vy(t,e,e,Cf,mf);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new _y),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Sy=class extends a0{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cy=new J,wy=new J,Ty=[],Ey=new p1,e2=new J,t2=new ay,n2=new f0,r2=class extends ay{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sy(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,e2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new p1),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cy),Ey.copy(e.boundingBox).applyMatrix4(Cy),this.boundingBox.union(Ey)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new f0),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cy),n2.copy(e.boundingSphere).applyMatrix4(Cy),this.boundingSphere.union(n2)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(t2.geometry=this.geometry,t2.material=this.material,t2.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),n2.copy(this.boundingSphere),n2.applyMatrix4(n),e.ray.intersectsSphere(n2)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cy),wy.multiplyMatrices(n,Cy),t2.matrixWorld=wy,t2.raycast(e,Ty);for(let e=0,n=Ty.length;e<n;e++){let n=Ty[e];n.instanceId=i,n.object=this,t.push(n)}Ty.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sy(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vy(new Float32Array(r*this.count),r,this.count,Ef,mf));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},i2=new f0,a2=new U(.5,.5),o2=new W,s2=class{constructor(e=new rv,t=new rv,n=new rv,r=new rv,i=new rv,a=new rv){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=th,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),i2.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),i2.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(i2)}intersectsSprite(e){return i2.center.set(0,0,0),i2.radius=.7071067811865476+a2.distanceTo(e.center),i2.applyMatrix4(e.matrixWorld),this.intersectsSphere(i2)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(o2.x=r.normal.x>0?e.max.x:e.min.x,o2.y=r.normal.y>0?e.max.y:e.min.y,o2.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(o2)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c2=new J,l2=class e{constructor(){this.coordinateSystem=th,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];c2.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new s2),n[e].setFromProjectionMatrix(c2,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new s2),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},u2=class extends av{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},d2=new W,f2=new W,p2=new J,m2=new pv,h2=new f0,g2=new W,_2=new W,v2=class extends h_{constructor(e=new S0,t=new u2){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)d2.fromBufferAttribute(t,e-1),f2.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=d2.distanceTo(f2);e.setAttribute(`lineDistance`,new c0(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),h2.copy(n.boundingSphere),h2.applyMatrix4(r),h2.radius+=i,e.ray.intersectsSphere(h2)===!1)return;p2.copy(r).invert(),m2.copy(e.ray).applyMatrix4(p2);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=y2(this,e,m2,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=y2(this,e,m2,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=y2(this,e,m2,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=y2(this,e,m2,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function y2(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(d2.fromBufferAttribute(s,i),f2.fromBufferAttribute(s,a),n.distanceSqToSegment(d2,f2,g2,_2)>r)return;g2.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(g2);if(!(c<t.near||c>t.far))return{distance:c,point:_2.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var b2=new W,x2=new W,S2=class extends v2{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)b2.fromBufferAttribute(t,e),x2.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+b2.distanceTo(x2);e.setAttribute(`lineDistance`,new c0(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},C2=class extends v2{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},w2=class extends av{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T2=new J,E2=new pv,e4=new f0,t4=new W,n4=class extends h_{constructor(e=new S0,t=new w2){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),e4.copy(n.boundingSphere),e4.applyMatrix4(r),e4.radius+=i,e.ray.intersectsSphere(e4)===!1)return;T2.copy(r).invert(),E2.copy(e.ray).applyMatrix4(T2);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);t4.fromBufferAttribute(l,n),r4(t4,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)t4.fromBufferAttribute(l,a),r4(t4,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function r4(e,t,n,r,i,a,o){let s=E2.distanceSqToPoint(e);if(s<n){let n=new W;E2.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var i4=class extends lg{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},a4=class extends lg{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},o4=class extends lg{constructor(e,t,n=pf,r,i,a,o=tf,s=tf,c,l=wf,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ag(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},s4=class extends o4{constructor(e,t=pf,n=301,r,i,a=tf,o=tf,s,c=wf){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},c4=class extends lg{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},l4=class e extends S0{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new c0(c,3)),this.setAttribute(`normal`,new c0(l,3)),this.setAttribute(`uv`,new c0(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},u4=class e extends S0{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new c0(u,3)),this.setAttribute(`normal`,new c0(d,3)),this.setAttribute(`uv`,new c0(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},d4=class e extends S0{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new c0(p,3)),this.setAttribute(`normal`,new c0(m,3)),this.setAttribute(`uv`,new c0(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},f4=class e extends S0{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new c0(p,3)),this.setAttribute(`normal`,new c0(m,3)),this.setAttribute(`uv`,new c0(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function p4(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(h4(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(h4(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function m4(e){let t={};for(let n=0;n<e.length;n++){let r=p4(e[n]);for(let e in r)t[e]=r[e]}return t}function h4(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function g4(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var _4={clone:p4,merge:m4},v4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,b4=class extends av{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v4,this.fragmentShader=y4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=p4(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},x4=class extends b4{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},S4=class extends av{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cg,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},C4=class extends S4{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oh(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oh(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},w4=class extends av{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T4=class extends av{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function E4(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e3(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function t3(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function n3(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var r3=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},i3=class extends r3{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_m,endingEnd:_m}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vm:i=e,o=2*t-n;break;case ym:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case vm:a=e,s=2*n-t;break;case ym:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},a3=class extends r3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},o3=class extends r3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},s3=class extends r3{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=u3(n,t,g,y,r);i[p]=c3(x,o,_,b,m)}return i}};function c3(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function l3(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function u3(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=c3(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=l3(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var d3=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=E4(t,this.TimeBufferType),this.values=E4(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:E4(e.times,Array),values:E4(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e3(e.settings)&&(n.settings={inTangents:E4(e.settings.inTangents,Array),outTangents:E4(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new a3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new i3(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new s3(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pm:t=this.InterpolantFactoryMethodDiscrete;break;case mm:t=this.InterpolantFactoryMethodLinear;break;case hm:t=this.InterpolantFactoryMethodSmooth;break;case gm:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pm;case this.InterpolantFactoryMethodLinear:return mm;case this.InterpolantFactoryMethodSmooth:return hm;case this.InterpolantFactoryMethodBezier:return gm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;e3(this.settings)&&(f3(this.settings.inTangents,e),f3(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e3(this.settings)&&(p3(this.settings.inTangents,e),p3(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===hm,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e3(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function f3(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function p3(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}d3.prototype.ValueTypeName=``,d3.prototype.TimeBufferType=Float32Array,d3.prototype.ValueBufferType=Float32Array,d3.prototype.DefaultInterpolation=mm;var m3=class extends d3{constructor(e,t,n){super(e,t,n)}};m3.prototype.ValueTypeName=`bool`,m3.prototype.ValueBufferType=Array,m3.prototype.DefaultInterpolation=pm,m3.prototype.InterpolantFactoryMethodLinear=void 0,m3.prototype.InterpolantFactoryMethodSmooth=void 0;var h3=class extends d3{constructor(e,t,n,r){super(e,t,n,r)}};h3.prototype.ValueTypeName=`color`;var g3=class extends d3{constructor(e,t,n,r){super(e,t,n,r)}};g3.prototype.ValueTypeName=`number`;var _3=class extends r3{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xh.slerpFlat(i,0,a,c-o,a,c,s);return i}},v3=class extends d3{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _3(this.times,this.values,this.getValueSize(),e)}};v3.prototype.ValueTypeName=`quaternion`,v3.prototype.InterpolantFactoryMethodSmooth=void 0;var y3=class extends d3{constructor(e,t,n){super(e,t,n)}};y3.prototype.ValueTypeName=`string`,y3.prototype.ValueBufferType=Array,y3.prototype.DefaultInterpolation=pm,y3.prototype.InterpolantFactoryMethodLinear=void 0,y3.prototype.InterpolantFactoryMethodSmooth=void 0;var b3=class extends d3{constructor(e,t,n,r){super(e,t,n,r)}};b3.prototype.ValueTypeName=`vector`;var x3=class{constructor(e=``,t=-1,n=[],r=bm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=ph(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(S3(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(d3.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=t3(o);o=n3(o,1,c),s=n3(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new g3(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function S3(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return g3;case`vector`:case`vector2`:case`vector3`:case`vector4`:return b3;case`color`:return h3;case`quaternion`:return v3;case`bool`:case`boolean`:return m3;case`string`:return y3}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),e3(e.settings)&&(n.settings={inTangents:E4(e.settings.inTangents,Float32Array),outTangents:E4(e.settings.outTangents,Float32Array)}),n}var C3={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(w3(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!w3(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function w3(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var T3=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},E3=class{constructor(e){this.manager=e===void 0?T3:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};E3.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var e6={},t6=class extends Error{constructor(e,t){super(e),this.response=t}},n6=class extends E3{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=C3.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(e6[e]!==void 0){e6[e].push({onLoad:t,onProgress:n,onError:r});return}e6[e]=[],e6[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=e6[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new t6(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{C3.add(`file:${e}`,t);let n=e6[e];delete e6[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=e6[e];if(n===void 0)throw this.manager.itemError(e),t;delete e6[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},r6=new WeakMap,i6=class extends E3{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=C3.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=r6.get(a);e===void 0&&(e=[],r6.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=nh(`img`);function s(){l(),t&&t(this);let n=r6.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}r6.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),C3.remove(`image:${e}`);let n=r6.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}r6.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),C3.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},a6=class extends E3{constructor(e){super(e)}load(e,t,n,r){let i=new lg,a=new i6(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},o6=class extends h_{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},s6=class extends o6{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(h_.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},c6=new J,l6=new W,u6=new W,d6=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=cf,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new s2,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new q(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;l6.setFromMatrixPosition(e.matrixWorld),t.position.copy(l6),u6.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u6),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){c6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(c6,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(c6)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},f6=new W,p6=new xh,m6=new W,h6=class extends h_{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=th,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(f6,p6,m6),m6.x===1&&m6.y===1&&m6.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f6,p6,m6.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(f6,p6,m6),m6.x===1&&m6.y===1&&m6.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f6,p6,m6.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},g6=new W,_6=new U,v6=new U,y6=class extends h6{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fh*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){g6.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(g6.x,g6.y).multiplyScalar(-e/g6.z),g6.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(g6.x,g6.y).multiplyScalar(-e/g6.z)}getViewSize(e,t){return this.getViewBounds(e,_6,v6),t.subVectors(v6,_6)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},b6=class extends d6{constructor(){super(new y6(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fh*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},x6=class extends o6{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(h_.DEFAULT_UP),this.updateMatrix(),this.target=new h_,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new b6}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},S6=class extends d6{constructor(){super(new y6(90,1,.5,500)),this.isPointLightShadow=!0}},C6=class extends o6{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new S6}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},w6=class extends h6{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T6=class extends d6{constructor(){super(new w6(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},E6=class extends o6{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(h_.DEFAULT_UP),this.updateMatrix(),this.target=new h_,this.shadow=new T6}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},eb=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},tb=new WeakMap,nb=class extends E3{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=C3.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{tb.has(a)===!0?(r&&r(tb.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return C3.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),tb.set(s,t),C3.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});C3.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rb=-90,ib=1,ab=class extends h_{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new y6(rb,ib,e,t);r.layers=this.layers,this.add(r);let i=new y6(rb,ib,e,t);i.layers=this.layers,this.add(i);let a=new y6(rb,ib,e,t);a.layers=this.layers,this.add(a);let o=new y6(rb,ib,e,t);o.layers=this.layers,this.add(o);let s=new y6(rb,ib,e,t);s.layers=this.layers,this.add(s);let c=new y6(rb,ib,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ob=class extends y6{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sb=RegExp(`[\\[\\]\\.:\\/]`,`g`),cb=`[^\\[\\]\\.:\\/]`,lb=`((?:WC+[\\/:])*)`.replace(`WC`,cb),ub=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cb),db=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cb),fb=RegExp(`^`+lb+`([^\\[\\]:\\/]+)?`+ub+db+`$`),pb=[`material`,`materials`,`bones`,`map`],mb=[`__proto__`,`constructor`,`prototype`],hb=class{constructor(e,t,n){let r=n||gb.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gb=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sb,``)}static parseTrackName(e){let t=fb.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pb.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mb.includes(r)||mb.includes(n.objectIndex)||mb.includes(i)||mb.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gb.Composite=hb,gb.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gb.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gb.prototype.GetterByBindingType=[gb.prototype._getValue_direct,gb.prototype._getValue_array,gb.prototype._getValue_arrayElement,gb.prototype._getValue_toArray],gb.prototype.SetterByBindingTypeAndVersioning=[[gb.prototype._setValue_direct,gb.prototype._setValue_direct_setNeedsUpdate,gb.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gb.prototype._setValue_array,gb.prototype._setValue_array_setNeedsUpdate,gb.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gb.prototype._setValue_arrayElement,gb.prototype._setValue_arrayElement_setNeedsUpdate,gb.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gb.prototype._setValue_fromArray,gb.prototype._setValue_fromArray_setNeedsUpdate,gb.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var _b=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),vb=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),_b.floatView[0]=e;let t=_b.uint32View[0],n=t>>23&511;return _b.baseTable[n]+((t&8388607)>>_b.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return _b.uint32View[0]=_b.mantissaTable[_b.offsetTable[t]+(e&1023)]+_b.exponentTable[t],_b.floatView[0]}(e)}};function yb(e,t,n,r){let i=function(e){switch(e){case cf:case lf:return{byteLength:1,components:1};case df:case uf:case hf:return{byteLength:2,components:1};case gf:case _f:return{byteLength:2,components:4};case pf:case ff:case mf:return{byteLength:4,components:1};case yf:case bf:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case xf:return e*t;case Ef:case ep:return e*t/i.components*i.byteLength;case tp:case np:return e*t*2/i.components*i.byteLength;case Sf:return e*t*3/i.components*i.byteLength;case Cf:case rp:return e*t*4/i.components*i.byteLength;case ip:case ap:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case op:case sp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lp:case dp:return Math.max(e,16)*Math.max(t,8)/4;case cp:case up:return Math.max(e,8)*Math.max(t,8)/2;case fp:case pp:case hp:case gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mp:case _p:case vp:case yp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Cp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case wp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ep:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case em:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tm:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nm:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rm:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case im:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case am:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case om:case sm:case cm:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lm:case um:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dm:case fm:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function bb(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xb(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Sb=class extends dg{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new i4(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new l4(5,5,5),i=new b4({name:`CubemapFromEquirect`,uniforms:p4(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ay(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=af),new ab(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cb=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ab(1,10,null),this._boxMesh=new ay(new l4(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=e8(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eb(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e8(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eb(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wb(e,t,n){return new Sb(e,{minFilter:sf,generateMipmaps:t,type:hf,colorSpace:Cm,depthBuffer:n})}function Tb(e,t,n){return new b4({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Eb(e){return Tb(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function e8(e){return Tb(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t8=256,n8=256,r8=512,i8=class{constructor(e){this._cubeMapGenerator=new Cb(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gh(6/i),16),t8),o=Math.min(2*a,n8),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wb(a,!1,!1),n.texture.minFilter=af);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tb(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gh(n),n8),r8);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wb(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},a8={basic:{uniforms:m4([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:m4([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:m4([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:m4([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:m4([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:m4([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:m4([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:m4([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:m4([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:m4([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:m4([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:m4([Z.common,Z.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:m4([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};a8.physical={uniforms:m4([a8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var o8={r:0,b:0,g:0},s8=new J,c8=new G;c8.set(-1,0,0,0,1,0,0,0,1);function l8(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new i8(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(o8,g4(e)),n.buffers.color.setClear(o8.r,o8.g,o8.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ay(new l4(1,1,1),new b4({name:`BackgroundCubeMaterial`,uniforms:p4(a8.backgroundCube.uniforms),vertexShader:a8.backgroundCube.vertexShader,fragmentShader:a8.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s8.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c8),l.material.toneMapped=K.getTransfer(i.colorSpace)!==Tm,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ay(new d4(2,2),new b4({name:`BackgroundMaterial`,uniforms:p4(a8.background.uniforms),vertexShader:a8.background.vertexShader,fragmentShader:a8.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==Tm,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function u8(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function d8(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f8(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p8(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rv,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var m8=256,h8=3,g8=20,_8=256,v8=16,y8=3,b8=new W,x8=new Y,S8=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cb(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=b8}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(x8));let h=new ab(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m8,gh(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?m8:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wb(e,!1,!1),n=Math.log2(e)-h8;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wb(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tb(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_8}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Tb(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v8}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/v8);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-y8)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_8*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tb(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g8}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function C8(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new S8(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new S8(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Sb(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function w8(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&oh(`WebGLRenderer: `+e+` extension not supported.`),t}}}function T8(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?s0:o0)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function E8(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ex(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function tx(e,t,n){let r=new WeakMap,i=new q;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fg(h,p,m,u);g.type=mf,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nx(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rx={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ix(e,t,n,r,i,a){let o=new dg(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new S0;u.setAttribute(`position`,new c0([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new c0([0,2,0,0,2,0],2));let d=new x4({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ay(u,d),p=new w6(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new dg(t,n,{type:hf,depthBuffer:!1,stencilBuffer:!1}),c=new dg(t,n,{type:hf,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new o4(t,n),a===!0&&(l.format=Tf,l.type=vf)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rx[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ax=new lg,ox=new o4(1,1),sx=new s4(1),cx=new fg,lx=new pg,ux=new i4,dx=[],fx=[],px=new Float32Array(16),mx=new Float32Array(9),hx=new Float32Array(4);function gx(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dx[i];if(a===void 0&&(a=new Float32Array(i),dx[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _x(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vx(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yx(e,t){let n=fx[t];n===void 0&&(n=new Int32Array(t),fx[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_x(n,t))return;e.uniform2fv(this.addr,t),vx(n,t)}}function Sx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_x(n,t))return;e.uniform3fv(this.addr,t),vx(n,t)}}function Cx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_x(n,t))return;e.uniform4fv(this.addr,t),vx(n,t)}}function wx(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_x(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vx(n,t)}else{if(_x(n,r))return;hx.set(r),e.uniformMatrix2fv(this.addr,!1,hx),vx(n,r)}}function Tx(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_x(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vx(n,t)}else{if(_x(n,r))return;mx.set(r),e.uniformMatrix3fv(this.addr,!1,mx),vx(n,r)}}function Ex(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_x(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vx(n,t)}else{if(_x(n,r))return;px.set(r),e.uniformMatrix4fv(this.addr,!1,px),vx(n,r)}}function e5(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function t5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_x(n,t))return;e.uniform2iv(this.addr,t),vx(n,t)}}function n5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_x(n,t))return;e.uniform3iv(this.addr,t),vx(n,t)}}function r5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_x(n,t))return;e.uniform4iv(this.addr,t),vx(n,t)}}function i5(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function a5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_x(n,t))return;e.uniform2uiv(this.addr,t),vx(n,t)}}function o5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_x(n,t))return;e.uniform3uiv(this.addr,t),vx(n,t)}}function s5(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_x(n,t))return;e.uniform4uiv(this.addr,t),vx(n,t)}}function c5(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function l5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?c5(ox):ax,n.setTexture2D(t||a,i)}function u5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lx,i)}function d5(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?c5(sx):ux,n.setTextureCube(t||a,i)}function f5(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cx,i)}function p5(e,t){e.uniform1fv(this.addr,t)}function m5(e,t){let n=gx(t,this.size,2);e.uniform2fv(this.addr,n)}function h5(e,t){let n=gx(t,this.size,3);e.uniform3fv(this.addr,n)}function g5(e,t){let n=gx(t,this.size,4);e.uniform4fv(this.addr,n)}function _5(e,t){let n=gx(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v5(e,t){let n=gx(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function y5(e,t){let n=gx(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b5(e,t){e.uniform1iv(this.addr,t)}function x5(e,t){e.uniform2iv(this.addr,t)}function S5(e,t){e.uniform3iv(this.addr,t)}function C5(e,t){e.uniform4iv(this.addr,t)}function w5(e,t){e.uniform1uiv(this.addr,t)}function T5(e,t){e.uniform2uiv(this.addr,t)}function E5(e,t){e.uniform3uiv(this.addr,t)}function e7(e,t){e.uniform4uiv(this.addr,t)}function t7(e,t,n){let r=this.cache,i=t.length,a=yx(n,i),o;_x(r,a)||(e.uniform1iv(this.addr,a),vx(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?c5(ox):ax;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function n7(e,t,n){let r=this.cache,i=t.length,a=yx(n,i);_x(r,a)||(e.uniform1iv(this.addr,a),vx(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lx,a[e])}function r7(e,t,n){let r=this.cache,i=t.length,a=yx(n,i),o;_x(r,a)||(e.uniform1iv(this.addr,a),vx(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?c5(sx):ux;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function i7(e,t,n){let r=this.cache,i=t.length,a=yx(n,i);_x(r,a)||(e.uniform1iv(this.addr,a),vx(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cx,a[e])}var a7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bx;case 35664:return xx;case 35665:return Sx;case 35666:return Cx;case 35674:return wx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return e5;case 35667:case 35671:return t5;case 35668:case 35672:return n5;case 35669:case 35673:return r5;case 5125:return i5;case 36294:return a5;case 36295:return o5;case 36296:return s5;case 35678:case 36198:case 36298:case 36306:case 35682:return l5;case 35679:case 36299:case 36307:return u5;case 35680:case 36300:case 36308:case 36293:return d5;case 36289:case 36303:case 36311:case 36292:return f5}}(t.type)}},o7=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return p5;case 35664:return m5;case 35665:return h5;case 35666:return g5;case 35674:return _5;case 35675:return v5;case 35676:return y5;case 5124:case 35670:return b5;case 35667:case 35671:return x5;case 35668:case 35672:return S5;case 35669:case 35673:return C5;case 5125:return w5;case 36294:return T5;case 36295:return E5;case 36296:return e7;case 35678:case 36198:case 36298:case 36306:case 35682:return t7;case 35679:case 36299:case 36307:return n7;case 35680:case 36300:case 36308:case 36293:return r7;case 36289:case 36303:case 36311:case 36292:return i7}}(t.type)}},s7=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},c7=/(\w+)(\])?(\[|\.)?/g;function l7(e,t){e.seq.push(t),e.map[t.id]=t}function u7(e,t,n){let r=e.name,i=r.length;for(c7.lastIndex=0;;){let a=c7.exec(r),o=c7.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){l7(n,l===void 0?new a7(s,e,t):new o7(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new s7(s),l7(n,e)),n=e}}}var d7=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);u7(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function f7(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var p7=37297,m7=0,h7=new G;function g7(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _7={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},v7=new W;function y7(e){return e!==``}function b7(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x7(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S7=/^[ \t]*#include +<([\w\d./]+)>/gm;function C7(e){return e.replace(S7,w7)}function w7(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C7(n)}var T7=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E7(e){return e.replace(T7,e9)}function e9(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t9(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n9={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r9={302:`ENVMAP_MODE_REFRACTION`},i9={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a9(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n9[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r9[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i9[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y7).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y7).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y7).join(`
`)).length>0&&(g+=`
`)):(h=[t9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y7).join(`
`),g=[t9(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_7[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(h7,K.workingColorSpace,e);let t=`mat3( ${h7.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case wm:return[t,`LinearTransferOETF`];case Tm:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(v7),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${v7.x.toFixed(4)}, ${v7.y.toFixed(4)}, ${v7.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y7).join(`
`)),o=C7(o),o=b7(o,n),o=x7(o,n),s=C7(s),s=b7(s,n),s=x7(s,n),o=E7(o),s=E7(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=f7(i,i.VERTEX_SHADER,v),x=f7(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=g7(i,b,`vertex`),n=g7(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new d7(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,p7)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m7++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o9=0,s9=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c9(e),t.set(e,n)),n}},c9=class{constructor(e){this.id=o9++,this.code=e,this.usedTimes=0}};function l9(e,t,n,r,i,a){let o=new wg,s=new s9,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=a8[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,P=i.anisotropy>0,F=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=P&&!!i.anisotropyMap,be=F&&!!i.clearcoatMap,xe=F&&!!i.clearcoatNormalMap,Se=F&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ct.length-1:null,envMapSize:ae?ct[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:P,anisotropyMap:ye,clearcoat:F,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ve,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||P),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=a8[t];n=_4.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a9(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u9(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f9(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p9(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d9),r.length>1&&r.sort(t||f9),i.length>1&&i.sort(t||f9)}}}function m9(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p9,e.set(t,[i])):n>=r.length?(i=new p9,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h9(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Y};break;case`SpotLight`:n={position:new W,direction:new W,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var g9=0;function _9(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function v9(e){let t=new h9,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_9);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=g9++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function y9(e){let t=new v9(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function b9(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new y9(e),t.set(n,[a])):r>=i.length?(a=new y9(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var x9=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S9=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C9=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],w9=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],T9=new J,E9=new W,eS=new W;function tS(e,t,n){let r=new s2,i=new U,a=new U,o=new q,s=new w4,c=new T4,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new b4({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:x9,fragmentShader:S9}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new S0;m.setAttribute(`position`,new a0(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ay(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new dg(i.x,i.y,{format:tp,type:hf,minFilter:af,magFilter:af,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new o4(i.x,i.y,mf),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=wf,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tf,d.map.depthTexture.magFilter=tf}else l.isPointLight?(d.map=new Sb(i.x),d.map.depthTexture=new s4(i.x,pf)):(d.map=new dg(i.x,i.y),d.map.depthTexture=new o4(i.x,i.y,pf)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=wf,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=af,d.map.depthTexture.magFilter=af):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tf,d.map.depthTexture.magFilter=tf);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),E9.setFromMatrixPosition(l.matrixWorld),e.position.copy(E9),eS.copy(e.position),eS.add(C9[t]),e.up.copy(w9[t]),e.lookAt(eS),e.updateMatrixWorld(),n.makeTranslation(-E9.x,-E9.y,-E9.z),T9.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(T9,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new dg(i.x,i.y,{format:tp,type:hf}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function nS(e,t){let n=new function(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sh[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new q().fromArray(ne),ae=new q().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),P(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function P(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function F(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),F(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:P,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:F,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function rS(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):nh(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wm:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Tf,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[Td]:e.REPEAT,[Ed]:e.CLAMP_TO_EDGE,[ef]:e.MIRRORED_REPEAT},re={[tf]:e.NEAREST,[nf]:e.NEAREST_MIPMAP_NEAREST,[rf]:e.NEAREST_MIPMAP_LINEAR,[af]:e.LINEAR,[of]:e.LINEAR_MIPMAP_NEAREST,[sf]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&oh(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=tf,s=s!==1003&&s!==1006&&a.mipmaps.length>0?nf:tf),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Tf,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=yb(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=yb(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),F(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,P(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;F(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,P(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);F(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,P(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,P(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=P(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)F(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)F(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function P(e){return Math.min(i.maxSamples,e.samples)}function F(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&F(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=P(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(F(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=N,this.useMultisampledRTT=F,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function iS(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var aS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sS=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new c4(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new b4({vertexShader:aS,fragmentShader:oS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ay(new d4(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cS=class extends ch{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new sS,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new y6;T.viewport=new q;let E=new y6;E.viewport=new q;let D=[T,E],O=new ob,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new v_,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new v_,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new v_,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Tf:wf,a=_.stencil?vf:pf);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new dg(d.textureWidth,d.textureHeight,{format:Cf,type:cf,depthTexture:new o4(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new dg(f.framebufferWidth,f.framebufferHeight,{format:Cf,type:cf,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fh*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new bb;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new y6,o.layers.enable(n),o.viewport=new q,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new c4,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},lS=new J,uS=new G;uS.set(-1,0,0,0,1,0,0,0,1);function dS(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(lS.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(uS),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,g4(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function fS(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var pS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mS=null,hS=class{constructor(e={}){let{canvas:t=function(){let e=nh(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cf}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([rp,np,ep]),g=new Set([cf,pf,df,vf,gf,_f]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Sm;let j=0,ee=0,M=null,te=-1,ne=null,re=new q,ie=new q,ae=null,oe=new Y(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new q(0,0,ce,N),P=new q(0,0,ce,N),F=!1,pe=new s2,me=new l2,he=!1,ge=!1,_e=new J,ve=new W,ye=new q,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return M===null?le:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),V(`WebGLRenderer: `+e.message),e}function _t(){we=new w8(I),we.init(),mt=new iS(I,we),Te=new f8(I,we,e,mt),L=new nS(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new ex(I),R=new u9,z=new rS(I,we,L,R,Te,mt,Ee),et=new C8(T),tt=new xb(I),ht=new u8(I,tt),nt=new T8(I,tt,Ee,ht),rt=new nx(I,nt,tt,ht,Ee),dt=new tx(I,Te,z),ct=new p8(R),it=new l9(T,et,we,Te,ht,ct),at=new dS(T,R),ot=new m9,st=new b9(we),ut=new l8(T,et,L,rt,p,s),lt=new tS(T,rt,Te),gt=new fS(I,Ee,Te,L),ft=new d8(I,we,Ee),pt=new E8(I,we,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new ix(m,t.width,t.height,o,r,i));let vt=new cS(T,I);function yt(e){e.preventDefault(),ih(`WebGLRenderer: Context Lost.`),E=!0}function bt(){ih(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.viewport(re.copy(fe).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(P)},this.setScissor=function(e,t,n,r){e.isVector4?P.set(e.x,e.y,e.z,e.w):P.set(e,t,n,r),L.scissor(ie.copy(P).multiplyScalar(Se()).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(e){L.setScissorTest(F=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ne)){let t=e===ne&&r.id===te;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(mS===null&&(mS=new vy(pS,16,16,tp,hf),mS.name=`DFG_LUT`,mS.minFilter=af,mS.magFilter=af,mS.wrapS=Ed,mS.wrapT=Ed,mS.generateMipmaps=!1,mS.needsUpdate=!0),mS)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}d7.upload(I,ln(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(d7.upload(I,ln(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new bb;function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(re.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new dg(1,1,{generateMipmaps:!0,type:e?hf:cf,minFilter:sf,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=d7.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,th,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),xe&&ut.render(e),nn(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,L.viewport(re),L.scissor(ie),L.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).round(),ie.copy(P).multiplyScalar(le).round(),ae=F;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(re),L.scissor(ie),L.setScissorTest(ae),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return th}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},gS=40,_S=20,vS=new Y(`#d10010`),yS=new Y(`#b9bcc0`),bS=class{dots;places=new a0(new Float32Array(120),3);material;constructor(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);for(let[e,t]of[[0,1],[.22,.95],[.4,.55],[.65,.2],[1,0]])n.addColorStop(e,`rgba(255, 255, 255, ${t})`);t.fillStyle=n,t.fillRect(0,0,64,64),this.material=new w2({map:new a4(e),size:_S,sizeAttenuation:!1,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}),this.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`gl_PointSize = size;`,`gl_PointSize = size * clamp(pow(100.0 / max(-mvPosition.z, 1.0), 0.65), 0.4, 1.25);`)};let r=new S0;r.setAttribute(`position`,this.places),this.dots=new n4(r,this.material),this.dots.frustumCulled=!1,this.dots.renderOrder=5,this.dots.visible=!1}update({sea:e,terrain:t},n,r){if(this.dots.visible=!!n?.alive&&r!==null,!n||!r||!this.dots.visible)return;let i=le(n,r,e),a=Math.min(i.length,gS),o=i.length>gS?73:1;for(let n=0;n<a;n++){let{x:r,z:a}=i[n*o%i.length];this.places.setXYZ(n,r,Math.max(e.heightAt(r,a),t.heightAt(r,a))+.4,a)}this.places.needsUpdate=!0,this.dots.geometry.setDrawRange(0,a),this.material.color.copy(n.reload[r.side]===0?vS:yS)}},xS=50,SS={yaw:0,tilt:.17,distance:58},CS=class{camera=new y6(xS,1,.5,9e3);yaw=SS.yaw;tilt=SS.tilt;distance=SS.distance;heading=0;returning=!1;keySpeed={turn:0,tilt:0,zoom:0};focus=new W;size=1;started=!1;gunner=null;gunnerShare=0;locked=!1;idle=!1;lift=0;shakeTime=0;shaking=0;calm=window.matchMedia(`(prefers-reduced-motion: reduce)`);constructor(e){e.addEventListener(`pointerdown`,t=>e.setPointerCapture(t.pointerId)),e.addEventListener(`pointermove`,t=>{this.locked||this.idle||!e.hasPointerCapture(t.pointerId)||((t.movementX!==0||t.movementY!==0)&&(this.returning=!1),this.yaw=no(0,this.yaw-t.movementX*.005),this.tilt=bh.clamp(this.tilt+t.movementY*.004,.02,1.2))}),e.addEventListener(`dblclick`,()=>this.reset()),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.idle||(this.returning=!1,this.distance=bh.clamp(this.distance*Math.exp(e.deltaY*.001),24,150))},{passive:!1})}shake(e){this.calm.matches||(this.shaking=Math.max(this.shaking,Math.min(1,.8/e)))}restart(e=SS.yaw,t=SS.tilt,n=SS.distance){this.started=!1,this.gunnerShare=0,this.lift=0,this.returning=!1,Object.assign(this,{yaw:e,tilt:t,distance:n})}lookOverCrests(e,t){let{position:n}=this.camera,r=0;for(let e of[.12,.25,.38,.51,.64]){let i=n.x+(this.focus.x-n.x)*e,a=n.z+(this.focus.z-n.z)*e,o=n.y+(this.focus.y-n.y)*e;r=Math.max(r,(t.heightAt(i,a)+2-o)/(1-e))}this.lift+=(r-this.lift)*(1-Math.exp((r>this.lift?-5:-.8)*e)),n.y+=this.lift}reset(){this.returning=!0}steer(e,t){(t.turn||t.tilt||t.zoom)&&(this.returning=!1);let n=1-Math.exp(-9*e),{keySpeed:r}=this;r.turn+=(t.turn-r.turn)*n,r.tilt+=(t.tilt-r.tilt)*n,r.zoom+=(t.zoom-r.zoom)*n,this.yaw=no(0,this.yaw+r.turn*1.7*e),this.tilt=bh.clamp(this.tilt+r.tilt*.8*e,.02,1.2),this.distance=bh.clamp(this.distance*Math.exp(-r.zoom*1.2*e),24,150)}get direction(){return this.yaw}get facing(){let e=Math.sin(this.yaw);return Math.abs(e)<.08?null:e>0?`port`:`starboard`}update(e,t,n,r,i,a=null){let o=1-Math.exp(-5*e);this.returning&&=(this.yaw+=(SS.yaw-this.yaw)*o,this.tilt+=(SS.tilt-this.tilt)*o,this.distance+=(SS.distance-this.distance)*o,Math.abs(this.yaw)>.002||Math.abs(this.distance-SS.distance)>.1),this.size+=(n-this.size)*o,this.heading+=no(this.heading,t.heading)*(1-Math.exp(-1.1*e));let s=r.levelAt(t.x,t.z),c=new W(t.x,s+(t.y-s)*.55+10*this.size,t.z);this.started||(this.started=!0,this.focus.copy(c),this.heading=t.heading,this.size=n),this.focus.x=c.x,this.focus.z=c.z,this.focus.y+=(c.y-this.focus.y)*(1-Math.exp(-3*e));let l=this.heading+this.yaw+Math.PI,u=this.distance*this.size,d=Math.cos(this.tilt)*u;this.camera.position.set(this.focus.x+Math.sin(l)*d,this.focus.y+Math.sin(this.tilt)*u,this.focus.z+Math.cos(l)*d);let{x:f,z:p}=this.camera.position,m=Math.max(r.heightAt(f,p),i.heightAt(f,p))+2.2;this.camera.position.y=Math.max(this.camera.position.y,m),this.lookOverCrests(e,r),a&&(this.gunner=a),this.gunnerShare+=(+!!a-this.gunnerShare)*(1-Math.exp((a?-7:-4)*e));let h=this.gunnerShare<.002?0:bh.smoothstep(this.gunnerShare,0,1),g=this.focus.clone();if(h>0&&this.gunner){this.camera.position.lerp(this.gunner.from,h),g.lerp(this.gunner.to,h);let{position:e}=this.camera;e.y=Math.max(e.y,r.heightAt(e.x,e.z)+2.2)}let _=bh.lerp(xS,this.gunner?.fov??xS,h);if(this.camera.fov!==_&&(this.camera.fov=_,this.camera.updateProjectionMatrix()),this.camera.lookAt(g),this.shaking*=Math.exp(-6*e),this.shakeTime+=e,this.shaking<.01)return;let v=.004*this.shaking;this.camera.rotateX(Math.sin(this.shakeTime*34)*v),this.camera.rotateZ(Math.sin(this.shakeTime*27+1)*v*1.4)}},wS={yaw:0,pitch:-.03,fov:60},TS=70,ES=20,eC=1.2,tC=.25,nC=class{active=!1;sight=null;yaw=wS.yaw;pitch=wS.pitch;fov=wS.fov;keySpeed={turn:0,tilt:0,zoom:0};returning=!1;constructor(e){e.addEventListener(`pointermove`,t=>{this.active&&e.hasPointerCapture(t.pointerId)&&this.turn(-t.movementX*.003,-t.movementY*.003)}),e.addEventListener(`wheel`,e=>this.active&&this.zoom(e.deltaY*.001),{passive:!0}),e.addEventListener(`dblclick`,()=>this.reset())}reset(){this.returning=!0}enter(e){Object.assign(this,wS,{yaw:e,returning:!1})}get facing(){let e=Math.sin(this.yaw);return Math.abs(e)<.08?null:e>0?`port`:`starboard`}steer(e,t){let n=1-Math.exp(-9*e),{keySpeed:r}=this;r.turn+=(t.turn-r.turn)*n,r.tilt+=(t.tilt-r.tilt)*n,r.zoom+=(t.zoom-r.zoom)*n;let i=Math.abs(Math.cos(this.yaw))<Math.sin(.6)?.55:1.7;if((t.turn||t.tilt)&&(this.returning=!1),this.turn(r.turn*i*e,-r.tilt*.3*e),this.zoom(-r.zoom*1.2*e),!this.returning)return;let a=1-Math.exp(-6*e);this.yaw+=(wS.yaw-this.yaw)*a,this.pitch+=(wS.pitch-this.pitch)*a,this.fov+=(wS.fov-this.fov)*a,this.returning=Math.abs(this.yaw)>.002||Math.abs(this.fov-wS.fov)>.1}turn(e,t){if(!e&&!t)return;let n=this.fov/wS.fov;this.yaw=no(0,this.yaw+e*n),this.pitch=P(this.pitch+t*n,-.7,.7)}zoom(e){this.fov=P(this.fov*Math.exp(e),ES,TS)}update(e,t,n){e.position.copy(o(n,rC(t))),e.rotation.set(this.pitch,n.heading+this.yaw+Math.PI,0,`YXZ`),e.fov=this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld(),this.sight=this.aim(e,t,n)}aim(e,t,n){let r=this.yaw>0?`port`:`starboard`,i=t.type.guns[r],a=Math.abs(no(se(r),this.yaw));if(i.length===0||a>eC)return null;let s=e=>i.reduce((t,n)=>t+n[e],0)/i.length,c=s(`y`),l=P(function(e,t){let n=k*Math.sin(e);return k*Math.cos(e)*(n+Math.sqrt(n*n+2*O*t))/O}(this.pitch,c),30,330),u=n.heading+se(r),d=n.heading+this.yaw,f=o(n,{x:s(`x`),y:c,z:s(`z`)}),[p,m]=[f.x-e.position.x,f.z-e.position.z],h=p*Math.sin(d)+m*Math.cos(d),g=h+Math.sqrt(Math.max(0,h*h-p*p-m*m+l*l)),_=P(no(u,Math.atan2(Math.sin(d)*g-p,Math.cos(d)*g-m)),-ne,ne),v=Math.atan2(p+Math.sin(u+_)*l,m+Math.cos(u+_)*l),y=ue(l,-c),b=new W(Math.sin(v)*Math.cos(y),Math.sin(y),Math.cos(v)*Math.cos(y)).add(e.position).project(e);return{aiming:{side:r,turn:_,range:l},x:b.x,y:b.y,strength:bh.clamp((eC-a)/tC,0,1)}}};function rC({type:{hull:e,wheel:t}}){let[n,r,i]=t,a=i/e.spec.halfLength;return{x:n+.25*e.halfWidth(a),y:Math.max(r+.8,e.railHeight(a)+.18*e.halfWidth(a)),z:i-1.5}}var iC=160,aC=5,oC=[`#8a5a34`,`#b98a57`,`#5b3822`,`#c79a62`].map(e=>new Y(e)),sC=class{mesh=new r2(new l4(1,1,1),new S4({roughness:.9}),iC);pieces=[];constructor(){for(let e=0;e<iC;e++)this.mesh.setColorAt(e,oC[e%oC.length]);this.mesh.frustumCulled=!1,this.mesh.count=0}burst(e,t,n){let r=e=>(Math.random()-.5)*2*e;for(let i=0;i<n;i++)this.pieces.push({at:new W(e.x+r(.4),e.y+r(.3),e.z+r(.4)),velocity:new W(t.x+r(5),t.y+r(3.5),t.z+r(5)),turn:new Cg(r(3),r(3),r(3)),spin:new W(r(9),r(9),r(9)),size:new W(.12+Math.random()*.16,.06,.5+Math.random()*1.1),afloat:0});this.pieces=this.pieces.slice(-160)}update(e,t){this.pieces=this.pieces.filter(e=>e.afloat<aC);let n=new J,r=new xh;this.pieces.forEach((i,a)=>{let{at:o,velocity:s,turn:c,spin:l}=i,u=t.heightAt(o.x,o.z);if(i.afloat===0&&o.y>u)s.y-=9.81*e,o.addScaledVector(s,e),c.set(c.x+l.x*e,c.y+l.y*e,c.z+l.z*e);else{i.afloat+=e;let t=Math.exp(-3*e);s.multiplyScalar(t),o.x+=s.x*e,o.z+=s.z*e,o.y=u+.05-.4*Math.max(0,i.afloat-aC+1),c.set(c.x*t,c.y,c.z*t)}this.mesh.setMatrixAt(a,n.compose(o,r.setFromEuler(c),i.size))}),this.mesh.count=this.pieces.length,this.mesh.instanceMatrix.needsUpdate=!0}};function cC(e,t,n){t.set(e.halfLength,e.halfWidth,e.draft,e.rail),n.set(e.sternRise,e.bowRise,e.wing,0)}var lC=48,uC=256,dC=48,fC=class{uniforms={uRipples:{value:null}};target;scene=new T_;camera=new w6(-1,1,1,-1,0,1);material;speeds;offsets;constructor(){let e=nn(11),t=[];for(;t.length<dC;){let n=3.5*(36/3.5)**e(),r=Ea+(e()-.5)*2.7,i=Math.round(Math.sin(r)*n),a=Math.round(Math.cos(r)*n);if(i===0&&a===0)continue;let o=.03*Math.cos((r-Ea)*.8);t.push(new W(i,a,o))}this.speeds=t.map(e=>Math.sqrt(19.62*Math.PI*Math.hypot(e.x,e.y)/lC)),this.offsets=t.map(()=>e()*6.28),this.target=new dg(uC,uC,{type:hf,format:Cf,wrapS:Td,wrapT:Td,magFilter:af,minFilter:sf,generateMipmaps:!0,anisotropy:4,depthBuffer:!1}),this.material=new b4({uniforms:{uSet:{value:t},uPhase:{value:t.map(()=>0)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform vec3 uSet[${dC}]; // waves per tile in x and z, steepness
        uniform float uPhase[${dC}];
        varying vec2 vUv;
        void main() {
          vec2 slope = vec2(0.0);
          for (int i = 0; i < ${dC}; i++) {
            vec3 w = uSet[i];
            slope += normalize(w.xy) * w.z * cos(6.2831853 * dot(w.xy, vUv) - uPhase[i]);
          }
          gl_FragColor = vec4(slope, 0.0, 1.0);
        }`,depthTest:!1,depthWrite:!1});let n=new ay(new d4(2,2),this.material);n.frustumCulled=!1,this.scene.add(n),this.uniforms.uRipples.value=this.target.texture}update(e,t){let n=this.material.uniforms.uPhase.value;this.speeds.forEach((e,r)=>n[r]=(e*t+this.offsets[r])%(2*Math.PI)),e.setRenderTarget(this.target),e.render(this.scene,this.camera),e.setRenderTarget(null)}},pC=`
uniform sampler2D uRipples;

// Slope of the small waves. A second, turned and finer copy hides the repetition.
vec2 rippleSlope(vec2 p) {
  const mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  vec2 wide = texture2D(uRipples, p / ${lC.toFixed(1)}).rg;
  vec2 fine = texture2D(uRipples, turn * p / ${(lC*.37).toFixed(2)}).rg * turn;
  return wide + fine * 0.55;
}
`,mC=class{uniforms={uWaves:{value:ao.map(e=>new q(e.dirX,e.dirZ,e.k,e.amplitude))},uPhases:{value:ao.map(()=>0)},uGroups:{value:ao.map(()=>0)},uSeaStrength:{value:1}};update(e,t){let n=this.uniforms.uPhases.value,r=this.uniforms.uGroups.value;ao.forEach((t,i)=>{n[i]=oo(t,e),r[i]=so(t,e)}),this.uniforms.uSeaStrength.value=t}},hC=`
#define WAVE_COUNT ${ao.length}
uniform vec4 uWaves[WAVE_COUNT]; // direction, wave number, amplitude
uniform float uPhases[WAVE_COUNT];
uniform float uGroups[WAVE_COUNT];
uniform float uSeaStrength;

float shallowDamping(float ground) {
  return smoothstep(0.0, 1.0, (-ground - 0.5) / 15.0);
}

// Share of the sideways motion that is left in very high seas.
float chopLimit(float strength) {
  return min(1.0, ${fo.toFixed(2)} / max(strength, 0.01));
}

// How wave i winds and swells at p: phase, change of direction, height. Same in sim/sea.ts.
vec3 irregular(int i, vec4 w, vec2 p) {
  float along = w.z * dot(w.xy, p);
  float across = w.z * dot(vec2(-w.y, w.x), p);
  float bend = across / ${ro.length.toFixed(1)} + float(i) * 1.7;
  float group = sin(along / ${io.length.toFixed(1)} - uGroups[i]) * cos(across / ${io.width.toFixed(1)} + float(i) * 2.1);
  return vec3(${ro.depth.toFixed(2)} * sin(bend), ${(ro.depth/ro.length).toFixed(4)} * cos(bend), 1.0 + ${io.depth.toFixed(2)} * group);
}

// Offset of the water that rests at p. Waves too short for the given sample
// spacing fade out.
vec3 gerstnerOffset(vec2 p, float strength, float spacing) {
  vec3 offset = vec3(0.0);
  float chop = chopLimit(strength);
  for (int i = 0; i < WAVE_COUNT; i++) {
    vec4 w = uWaves[i];
    vec3 odd = irregular(i, w, p);
    float theta = w.z * dot(w.xy, p) - uPhases[i] + odd.x;
    float a = w.w * odd.z * strength * (1.0 - smoothstep(0.2, 0.45, spacing * w.z / 6.2832));
    offset += vec3(-w.x * sin(theta) * chop, cos(theta), -w.y * sin(theta) * chop) * a;
  }
  return offset;
}

// Surface normal; the fourth component is how far the surface is squeezed
// together (1 = not at all, 0 = about to break).
vec4 gerstnerNormal(vec2 p, float strength, float spacing) {
  vec3 alongX = vec3(1.0, 0.0, 0.0);
  vec3 alongZ = vec3(0.0, 0.0, 1.0);
  float chop = chopLimit(strength);
  for (int i = 0; i < WAVE_COUNT; i++) {
    vec4 w = uWaves[i];
    vec3 odd = irregular(i, w, p);
    float theta = w.z * dot(w.xy, p) - uPhases[i] + odd.x;
    vec2 rise = w.xy + vec2(-w.y, w.x) * odd.y; // the way the crest really runs here
    float slope = w.z * w.w * odd.z * strength * (1.0 - smoothstep(0.25, 0.6, spacing * w.z / 6.2832));
    float s = slope * sin(theta);
    float c = slope * cos(theta) * chop;
    alongX -= rise.x * vec3(w.x * c, s, w.y * c);
    alongZ -= rise.y * vec3(w.x * c, s, w.y * c);
  }
  float squeeze = alongX.x * alongZ.z - alongX.z * alongZ.x;
  return vec4(normalize(cross(alongZ, alongX)), squeeze);
}
`,gC=5.6,_C=19,vC=(e,t,n,r,i)=>({hour:e,light:new Y(t),zenith:new Y(n),horizon:new Y(r),glow:new Y(i)}),yC=[`#8ba6d8`,`#0b1a3a`,`#2b4468`,`#5a72a8`],bC=[`#fff6e4`,`#1477c4`,`#b4e4ea`,`#ffe2ae`],xC=[vC(0,...yC),vC(4.4,...yC),vC(5.6,`#2c3048`,`#20376a`,`#8f7284`,`#b8685a`),vC(6.5,`#ffb27a`,`#3a62a0`,`#f0b48e`,`#ff9a55`),vC(8.5,`#fff0d4`,`#1f74bc`,`#bfe2e6`,`#ffe0a8`),vC(10.5,...bC),vC(15,...bC),vC(16.8,`#ffe0ac`,`#2468ad`,`#d6d8c6`,`#ffc07a`),vC(18,`#ffb066`,`#27487f`,`#eda878`,`#ff8a3c`),vC(_C,`#30304a`,`#1c2f5e`,`#96667a`,`#b05a48`),vC(20.2,...yC),vC(24,...yC)],SC=`
uniform vec3 uSunDirection;
uniform vec3 uSunColor;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform float uCloudCover;
uniform float uRain; // 0 dry to 1 heavy storm
uniform float uFlash; // lightning

vec3 skyColor(vec3 d) {
  float height = max(d.y, 0.0);
  vec3 color = mix(uHorizon, uZenith, pow(1.0 - pow(1.0 - height, 3.0), 0.8));
  float towardsSun = max(dot(d, uSunDirection), 0.0);
  color += uGlow * (0.22 * pow(towardsSun, 6.0) * (1.0 - 0.7 * height) + 0.35 * pow(towardsSun, 60.0));
  color += vec3(0.42, 0.50, 0.66) * uFlash * (1.0 - 0.6 * height);
  return color;
}
`,CC=`
${SC}
uniform sampler2D uDetail;
uniform float uTime;
uniform float uNight; // 0 by day to 1
varying vec3 vDirection;

float clouds(vec2 p) {
  vec2 drift = vec2(uTime * 0.0006, uTime * 0.0004);
  float shape = texture2D(uDetail, p * 0.055 + drift).a;
  float puffs = texture2D(uDetail, p * 0.17 + drift * 2.0).a;
  float wisps = texture2D(uDetail, p * 0.61 + drift * 3.0).a;
  return shape * 0.6 + puffs * 0.28 + wisps * 0.12;
}

// A star in some of the cells of a grid around the sky, each with its own brightness.
float stars(vec3 d) {
  vec3 q = d * 90.0;
  vec3 cell = floor(q);
  vec3 seed = fract(sin(vec3(dot(cell, vec3(127.1, 311.7, 74.7)), dot(cell, vec3(269.5, 183.3, 246.1)), dot(cell, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
  float away = length(fract(q) - 0.25 - 0.5 * seed);
  return smoothstep(0.13, 0.03, away) * step(0.86, seed.x) * (0.25 + 0.75 * seed.y);
}

// Banks of piled-up clouds standing on the horizon. Returns colour and cover.
vec4 cloudBanks(vec3 d) {
  float around = atan(d.x, d.z) / 6.2832;
  float drift = uTime * 0.00012;
  // textureLod avoids a seam where the angle wraps around.
  float bank = textureLod(uDetail, vec2(around * 2.0 + drift, 0.37), 0.0).a;
  float height = 0.03 + 0.34 * smoothstep(0.46, 0.74, bank);
  float big = textureLod(uDetail, vec2(around * 7.0 + drift * 3.0, d.y * 2.2 + 0.1), 0.0).a;
  float small = textureLod(uDetail, vec2(around * 19.0 + drift * 6.0, d.y * 6.0), 0.0).a;
  float puffs = (big - 0.5) * 0.30 + (small - 0.5) * 0.07;
  float cover = smoothstep(0.0, 0.014, height + puffs * smoothstep(0.03, 0.2, height) - d.y);
  float lit = clamp(0.30 + 0.75 * d.y / max(height, 0.05) + (big - 0.5) * 1.5 + (small - 0.5) * 0.7, 0.0, 1.0);
  lit *= 0.75 + 0.25 * dot(normalize(d.xz + 1e-4), normalize(uSunDirection.xz));
  vec3 shade = mix(uHorizon, uZenith, 0.22) * 0.92;
  vec3 color = mix(shade, uSunColor * 1.02 + 0.02, smoothstep(0.1, 0.75, lit));
  return vec4(mix(uHorizon, color, smoothstep(0.0, 0.13, d.y)), cover * smoothstep(0.0, 0.03, d.y));
}

void main() {
  vec3 d = normalize(vDirection);
  vec3 color = skyColor(d);
  float disc = smoothstep(0.9994, 0.9997, dot(d, uSunDirection));
  color += uSunColor * disc * 6.0 * (1.0 - uCloudCover * 0.8);
  // The moon is larger and paler.
  color += uNight * vec3(0.75, 0.80, 0.88) * smoothstep(0.99955, 0.99965, dot(d, uSunDirection)) * (1.0 - 0.7 * uCloudCover);
  color += uNight * vec3(0.8, 0.87, 1.0) * stars(d) * smoothstep(0.02, 0.25, d.y) * (1.0 - uCloudCover);
  if (d.y > 0.01) {
    vec2 p = d.xz / (d.y + 0.12);
    float edge = 0.62 - 0.3 * uCloudCover;
    float here = clouds(p);
    float amount = smoothstep(edge, edge + 0.16, here);
    // Thinner towards the sun means that side is lit.
    float towardsSun = clouds(p + normalize(uSunDirection.xz) * 0.35);
    float light = clamp(0.62 + (here - towardsSun) * 3.5, 0.0, 1.0);
    vec3 shade = mix(uHorizon, uZenith, 0.45) * (0.75 - 0.35 * uCloudCover);
    vec3 cloud = mix(shade, uSunColor * 1.05, light * (1.0 - 0.55 * uCloudCover));
    // Storm clouds hang lower: heavier shapes with dark bellies, lit from inside by lightning.
    float belly = smoothstep(0.30, 0.72, here + 0.25 * (texture2D(uDetail, p * 0.09 - uTime * 0.0012).a - 0.5));
    vec3 heavy = mix(shade * 1.25, shade * 0.34, belly) + vec3(0.55, 0.62, 0.80) * uFlash * (0.35 + 0.9 * (1.0 - belly));
    cloud = mix(cloud, heavy, uRain);
    amount = mix(amount, 1.0, uRain * 0.92);
    color = mix(color, cloud, amount * mix(0.92, 1.0, uRain) * smoothstep(0.01, mix(0.16, 0.07, uRain), d.y));
    vec4 banks = cloudBanks(d);
    color = mix(color, banks.rgb, banks.a * (1.0 - smoothstep(0.3, 0.9, uCloudCover)));
  }
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,wC=class{mesh;sunDirection=new W;sunColor=new Y;horizon=new Y;uniforms={uSunDirection:{value:this.sunDirection},uSunColor:{value:this.sunColor},uZenith:{value:new Y},uHorizon:{value:this.horizon},uGlow:{value:new Y},uCloudCover:{value:0},uRain:{value:0},uFlash:{value:0}};material;constructor(e){this.material=new b4({uniforms:{...this.uniforms,uDetail:e,uTime:{value:0},uNight:{value:0}},vertexShader:`
        varying vec3 vDirection;
        void main() {
          vDirection = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:CC,side:1,depthWrite:!1}),this.mesh=new ay(new f4(4e3,32,24),this.material),this.mesh.renderOrder=-1,this.mesh.frustumCulled=!1}night=0;setLook(e,t,n,r){let i=Math.max(1,xC.findIndex(t=>t.hour>e)),[a,o]=[xC[i-1],xC[i]],s=(e-a.hour)/(o.hour-a.hour);this.night=Math.max(1-St(4.4,6.2,e),St(18.4,20.2,e)),function(e,t){let n=t>gC&&t<_C?(t-gC)/13.4:(t-_C+24)%24/10.6,r=.04+.7*Math.sin(n*Math.PI);e.setFromSphericalCoords(1,Math.PI/2-r,4.1-4*n)}(this.sunDirection,e);let c=new Y(`#4b5a66`).multiplyScalar(1-.72*this.night);this.sunColor.lerpColors(a.light,o.light,s).multiplyScalar((1-.55*t)*(1-.35*n)),this.horizon.lerpColors(a.horizon,o.horizon,s).lerp(c.clone().multiplyScalar(1.25-.45*n),t*.8+n*.1),this.uniforms.uZenith.value.lerpColors(a.zenith,o.zenith,s).lerp(c.multiplyScalar(.6-.3*n),t*.85+n*.1),this.uniforms.uGlow.value.lerpColors(a.glow,o.glow,s).multiplyScalar(1-.75*t),this.uniforms.uCloudCover.value=t,this.uniforms.uRain.value=n,this.uniforms.uFlash.value=r,this.material.uniforms.uNight.value=this.night}update(e,t){this.material.uniforms.uTime.value=e,this.mesh.position.copy(t)}},TC=560,EC=1/60,ew=`
${hC}
uniform sampler2D uTerrain;
uniform sampler2D uDetail;
uniform vec2 uCentre;
uniform sampler2D uPrevious;
uniform vec2 uShift; // how far the covered area moved, in texture units
uniform vec4 uSegments[22]; // from, to; relative to the centre [m]
uniform vec4 uShapes[22]; // radius, push, foam
uniform int uCount;
varying vec2 vUv;

vec4 read(vec2 uv) {
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  return texture2D(uPrevious, uv) * inside.x * inside.y;
}

void main() {
  vec2 uv = vUv + uShift;
  float texel = 1.0 / ${TC.toFixed(1)};
  vec4 here = read(uv); // height, previous height, foam
  vec4 around = read(uv + vec2(texel, 0.0)) + read(uv - vec2(texel, 0.0))
    + read(uv + vec2(0.0, texel)) + read(uv - vec2(0.0, texel));

  // Ripples spread at 5.4 m/s, slower than a ship under sail: that makes the V.
  float spread = 0.0324;
  float height = (2.0 * here.r - here.g) + spread * (around.r - 4.0 * here.r);
  height *= 0.988;
  float foam = mix(here.b, around.b * 0.25, 0.05) * 0.9945 - 0.0005;

  vec2 p = (vUv - 0.5) * ${280 .toFixed(1)};
  for (int i = 0; i < uCount; i++) {
    vec2 a = uSegments[i].xy;
    vec2 ab = uSegments[i].zw - a;
    float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
    float near = 1.0 - smoothstep(0.35, 1.0, distance(p, a + t * ab) / uShapes[i].x);
    height += near * uShapes[i].y;
    foam += near * uShapes[i].z;
  }
  // Breaking crests leave foam behind, which then spreads and fades.
  vec2 world = p + uCentre;
  float strength = uSeaStrength * shallowDamping(texture2D(uTerrain, world / ${dn.toFixed(1)} + 0.5).r);
  vec2 rest = world - gerstnerOffset(world, strength, 0.0).xz;
  float patches = texture2D(uDetail, rest * 0.0043).a;
  float squeeze = gerstnerNormal(rest, strength, 0.0).w + (patches - 0.5) * 0.8;
  foam += 0.028 * smoothstep(0.62, 0.36, squeeze) * smoothstep(0.35, 1.1, strength);
  vec2 rim = min(vUv, 1.0 - vUv);
  height *= smoothstep(0.0, 0.04, min(rim.x, rim.y));
  gl_FragColor = vec4(clamp(height, -2.0, 2.0), here.r, clamp(foam, 0.0, 1.0), 1.0);
}
`,tw=class{uniforms={uWake:{value:null},uWakeCentre:{value:new U}};targets;scene=new T_;camera=new w6(-1,1,1,-1,0,1);material;centre=this.uniforms.uWakeCentre.value;pending=0;constructor(e,t,n){this.targets=[0,1].map(()=>new dg(TC,TC,{type:hf,format:Cf,minFilter:af,magFilter:af,depthBuffer:!1})),this.material=new b4({uniforms:{...e.uniforms,uTerrain:t,uDetail:n,uCentre:{value:this.centre},uPrevious:{value:null},uShift:{value:new U},uSegments:{value:Array.from({length:22},()=>new q)},uShapes:{value:Array.from({length:22},()=>new q)},uCount:{value:0}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:ew,depthTest:!1,depthWrite:!1});let r=new ay(new d4(2,2),this.material);r.frustumCulled=!1,this.scene.add(r),this.uniforms.uWake.value=this.targets[0].texture}update(e,t,n,r,i){let a=!1;this.pending=Math.min(this.pending+t,3*EC);let{uniforms:o}=this.material;for(;this.pending>=EC;){this.pending-=EC,a=!0;let t=280/TC,s=Math.round(n/t)*t,c=Math.round(r/t)*t;o.uShift.value.set((s-this.centre.x)/280,(c-this.centre.y)/280),this.centre.set(s,c);let l=Math.min(i.length,22);o.uCount.value=l;for(let e=0;e<l;e++){let t=i[e];o.uSegments.value[e].set(t.fromX-s,t.fromZ-c,t.toX-s,t.toZ-c),o.uShapes.value[e].set(t.radius,t.push,t.foam,0)}o.uPrevious.value=this.targets[0].texture,e.setRenderTarget(this.targets[1]),e.render(this.scene,this.camera),e.setRenderTarget(null),this.targets.reverse()}return this.uniforms.uWake.value=this.targets[0].texture,a}},nw=`
uniform sampler2D uWake; // height, previous height, foam
uniform vec2 uWakeCentre;
const float WAKE_SIZE = ${280 .toFixed(1)};
const float WAKE_TEXEL = ${(1/TC).toFixed(8)};

vec2 wakeUv(vec2 p) {
  return (p - uWakeCentre) / WAKE_SIZE + 0.5;
}

float wakeMask(vec2 uv) {
  vec2 rim = min(uv, 1.0 - uv);
  return smoothstep(0.0, 0.05, min(rim.x, rim.y));
}
`,{depth:rw,width:iw,calm:aw,reach:ow}=on,sw=`
uniform float uWhirlpool; // 1 on a map that has one, otherwise 0

float funnel(vec2 p) {
  if (uWhirlpool < 0.5) return 0.0;
  float d = length(p);
  return ${(-rw).toFixed(1)} * (1.0 - smoothstep(${aw.toFixed(1)}, ${ow.toFixed(1)}, d)) / (1.0 + d * d / ${(iw*iw).toFixed(1)});
}

vec2 funnelSlope(vec2 p) {
  if (uWhirlpool < 0.5) return vec2(0.0);
  return vec2(funnel(p + vec2(1.0, 0.0)) - funnel(p - vec2(1.0, 0.0)), funnel(p + vec2(0.0, 1.0)) - funnel(p - vec2(0.0, 1.0))) * 0.5;
}
`,cw=`
// Foam 0..1 in x, how much light gets down there in y.
vec2 swirl(vec2 p) {
  float d = max(length(p), 1.0);
  vec2 around = vec2(p.y, -p.x) / (d * d); // how the angle changes with the place
  vec2 outward = p / (d * d); // the same for the logarithm of the distance
  float angle = atan(p.x, p.y);
  vec2 px = dFdx(p);
  vec2 py = dFdy(p);
  float streaks = 0.0;
  for (int i = 0; i < 2; i++) {
    // Whole tiles around the circle, so there is no seam.
    float tiles = i == 0 ? 2.0 : 5.0;
    float wind = i == 0 ? 2.2 : 3.0;
    float share = tiles / 6.2832;
    vec2 uv = vec2((angle + wind * log(d) - uTime * (i == 0 ? 0.10 : 0.16)) * share, log(d) * 0.55 + uTime * 0.012);
    vec2 acrossGrad = (around + wind * outward) * share;
    vec2 gx = vec2(dot(acrossGrad, px), dot(outward, px) * 0.55);
    vec2 gy = vec2(dot(acrossGrad, py), dot(outward, py) * 0.55);
    streaks += textureGrad(uDetail, uv, gx, gy).a * (i == 0 ? 0.55 : 0.45);
  }
  float inside = smoothstep(${ow.toFixed(1)}, 160.0, d);
  float foam = smoothstep(0.56 - 0.08 * inside, 0.74, streaks) * inside;
  foam = max(foam, smoothstep(0.35, 0.6, streaks) * smoothstep(95.0, 55.0, d)); // white water around the throat
  return vec2(foam * smoothstep(16.0, 42.0, d), smoothstep(8.0, 75.0, d));
}
`,lw=9,uw=1.5,dw=1.034,fw=238,pw=224,mw=`
${sw}
${hC}
${nw}
uniform sampler2D uTerrain;
uniform vec3 uViewer;
varying vec2 vRest; // where the water would be without waves
varying vec3 vWorld;
varying float vStrength;

void main() {
  vec2 rest = position.xz + uViewer.xz;
  float ground = textureLod(uTerrain, rest / ${dn.toFixed(1)} + 0.5, 0.0).r;
  vStrength = uSeaStrength * shallowDamping(ground);
  float spacing = length(position.xz) * ${.03400000000000003.toFixed(4)};
  vec3 world = vec3(rest.x, 0.0, rest.y) + gerstnerOffset(rest, vStrength, spacing);
  vec2 uv = wakeUv(world.xz);
  world.y += textureLod(uWake, uv, 0.0).r * wakeMask(uv);
  vRest = rest;
  world.y += funnel(world.xz);
  vWorld = world;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,hw=`
${hC}
${SC}
${nw}

// True inside the hull, for a point in ship space.
// size: half length, half width, draft, rail; rise: stern, bow, height of the wing transom.
bool insideHull(vec3 q, vec4 size, vec4 rise) {
  float t = q.z / size.x;
  if (abs(t) > 0.99) return false;
  float bow = max(0.0, (t - 0.15) / 0.85);
  float stern = max(0.0, (-t - 0.35) / 0.65);
  float halfWidth = size.y * (1.0 - pow(bow, 2.8)) * (1.0 - 0.2 * stern * stern);
  float lift = max(0.0, (t - 0.55) / 0.45);
  float keel = size.z * (1.3 * lift * lift - 1.0);
  float rail = size.w + rise.x * smoothstep(0.0, 0.75, -t) + rise.y * smoothstep(0.4, 1.0, t);
  float s = (q.y - keel) / (rail - keel);
  if (s <= 0.02 || s > 1.4) return false;
  float round = min(1.0, 1.12 * pow(sin(min(1.0, s * 1.75) * 1.5708), 0.75));
  float run = smoothstep(0.4, 1.0, -t);
  float below = clamp((q.y - keel) / max(rise.z - keel, 0.1), 0.0, 1.0);
  return abs(q.x) < halfWidth * round * mix(1.0, pow(below, 1.6), run) * 0.9;
}

${pC}
${sw}
uniform sampler2D uTerrain;
uniform sampler2D uDetail;
uniform float uTime;
${cw}
uniform float uHaze;
uniform mat4 uShips[${lw}]; // world to ship
uniform vec4 uHullSize[${lw}];
uniform vec4 uHullRise[${lw}];
uniform int uShipCount;
varying vec2 vRest;
varying vec3 vWorld;
varying float vStrength;

// Rings where drops hit the water, one per cell and moment.
vec2 rainRings(vec2 p) {
  vec2 slope = vec2(0.0);
  for (int layer = 0; layer < 2; layer++) {
    vec2 q = p * (layer == 0 ? 0.9 : 1.55) + float(layer) * 17.3;
    vec2 cell = floor(q);
    float seed = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    float beat = uTime * 1.7 + seed * 9.0;
    float age = fract(beat);
    float moment = floor(beat);
    vec2 centre = 0.3 + 0.4 * fract(vec2(seed * 57.3 + moment * 0.37, seed * 91.7 + moment * 0.61));
    vec2 away = fract(q) - centre;
    float distance = length(away);
    float ring = sin((distance - age * 0.32) * 46.0) * smoothstep(0.09, 0.0, abs(distance - age * 0.32));
    slope += away / max(distance, 0.02) * ring * (1.0 - age) * 0.55;
  }
  return slope;
}

void main() {
  // No water inside the ships.
  for (int i = 0; i < uShipCount; i++) {
    vec3 q = (uShips[i] * vec4(vWorld, 1.0)).xyz;
    if (insideHull(q, uHullSize[i], uHullRise[i])) discard;
  }

  vec3 toViewer = cameraPosition - vWorld;
  float range = length(toViewer);
  vec3 view = toViewer / range;
  float spacing = max(length(dFdx(vRest)), length(dFdy(vRest)));

  vec4 swell = gerstnerNormal(vRest, vStrength, spacing);
  vec2 slope = funnelSlope(vWorld.xz);
  swell.xyz = normalize(swell.xyz / swell.y - vec3(slope.x, 0.0, slope.y));
  vec2 whirl = uWhirlpool > 0.5 ? swirl(vWorld.xz) : vec2(0.0, 1.0);
  vec2 uv = wakeUv(vWorld.xz);
  float mask = wakeMask(uv);
  vec4 wake = texture2D(uWake, uv) * mask;
  vec2 wakeSlope = vec2(
    texture2D(uWake, uv + vec2(WAKE_TEXEL, 0.0)).r - texture2D(uWake, uv - vec2(WAKE_TEXEL, 0.0)).r,
    texture2D(uWake, uv + vec2(0.0, WAKE_TEXEL)).r - texture2D(uWake, uv - vec2(0.0, WAKE_TEXEL)).r
  ) * mask / (2.0 * WAKE_SIZE * WAKE_TEXEL);

  vec2 wind = normalize(uWaves[0].xy);
  vec2 ripple = rippleSlope(vRest) * (0.55 + 0.6 * min(uSeaStrength, 1.8));
  ripple += rainRings(vWorld.xz) * uRain * smoothstep(75.0, 20.0, range);
  vec3 normal = normalize(swell.xyz - vec3(ripple.x + wakeSlope.x, 0.0, ripple.y + wakeSlope.y));
  // At grazing angles a normal facing away would reflect the sea bed.
  float facing = max(dot(normal, view), 0.02);

  vec2 land = texture2D(uTerrain, vWorld.xz / ${dn.toFixed(1)} + 0.5).rg; // height, distance to the shore
  float ground = land.r;
  float depth = max(vWorld.y - ground, 0.0);

  // Body colour: deep blue, turquoise where the water is shallow or a crest
  // stands thin against the light.
  float day = clamp(uSunDirection.y * 2.2, 0.35, 1.0);
  vec3 light = mix(uHorizon, uSunColor, 0.5);
  vec3 deep = vec3(0.002, 0.075, 0.135) * light * (0.5 + day);
  vec3 bright = vec3(0.01, 0.50, 0.50) * light * day;
  float shallow = exp(-depth * 0.1);
  // Around the islands the water looks shallower than it is, with paler and darker banks.
  float banks = texture2D(uDetail, vWorld.xz * 0.0021).a * 0.65 + texture2D(uDetail, vWorld.xz * 0.0063).a * 0.35;
  float lagoon = smoothstep(${260 .toFixed(1)}, 25.0, land.g + (banks - 0.5) * 190.0);
  shallow = max(shallow, lagoon * (0.62 + 0.38 * banks));
  vec3 body = mix(deep, bright * 1.25, shallow * 0.95);
  // Pale sand shining through, close to the shore.
  body += vec3(0.13, 0.27, 0.20) * light * day * lagoon * lagoon * (0.45 + 0.75 * banks);
  // Crests: high, and squeezed together by the sideways motion of the waves.
  float crest = 0.55 * smoothstep(-0.5, 3.6, (vWorld.y - funnel(vWorld.xz)) / max(uSeaStrength, 0.4)) + 0.6 * smoothstep(0.95, 0.5, swell.w);
  vec3 flatSun = normalize(vec3(uSunDirection.x, 0.12, uSunDirection.z));
  float against = pow(max(dot(-view, flatSun), 0.0), 3.0);
  float tilt = clamp(0.45 + 1.3 * dot(swell.xz, -view.xz), 0.0, 1.0);
  // Light scattered in the water shapes the slopes.
  body += bright * 0.16 * clamp(0.5 + 1.6 * dot(swell.xyz - vec3(0.0, 1.0, 0.0), uSunDirection) + 0.35 * crest, 0.0, 1.5);
  body += bright * uSunColor * crest * (0.5 + 3.4 * against * tilt);

  vec3 reflected = reflect(-view, normal);
  reflected.y = abs(reflected.y);
  float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);
  fresnel *= mix(1.0, 0.7, smoothstep(100.0, 1500.0, range)); // distant waves hide each other
  vec3 color = mix(body, skyColor(reflected), fresnel);

  // The sun is a disc, not a point: aim at its nearest part.
  vec3 mirrored = reflect(-view, normal);
  vec3 towardsRay = mirrored * dot(mirrored, uSunDirection) - uSunDirection;
  vec3 sunPoint = normalize(uSunDirection + towardsRay * min(1.0, 0.045 / max(length(towardsRay), 1e-4)));
  vec3 halfway = normalize(view + sunPoint);
  float gloss = mix(420.0, 90.0, smoothstep(20.0, 600.0, range));
  color += uSunColor * pow(max(dot(normal, halfway), 0.0), gloss) * (2.0 - 1.7 * uCloudCover) * mix(0.55, 1.0, smoothstep(15.0, 120.0, range)) * smoothstep(0.0, 0.1, uSunDirection.y);

  // Foam: breaking crests, wakes and surf.
  vec4 laceA = texture2D(uDetail, vRest * 0.105 + wind * uTime * 0.008);
  vec4 laceB = texture2D(uDetail, vRest * 0.037 - wind * uTime * 0.004);
  float lace = laceA.b * 0.65 + laceB.b * 0.35;
  // Crests break where the surface is squeezed; patchy, and stretched downwind.
  float patches = texture2D(uDetail, vRest * 0.0043 + wind * uTime * 0.003).a;
  float breaking = smoothstep(0.80, 0.42, swell.w + (patches - 0.5) * 0.9) * smoothstep(0.3, 1.0, vStrength);
  float surfWave = 0.5 + 0.5 * sin(ground * 1.5 + uTime * 1.1 + laceB.a * 5.0);
  float surf = smoothstep(2.6, 0.2, depth) * (0.35 + 0.65 * surfWave);
  // Air churned under the crests: a soft sandy veil around the hard foam.
  float churn = texture2D(uDetail, vRest * 0.016 + wind * uTime * 0.004).a * 0.6 + laceA.a * 0.4;
  float veil = smoothstep(0.90, 0.5, swell.w + (patches - 0.5) * 0.6) * crest * smoothstep(0.42, 0.62, churn + 0.10 * crest);
  veil = max(veil * smoothstep(0.2, 0.8, vStrength), wake.b * 0.45);
  color = mix(color, (uSunColor * vec3(0.66, 0.68, 0.58) + uHorizon * 0.2) * (0.45 + 0.55 * day), veil * 0.42);
  // Near the player crest foam lingers in the wake map, further out it is only where waves break.
  float amount = clamp(breaking * (0.8 - 0.45 * mask) + wake.b + surf, 0.0, 1.0);
  float foam = smoothstep(0.95 - 1.1 * amount, 1.3 - 0.95 * amount, lace * 0.6 + laceA.a * 0.6) * smoothstep(0.0, 0.15, amount);
  vec3 foamColor = (uSunColor * (0.35 + 0.65 * max(dot(normal, uSunDirection), 0.0)) + uHorizon * 0.35) * 0.85;
  foam = max(foam, whirl.x * (0.55 + 0.45 * smoothstep(0.2, 0.6, lace)));
  color = mix(color, foamColor, foam * 0.84);
  color *= mix(0.05, 1.0, whirl.y); // hardly any light gets down the throat

  // Haze towards the horizon.
  vec3 far = skyColor(normalize(vec3(-view.x, 0.015, -view.z)));
  color = mix(color, far, 1.0 - exp(-range * uHaze * range * uHaze));

  float alpha = max(1.0 - exp(-depth * 0.42), foam);
  gl_FragColor = vec4(color, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,gw=class{mesh;material;constructor(e,t,n,r,i,a){this.material=new b4({uniforms:{...e.uniforms,...t.uniforms,...n.uniforms,...r.uniforms,uTerrain:i,uWhirlpool:{value:0},uDetail:a,uViewer:{value:new W},uTime:{value:0},uHaze:{value:7e-4},uShips:{value:Array.from({length:lw},()=>new J)},uHullSize:{value:Array.from({length:lw},()=>new q)},uHullRise:{value:Array.from({length:lw},()=>new q)},uShipCount:{value:0}},vertexShader:mw,fragmentShader:hw,transparent:!0}),this.mesh=new ay(function(){let e=new Float32Array(159939);for(let t=0;t<fw;t++){let n=uw*dw**t;for(let r=0;r<pw;r++){let i=(r+t%2*.5)/pw*Math.PI*2,a=(t*pw+r+1)*3;e[a]=Math.sin(i)*n,e[a+2]=Math.cos(i)*n}}let t=[];for(let e=0;e<pw;e++)t.push(0,1+e,1+(e+1)%pw);for(let e=0;e<237;e++)for(let n=0;n<pw;n++){let r=(n+1)%pw,i=1+e*pw+n,a=1+e*pw+r,o=i+pw,s=a+pw;e%2==0?t.push(i,o,a,a,o,s):t.push(i,o,s,i,s,a)}let n=new S0;return n.setAttribute(`position`,new a0(e,3)),n.setIndex(t),n}(),this.material),this.mesh.frustumCulled=!1}setWhirlpool(e){this.material.uniforms.uWhirlpool.value=+!!e}update(e,t,n,r){let{uniforms:i}=this.material;i.uTime.value=e,i.uHaze.value=n,i.uViewer.value.copy(t);let a=Math.min(r.length,lw);i.uShipCount.value=a;for(let e=0;e<a;e++)i.uShips.value[e].copy(r[e].matrix).invert(),cC(r[e].hull,i.uHullSize.value[e],i.uHullRise.value[e])}},_w=3e3,vw={color:`#d8d2c6`,size:1.6,growth:2.6,life:3.2,gravity:-.5,drag:1.8,opacity:.6},yw={color:`#ffc46b`,size:2.6,growth:6,life:.12,gravity:0,drag:0,opacity:1},bw={color:`#eef6f7`,size:.7,growth:1.3,life:1.1,gravity:9.81,drag:.6,opacity:.4},xw={color:`#8a5f38`,size:.24,growth:0,life:1.6,gravity:9.81,drag:.3,opacity:1},Sw={color:`#b39a78`,size:1,growth:3.4,life:.9,gravity:.6,drag:3,opacity:.55},Cw={color:`#e9dfc6`,size:.5,growth:0,life:1.8,gravity:3,drag:1.4,opacity:.9},ww={color:`#ffd76a`,size:.55,growth:-.2,life:1.1,gravity:0,drag:.5,opacity:.9},Tw={color:`#3b3733`,size:1.4,growth:2.2,life:4,gravity:-1.6,drag:.8,opacity:.45},Ew=class{points;particles=Array.from({length:_w},()=>null);positions=new Float32Array(_w*3);looks=new Float32Array(_w*4);sizes=new Float32Array(_w);material;next=0;color=new Y;constructor(e){let t=new S0;t.setAttribute(`position`,new a0(this.positions,3)),t.setAttribute(`look`,new a0(this.looks,4)),t.setAttribute(`size`,new a0(this.sizes,1)),this.material=new b4({uniforms:{uScale:{value:1},uLight:{value:new Y(1,1,1)},uDetail:e},vertexShader:`
        attribute vec4 look;
        attribute float size;
        uniform float uScale;
        varying vec4 vLook;
        varying float vSeed;
        void main() {
          vLook = look;
          vSeed = fract(float(gl_VertexID) * 0.618);
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = min(size * uScale / max(-view.z, 0.1), 400.0);
        }`,fragmentShader:`
        uniform vec3 uLight;
        uniform sampler2D uDetail;
        varying vec4 vLook;
        varying float vSeed;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float puff = texture2D(uDetail, gl_PointCoord * 0.3 + vSeed * 7.0).a;
          float alpha = smoothstep(0.5, 0.12, length(p) + (puff - 0.5) * 0.35) * vLook.a;
          if (alpha < 0.01) discard;
          vec3 color = vLook.rgb * uLight * (1.05 - 0.55 * gl_PointCoord.y);
          gl_FragColor = vec4(color, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1}),this.points=new n4(t,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2}emit(e,t,n,r,i){let a=()=>(Math.random()-.5)*2;for(let o=0;o<i;o++){let i=this.next;this.next=(this.next+1)%_w,this.particles[i]={kind:e,age:0,life:e.life*(.6+.6*Math.random()),size:e.size*(.6+.8*Math.random()),velocity:[n.x+a()*r,n.y+a()*r,n.z+a()*r]},this.positions.set([t.x+a()*.3,t.y+a()*.3,t.z+a()*.3],i*3)}}update(e,t,n,r){this.material.uniforms.uScale.value=t/(2*Math.tan(n*Math.PI/360)),this.material.uniforms.uLight.value.copy(r);for(let t=0;t<_w;t++){let n=this.particles[t];if(!n)continue;if(n.age+=e,n.age>n.life){this.particles[t]=null,this.sizes[t]=0,this.looks[t*4+3]=0;continue}let r=Math.exp(-n.kind.drag*e);n.velocity[1]-=n.kind.gravity*e;for(let i=0;i<3;i++)n.velocity[i]*=r,this.positions[t*3+i]+=n.velocity[i]*e;let i=n.age/n.life;this.sizes[t]=n.size+n.kind.growth*n.age,this.color.set(n.kind.color).toArray(this.looks,t*4),this.looks[t*4+3]=n.kind.opacity*(1-i)*Math.min(1,i*12+.3)}for(let e of[`position`,`look`,`size`])this.points.geometry.getAttribute(e).needsUpdate=!0}},eT=64,tT=1.7,nT=class{group=new g_;kinds;constructor(e){let t=new S4({vertexColors:!0,roughness:.7,side:2});this.kinds=[`chest`,`barrel`].map(n=>{let r=new r2(e.get(n),t,eT);return r.frustumCulled=!1,this.group.add(r),r})}update(e,t,n,r,i){for(let e of this.kinds)e.count=0;let a=new J,o=new xh,s=new W(0,1,0),c=new W;for(let{id:l,x:u,z:d,age:f}of t){let t=this.kinds[l%this.kinds.length];if(t.count>=eT)continue;let p=n.heightAt(u,d);c.set(n.heightAt(u-1.5,d)-n.heightAt(u+1.5,d),3,n.heightAt(u,d-1.5)-n.heightAt(u,d+1.5)),o.setFromUnitVectors(s,c.normalize()),o.multiply(new xh().setFromAxisAngle(s,l*1.7+r*.12));let m=new W(u,p-2.5*(1-Math.min(1,f/1.2))+.12*Math.sin(r*1.6+l),d);t.setMatrixAt(t.count++,a.compose(m,o,new W(tT,tT,tT))),Math.random()<e*2.2&&i.emit(ww,{x:u,y:p+1.2,z:d},{x:0,y:2.2,z:0},.5,1)}for(let e of this.kinds)e.instanceMatrix.needsUpdate=!0}};function rT(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new a4(r);return i.colorSpace=Sm,i.anisotropy=4,i}var iT=rT(512,512,e=>{for(let t=0;t<8;t++){let n=t*64,r=205+t*71%46;e.fillStyle=`rgb(${r},${r-4},${r-10})`,e.fillRect(0,n,512,64);for(let r=0;r<26;r++)e.fillStyle=r%3==0?`rgba(255,250,235,0.16)`:`rgba(60,30,20,0.09)`,e.fillRect((r*197+t*91)%512,n+5+r*23%52,60+r*41%150,2+r%3);e.fillStyle=`rgba(255,248,230,0.3)`,e.fillRect(0,n+3,512,4),e.fillStyle=`rgba(40,18,12,0.6)`,e.fillRect(0,n+60,512,5);let i=t*211%512;e.fillRect(i,n,4,64);for(let t of[14,46])e.fillRect((i+14)%512,n+t,5,5)}});iT.wrapS=iT.wrapT=Td;var aT=new Set([`hull`,`band`,`deck`,`dark`,`trim`,`rudder`,`lid`]),oT=new Set([`hull`,`band`,`trim`]),sT=.24,cT=3.6;function lT(e,t){if(t.hasAttribute(`uv`))return;let n=t.getAttribute(`position`),r=t.getAttribute(`normal`),i=new Float32Array(n.count*2);for(let t=0;t<n.count;t++){let[a,o,s]=[n.getX(t),n.getY(t),n.getZ(t)],c=e!==`hull`&&e!==`band`&&Math.abs(r.getY(t))>.75,l=Math.abs(r.getZ(t))>.8;i[t*2]=(l?a:s)/cT,i[t*2+1]=(c?a:o)/cT}t.setAttribute(`uv`,new a0(i,2))}function uT(e,t,n){let r=new d4(1,1,12,10),i=r.getAttribute(`position`);for(let r=0;r<i.count;r++){let a=i.getX(r)*2,o=.5-i.getY(r),s=1-.07*Math.sin(o*Math.PI),c=(e+(t-e)*o)*s,l=(1-a*a*.8)*Math.sin(Math.min(1,o*.82+.05)*Math.PI),u=o*.12*(1-a*a)*n;i.setXYZ(r,a*c/2,-o*n+u,l)}return r.computeVertexNormals(),r}function dT(e){let t=new d4(1,1,10,8),n=t.getAttribute(`position`);for(let t=0;t<n.count;t++){let r=n.getX(t)+.5,i=n.getY(t)+.5,a=e.boom+(e.gaff-e.boom)*i,o=.45*e.gaff*r*i,s=Math.sin(Math.min(1,r*.85+.08)*Math.PI)*Math.sin((.15+.7*i)*Math.PI);n.setXYZ(t,s,i*e.height+o,-r*a)}return t.computeVertexNormals(),t}function fT({jib:{head:e,tack:t}}){return Math.atan2(e[2]-t[2],e[1]-t[1])}function pT(e,t,n,r){let i=t.clone().sub(e),a=new u4(r,n,i.length(),8),o=new xh().setFromUnitVectors(new W(0,1,0),i.clone().normalize()),s=e.clone().addScaledVector(i,.5);return a.applyQuaternion(o).translate(s.x,s.y,s.z)}var mT=[`coat`,`skin`,`bone`,`rags`,`hat`],hT=class{shapes=new Map;paints=new Map;cloths=new Map;drawings=[];constructor(e){for(let[t,n]of Object.entries(e))this.add(t,n)}add(e,t){this.shapes.set(e,this.prepare(h[e],t))}has(e){return this.shapes.has(e)}build(e,t,n){let r=this.shapes.get(e.id),i=this.paint(t,e.id),a=new g_,o=(e,t,n)=>{let r=new ay(t,n);return r.castShadow=r.receiveShadow=!0,e.add(r),r},s=new Map,c=[];for(let[e,t]of r.hull){let r=i.materials.get(e);if(!r)continue;let l=oT.has(e)?n.apply(r):null;l&&c.push(l);let u=o(a,t,l??r);s.set(e,u)}let l=s.get(`wheel`),u=s.get(`rudder`);if(!l||!u)throw Error(`The ship model has no wheel or rudder.`);l.position.set(...e.wheel);let{halfLength:d,halfWidth:f}=e.hull.spec;u.position.z=-d-.23*f/4.2;let p=mT.flatMap(e=>s.get(e)??[]),m=[],h=Math.max(...e.masts.map(e=>e.top)),g=(e.hull.spec.halfLength/15)**.75,_=e.masts.map((n,s)=>{let c=r.masts[s],l=new g_;l.position.set(0,c.foot,n.z),a.add(l),o(l,c.mast,i.rig);let u=new g_,d=new g_;l.add(u,d);for(let e of c.spars)o(u,e,i.spar);for(let e of c.booms)o(d,e,i.spar);let f=[],p=[],_=c.gaffs.map(e=>o(d,e,i.spar)),v=n.top===h;n.sails.forEach((r,i)=>{let a=v&&i===0,s=r.kind===`square`?u:d,l=o(s,c.sails[i],this.cloth(t,e.id,a,0));r.kind===`square`?l.position.set(0,r.y-.1-c.foot,n.radius*1.4):(l.position.y=r.y-c.foot,_[p.length].position.y=l.position.y),(r.kind===`square`?f:p).push({mesh:l,emblem:a})});let[y,b]=v?[4.4*g,2.8*g]:[7.5*g,.75*g],x=new d4(y,b,14,1).translate(y/2,0,0);if(!v){let e=x.getAttribute(`position`);for(let t=0;t<e.count;t++)e.setY(t,e.getY(t)*(1-e.getX(t)/y*.75))}let S=o(l,x,v?i.flag:i.pennant);return S.position.y=n.top-c.foot-(v?b/2+.1:.3*g),m.push(S),{group:l,yards:u,squares:f,boom:d,gaffs:p,gaffSpars:_}}),v={mesh:o(_[0].group,r.jib,this.cloth(t,e.id,!1,0)),emblem:!1},[,y,b]=e.jib.tack;return v.mesh.position.set(0,y-r.masts[0].foot,b-e.masts[0].z),v.mesh.rotation.x=fT(e),{root:a,masts:_,jib:v,flags:m,wheel:l,rudder:u,captain:p,ownPaints:c}}cloth(e,t,n,r){let i=`${pu(e,t)||e.art&&cu[t]?`${e.key} ${t}`:e.key}:${n}:${r}`,a=this.cloths.get(i);return a||(a=gT(this.draw(e,512,512,i=>{(function(e,t,n,r){let{faction:i,art:a}=t,{sail:o,stripe:s,hem:c}=hu(t,n);{let t=a?.pattern??`vertical`,n=o,r=s,i=102.4;if(e.fillStyle=n,e.fillRect(0,0,512,512),e.fillStyle=r,t===`vertical`)for(let t=1;t<5;t+=2)e.fillRect(t*i,0,i,512);if(t===`horizontal`)for(let t=1;t<5;t+=2)e.fillRect(0,t*i,512,i);if(t===`quarters`&&(e.fillRect(256,0,256,256),e.fillRect(0,256,256,256)),t===`checkers`)for(let t=0;t<25;t+=1)t%2&&e.fillRect(t%5*i,Math.floor(t/5)*i,i,i);if(e.beginPath(),t===`diagonal`)for(let t=-384;t<512;t+=256)e.moveTo(t,512),e.lineTo(t+512,0),e.lineTo(t+640,0),e.lineTo(t+128,512);if(t===`diamonds`)for(let t=0;t<16;t++){let[n,r]=[64+t%4*128,64+Math.floor(t/4)*128];e.moveTo(n,r-64),e.lineTo(n+64,r),e.lineTo(n,r+64),e.lineTo(n-64,r),e.closePath()}e.fill()}for(let t=0;t<60;t++)e.fillStyle=t%2?`rgba(255,240,210,0.05)`:`rgba(30,10,30,0.06)`,e.beginPath(),e.ellipse(t*197%512,t*131%512,24+t*37%60,70+t*53%90,0,0,7),e.fill();e.fillStyle=`rgba(30,12,20,0.22)`;for(let t=51;t<512;t+=102.4)e.fillRect(t-1,0,3,512);for(let t of[150,330])e.fillRect(0,t,512,4);e.strokeStyle=c,e.lineWidth=16,e.strokeRect(5,5,502,502),r&&!a&&(e.fillStyle=o,e.beginPath(),e.arc(256,262,172,0,7),e.fill(),e.lineWidth=9,e.stroke(),i===`pirate`?_u(e,256,240,112,`#f1e6cf`,o):i===`navy`?vu(e,256,262,118,`#2c5ca6`):yu(e,256,262,130,`#2f7d55`,`#e0a63a`))})(i,e,t,n),r>0&&function(e,t){let n=nn(40+t);e.globalCompositeOperation=`destination-out`,e.fillStyle=`#000`;let r=(t,r,i)=>{e.beginPath();for(let a=0;a<11;a++){let o=a/11*Math.PI*2,s=i*(.55+.7*n());e.lineTo(t+Math.cos(o)*s,r+Math.sin(o)*s*1.3)}e.fill()},i=[0,5,9,13][t];for(let e=0;e<i;e++)r(50+n()*412,60+n()*380,16+n()*14*t);if(!(t<2)){e.beginPath(),e.moveTo(0,512);for(let r=0;r<=512;r+=26)e.lineTo(r,512-n()*(t===3?330:130));e.lineTo(512,512),e.fill()}}(i,r)})),r>0&&(a.alphaTest=.5),this.cloths.set(i,a)),a}setDaylight(e){let t=[...this.cloths.values(),...[...this.paints.values()].flatMap(({flag:e,pennant:t})=>[e,t])];for(let n of t)n.emissiveIntensity=sT*e}redraw(){for(let{look:e,texture:t,draw:n}of this.drawings){if(!e.art)continue;let r=t.image.getContext(`2d`);r.save(),n(r),r.restore(),t.needsUpdate=!0}}forgetArt(){for(let{look:e,texture:t}of this.drawings)e.art&&t.dispose();this.drawings.splice(0,1/0,...this.drawings.filter(({look:e})=>!e.art));for(let[e,t]of this.paints)if(e.startsWith(`player`)){for(let e of[...t.materials.values(),t.spar,t.rig,t.flag,t.pennant])e.dispose();this.paints.delete(e)}for(let[e,t]of this.cloths)e.startsWith(`player`)&&(t.dispose(),this.cloths.delete(e))}draw(e,t,n,r){let i=rT(t,n,e=>{e.save(),r(e),e.restore()});return this.drawings.push({look:e,texture:i,draw:r}),i}prepare(e,t){let n=new Map;for(let[e,r]of t)e.startsWith(`mast`)||(aT.has(e)&&lT(e,r),n.set(e,r));return{hull:n,masts:e.masts.map((n,r)=>{let i=e.hull.deckHeight(n.z/e.hull.spec.halfLength),a=[],o=[],s=[],c=[];for(let e of n.sails){let t=e.y-i,r=n.radius*.5;if(e.kind===`square`){let i=n.radius*1.25;for(let n of[1,-1]){let o=new W(n*e.top*.57,t,i);a.push(pT(new W(0,t,i),o,r,r*.5))}c.push(uT(e.top,e.bottom,e.height))}else{o.push(pT(new W(0,t-.1,0),new W(0,t-.1,-e.boom*1.05),r,r*.6));let n=e.height;s.push(pT(new W(0,n,0),new W(0,n+.45*e.gaff,-e.gaff*1.04),r,r*.6)),c.push(dT(e))}}return{foot:i,mast:t.get(`mast${r}`).translate(0,-i,-n.z),spars:a,booms:o,gaffs:s,sails:c}}),jib:function(e){let[t,n,r]=[e.jib.head,e.jib.tack,e.jib.clew].map(e=>new W(...e)),i=new d4(1,1,8,8),a=i.getAttribute(`position`),o=1.6*Math.sqrt(e.hull.spec.halfLength/15);for(let e=0;e<a.count;e++){let i=a.getX(e)+.5,s=a.getY(e)+.5,c=r.clone().lerp(n,i).lerp(t,s),l=Math.sin(i*Math.PI)*(1-s)*Math.sin(Math.min(1,s+.35)*Math.PI);a.setXYZ(e,l*o,c.y,c.z)}return i.translate(0,-n.y,-n.z).rotateX(-fT(e)),i.computeVertexNormals(),i}(e)}}paint(e,t){let n=cu[t]?`${e.key} ${t}`:e.key,r=this.paints.get(n);if(r)return r;let i=mu(e,t),a=new Map;for(let e of[...Object.keys(i),`glass`]){let t={vertexColors:!0,roughness:.82};e===`glass`?Object.assign(t,{color:`#ffd27a`,emissive:`#ff9d33`,emissiveIntensity:1.1}):t.color=i[e],aT.has(e)&&(t.map=iT),e===`gold`&&Object.assign(t,{roughness:.38,metalness:.25}),e===`metal`&&Object.assign(t,{roughness:.5,metalness:.4}),(e===`hull`||e===`band`||e===`deck`)&&(t.side=2),a.set(e,new S4(t))}let o={materials:a,spar:new S4({color:i.spar,roughness:.82}),rig:new S4({vertexColors:!0,roughness:.8}),flag:gT(this.draw(e,384,256,t=>xu(t,e))),pennant:gT(this.draw(e,64,8,t=>Su(t,e)))};return this.paints.set(n,o),o}};function gT(e){return new S4({map:e,roughness:1,side:2,emissive:`#ffffff`,emissiveMap:e,emissiveIntensity:sT})}var _T=16,vT=8,yT=5,bT=[.55,.85],xT=class{hull;holes=[];uniform={value:Array.from({length:_T},()=>new q)};constructor(e,t){this.hull=e;let{halfLength:n}=e.spec;for(let r=Math.min(_T,Math.round(t/vT));r>0;r--){let t=(Math.random()-.5)*1.6*n;this.add(Math.random()<.5?1:-1,F(.4,e.railHeight(t/n)-.5,Math.random()),t)}}add(e,t,n){let{hull:r}=this,i=Math.max(-.97,Math.min(.95,n/r.spec.halfLength)),a=Math.max(.1,Math.min(r.railHeight(i)-.35,t)),[o,s]=[0,1];for(let e=0;e<12;e++){let e=(o+s)/2;r.point(i,e).y<a?o=e:s=e}let{x:c,z:l}=r.point(i,o);this.holes.push(new q(e*c,a,l,F(bT[0],bT[1],Math.random())*Math.min(1.1,Math.sqrt(r.spec.halfLength/20)))),this.holes.length>_T&&this.holes.shift(),this.show()}update(e){let t=Math.ceil(e/yT-1e-6);this.holes.length<=t||(this.holes.splice(0,this.holes.length-t),this.show())}apply(e){let t=e.clone();return t.onBeforeCompile=e=>{e.uniforms.uHoles=this.uniform,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vOnShip;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOnShip = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vOnShip;
uniform vec4 uHoles[${_T}];`).replace(`#include <color_fragment>`,`#include <color_fragment>
${ST}`)},t.customProgramCacheKey=()=>`shot-holes`,t}show(){this.uniform.value.forEach((e,t)=>this.holes[t]?e.copy(this.holes[t]):e.set(0,0,0,0))}},ST=`
if (gl_FrontFacing) for (int i = 0; i < ${_T}; i++) {
  vec4 hole = uHoles[i];
  if (hole.w <= 0.0 || vOnShip.x * hole.x < 0.0) continue;
  vec3 off = vOnShip - hole.xyz;
  if (dot(off, off) > 2.0 * hole.w * hole.w) continue;
  float along = (off.z + off.x * 0.7) / hole.w;
  float up = off.y / hole.w;
  float seed = dot(hole.xyz, vec3(3.1, 7.7, 5.3));
  // Every plank breaks off at its own length, and splinters into teeth at the ends.
  float planks = vOnShip.y / 0.225; // half a plank of the texture
  float plank = floor(planks);
  float within = fract(planks);
  float end = along < 0.0 ? 78.2 : 37.7;
  float chance = fract(sin(plank * 12.99 + end + floor(seed * 9.0)) * 43758.5);
  float tooth = fract(sin(floor(planks * 5.0) * 7.31 + end + seed) * 9631.7);
  float height = (plank + 0.5 - hole.y / 0.225) * 0.225 / hole.w;
  float reach = sqrt(max(0.0, 1.0 - height * height * 1.9)) * (0.5 + 0.5 * chance);
  float edge = reach - abs(along) - 0.3 * tooth * tooth;
  float bare = reach > 0.0 ? smoothstep(0.0, 0.03, edge) : 0.0;
  float grain = 0.5 + 0.5 * sin(off.y * 120.0 + sin(along * 6.0 + plank) * 1.4);
  vec3 wood = mix(vec3(0.36, 0.23, 0.12), vec3(0.70, 0.52, 0.32), 0.4 * grain + 0.6 * tooth);
  wood *= 1.0 - 0.65 * smoothstep(0.84, 0.97, within); // seams between the planks
  wood *= 0.75 + 0.25 * smoothstep(0.0, 0.12, edge); // the torn ends lie deeper
  // Where the ball went in: small, brown and ragged.
  float gap = 1.0 - smoothstep(0.17, 0.2, length(vec2(along * 0.8, up * 1.2)) + 0.12 * (tooth - 0.5));
  wood = mix(wood, vec3(0.05, 0.028, 0.017), gap);
  diffuseColor.rgb = mix(diffuseColor.rgb, wood, bare);
}
`,CT=.35,wT=1.72,TT=7;function ET(e){return Math.abs(e)<.03?e<0?-.03:.03:e}var eE=class{ship;look;group=new g_;pose;previous;shipyard;model;holes;jolt=0;joltSpeed=0;joltPush=0;falls;size;yardAngle=0;boomAngle=0;jibSide=1;gaffSide=1;flagTime=Math.random()*10;fresh=!0;constructor(e,t,n){this.look=n,this.ship=e,this.shipyard=t,this.size=e.type.hull.spec.halfLength/15,this.pose={...e.pose},this.previous={...e.pose},this.holes=new xT(e.type.hull,e.type.health-e.health),this.model=t.build(e.type,n,this.holes),this.falls=this.model.masts.map(()=>({angle:0,speed:0,time:0})),this.group.add(this.model.root),this.group.rotation.order=`YXZ`}showCaptain(e){for(let t of this.model.captain)t.visible=e}remember(){this.previous={...this.ship.pose}}update(e,t,n,r){let{pose:i,previous:a,group:o}=this,s=this.ship.pose;i.x=F(a.x,s.x,t),i.y=F(a.y,s.y,t),i.z=F(a.z,s.z,t),i.heading=F(a.heading,s.heading,t),i.pitch=F(a.pitch,s.pitch,t),i.roll=F(a.roll,s.roll,t),o.position.set(i.x,i.y,i.z),this.swing(Math.min(e,.05)),o.rotation.set(i.pitch,i.heading,i.roll+this.jolt),this.holes.update(this.ship.type.health-this.ship.health),this.trimSails(this.fresh?60:e,r),this.fresh=!1,this.moveMasts(e),this.waveFlags(e,n,r),o.updateMatrixWorld()}strike(e,t){let{pose:n}=this.ship,r=t.x*Math.cos(n.heading)-t.z*Math.sin(n.heading)<0?1:-1,{y:i,z:a}=s(n,e);this.holes.add(r,i,a),this.joltPush+=r*.3/this.size**2}swing(e){let t=11/Math.sqrt(this.size),n=this.joltPush*(1-Math.exp(-e*18/this.size));this.joltPush-=n,this.joltSpeed+=n,this.joltSpeed-=(t*t*this.jolt+.8*t*this.joltSpeed)*e,this.jolt=P(this.jolt+this.joltSpeed*e,-.05,.05)}trimSails(e,t){let{sail:n,rudder:r,type:i,masts:a}=this.ship,o=1-Math.exp(-1.2*e),s=no(this.pose.heading,t.angle);this.yardAngle+=(P(s*.5,-.8,.8)-this.yardAngle)*o;let c=no(Math.PI,s);this.boomAngle+=(P(c*.55,-1.05,1.05)-this.boomAngle)*o;let l=Math.max(0,Math.PI/2-Math.abs(this.yardAngle)-CT),u=P(this.boomAngle,-l,l);this.jibSide+=(P(Math.sin(s)*4,-1,1)-this.jibSide)*o,this.gaffSide+=(P(Math.sin(s-u)*4,-1,1)-this.gaffSide)*o;let d=1+.05*Math.sin(this.flagTime*2.3),f=(.5+2.4*(Co(this.pose.heading,t,i.upwind)*t.strength))*d*Math.sqrt(this.size),p=(e,t)=>{let n=this.shipyard.cloth(this.look,i.id,e.emblem,t>.8?0:t>.55?1:t>.3?2:3);e.mesh.material!==n&&(e.mesh.material=n)};this.model.masts.forEach((e,t)=>{let{canvas:r}=a[t];e.yards.rotation.y=this.yardAngle,e.boom.rotation.y=u;for(let t of e.squares)t.mesh.scale.set(1,.08+.92*n,Math.max(.15,f*n)),p(t,r);for(let t of e.gaffs)t.mesh.scale.set(ET(this.gaffSide)*f*.55,.12+.88*n,1),p(t,r);for(let t of e.gaffSpars)t.scale.y=.12+.88*n});let{jib:m}=this.model,h=.06+.94*n;m.mesh.scale.set(ET(this.jibSide)*Math.max(.1,f*.6*n),1,h),p(m,a[0].canvas),this.model.wheel.rotation.z=-r*2.6,this.model.rudder.rotation.y=-r*.6}moveMasts(e){this.model.masts.forEach((t,n)=>{let{fallen:r,fallSide:i}=this.ship.masts[n],a=this.falls[n];r?(a.time+=e,a.speed+=(.12+1.5*Math.sin(a.angle))*e,a.angle+=a.speed*e,a.angle>wT&&(a.angle=wT,a.speed*=-.25)):(a.time=0,a.speed=0,a.angle*=Math.exp(-1.5*e)),t.group.rotation.z=-i*a.angle,t.group.visible=a.time<TT})}waveFlags(e,t,n){this.flagTime+=e;let r=no(this.pose.heading,n.angle);for(let e of this.model.flags){e.rotation.y=r-Math.PI/2;let n=e.geometry.getAttribute(`position`);for(let e=0;e<n.count;e++){let r=n.getX(e);n.setZ(e,Math.sin(r*1.7-this.flagTime*(6+3*t))*.12*r)}n.needsUpdate=!0}}emitEffects(e,t,n){let{ship:r,pose:i,group:a,size:o}=this,{hull:s}=r.type;if(r.slam>.7&&Math.random()<e*28)for(let e of[-1,1]){let n=a.localToWorld(new W(e*1.6*o,.8,s.spec.halfLength*.86)),c=new W(Math.cos(i.heading)*e*4.5,3+r.slam*2.4,-Math.sin(i.heading)*e*4.5);c.x+=Math.sin(i.heading)*r.speed*.7,c.z+=Math.cos(i.heading)*r.speed*.7,t.emit(bw,n,c,2,Math.round(1.5+r.slam*2.2))}if(r.hullShare<.45&&r.sinking<6&&Math.random()<e*9*o){let e=(Math.random()-.5)*s.spec.halfLength,r=a.localToWorld(new W(0,s.deckHeight(e/s.spec.halfLength)+.5,e)),i=new W(Math.sin(n.angle)*4,3,Math.cos(n.angle)*4);t.emit(Tw,r,i,1,1)}}stamps(){let{ship:e,pose:t,size:n}=this;if(e.sinking>0){if(e.sinking>12.6)return[];let r=.01*Math.sin(e.sinking*9);return[{fromX:t.x,fromZ:t.z,toX:t.x,toZ:t.z,radius:9*n,push:r,foam:.03}]}let{halfLength:r,halfWidth:i}=e.type.hull.spec,a=e=>({x:t.x+Math.sin(t.heading)*e*r,z:t.z+Math.cos(t.heading)*e*r}),o=Math.min(1,e.speed/10),s=Math.min(1,e.speed*bs/r),c=a(.83),l=a(.13),u=a(-.87);return[{fromX:c.x,fromZ:c.z,toX:l.x,toZ:l.z,radius:.75*i,push:.03*o,foam:.55*o*o*s},{fromX:l.x,fromZ:l.z,toX:u.x,toZ:u.z,radius:.8*i,push:-.02*o,foam:1.05*o*s}]}dispose(){this.group.removeFromParent();for(let e of this.model.flags)e.geometry.dispose();for(let e of this.model.ownPaints)e.dispose()}},tE=7;function nE(e,t){let n=Math.imul(e^t*7919,374761393);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}var rE=5e3,iE=70,aE=.045,oE=.8,sE=420,cE=class{group=new g_;flash=0;onStroke=()=>{};rain;rainMaterial;bolt=new ay(new S0,new mv({color:`#dfe8ff`,transparent:!0,blending:2,side:2,depthWrite:!1,fog:!1}));calm=window.matchMedia(`(prefers-reduced-motion: reduce)`);lastStroke=-1;constructor(){let e=nn(5),t=new Float32Array(rE*6),n=new Float32Array(rE*2);for(let r=0;r<rE;r++){let i=[e()*iE,e()*iE,e()*iE];t.set([...i,...i],r*6),n[r*2+1]=1}let r=new S0;r.setAttribute(`position`,new a0(t,3)),r.setAttribute(`tail`,new a0(n,1)),this.rainMaterial=new b4({uniforms:{uTime:{value:0},uAmount:{value:0},uWind:{value:new U},uFlash:{value:0}},vertexShader:`
        attribute float tail;
        uniform float uTime;
        uniform vec2 uWind;
        varying float vFade;
        void main() {
          vec3 velocity = vec3(uWind.x, ${(-34).toFixed(1)}, uWind.y);
          // Every drop wraps around in a box that moves with the viewer.
          vec3 p = mod(position + velocity * uTime - cameraPosition, ${iE.toFixed(1)}) - ${(iE/2).toFixed(1)};
          vFade = smoothstep(${(iE/2).toFixed(1)}, ${(iE/4).toFixed(1)}, length(p)) * smoothstep(1.5, 5.0, length(p));
          p += cameraPosition - velocity * tail * ${aE.toFixed(3)};
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform float uAmount;
        uniform float uFlash;
        varying float vFade;
        void main() {
          gl_FragColor = vec4(vec3(0.62, 0.70, 0.76) + uFlash * 0.4, 0.42 * vFade * uAmount);
        }`,transparent:!0,depthWrite:!1}),this.rain=new S2(r,this.rainMaterial),this.rain.frustumCulled=!1,this.rain.renderOrder=3,this.bolt.frustumCulled=!1,this.bolt.visible=!1,this.group.add(this.rain,this.bolt)}update(e,t,n,r){let{uniforms:i}=this.rainMaterial;this.rain.visible=t>.02,i.uTime.value=e%1e3,i.uAmount.value=t,i.uWind.value.set(Math.sin(n.angle),Math.cos(n.angle)).multiplyScalar(13*n.strength);let a=t>.5?function(e){let t=Math.floor(e/tE);if(t<0||nE(t,1)<.25)return null;let n=(t+nE(t,2)*.8)*tE;return e<n?null:{id:t,start:n,angle:nE(t,3)*Math.PI*2,distance:500+1500*nE(t,4)}}(e):null;a&&a.id!==this.lastStroke&&(this.lastStroke=a.id,e-a.start<oE&&(this.shapeBolt(a,r),this.onStroke(a)));let o=a?e-a.start:1/0,s=o<oE?Math.min(1,o/.06)*(1-o/oE)**1.5*t:0;this.flash=s*(this.calm.matches?.15:.6),i.uFlash.value=this.flash,this.bolt.visible=s>.08,this.bolt.material.opacity=Math.min(1,s*1.6)}shapeBolt(e,t){let n=nn(e.id+1),r=new W(Math.sin(e.angle),0,Math.cos(e.angle)),i=new W(r.z,0,-r.x),a=new W(t.x,0,t.z).addScaledVector(r,e.distance),o=[],s=(e,t,r,a,c)=>{let l=e.clone(),u=Math.max(4,Math.round(t/28));for(let d=1;d<=u;d++){let f=l.clone().addScaledVector(i,(n()-.5)*34+a);f.y=e.y-t*d/u;let p=r*(1-.6*d/u),m=l.clone().addScaledVector(i,-p),h=l.clone().addScaledVector(i,p),g=f.clone().addScaledVector(i,-p),_=f.clone().addScaledVector(i,p);for(let e of[m,g,h,h,g,_])o.push(e.x,e.y,e.z);c>0&&n()<.3&&s(f,(e.y-t+f.y)*.4,p*.5,(n()-.5)*40,c-1),l=f}},c=1.1+e.distance/900;s(a.setY(sE),sE,c,0,1),this.bolt.geometry.dispose(),this.bolt.geometry=new S0,this.bolt.geometry.setAttribute(`position`,new a0(new Float32Array(o),3))}},lE=[{name:`palm_a`,perHectare:9,low:2,high:22,size:[.8,1.35],maxSlope:.7,clump:.5,sight:900},{name:`palm_b`,perHectare:9,low:2,high:22,size:[.8,1.3],maxSlope:.7,clump:.5,sight:900},{name:`fern`,perHectare:20,low:3,high:60,size:[.8,1.6],maxSlope:.5,clump:.6,sight:350},{name:`bush_a`,perHectare:8,low:3,high:50,size:[.9,2.2],maxSlope:.7,clump:.6,sight:600},{name:`bush_b`,perHectare:8,low:3,high:50,size:[.9,2.2],maxSlope:.7,clump:.6,sight:600},{name:`tree`,perHectare:110,low:5.5,high:135,size:[.8,1.7],maxSlope:1,clump:.55,sight:1500},{name:`boulders`,perHectare:6,low:-1.2,high:9,size:[.8,2.6],maxSlope:1.2,clump:.3,sight:600}],uE=6,dE=64,fE=[[1,0],[2,800],[4,1800]],pE=8,mE=-20,hE=class{group=new g_;texture;terrain;taken=[];plants=[];constructor(e,t){this.terrain=e;let n=function(e){let t=Float32Array.from(e,e=>e>0?0:1e3),n=(e,n)=>{for(let r=0,i=e;r<t.length;r++,i+=n){let e=i%fn;if(e===0||e===1599)continue;let r=i-n*fn;if(r<1||r>=t.length-1)continue;let a=Math.min(t[i-n],t[r])+5,o=Math.min(t[r-1],t[r+1])+5*Math.SQRT2;t[i]=Math.min(t[i],a,o)}};return n(0,1),n(t.length-1,-1),t}(e.heights),r=new Uint16Array(fn*fn*2);for(let t=0;t<fn*fn;t++)r[t*2]=vb.toHalfFloat(e.heights[t]),r[t*2+1]=vb.toHalfFloat(n[t]);this.texture=new vy(r,fn,fn,tp,hf),this.texture.wrapS=this.texture.wrapT=Ed,this.texture.magFilter=this.texture.minFilter=af,this.texture.needsUpdate=!0;let i=new S4({vertexColors:!0,roughness:1}),a=new S4({vertexColors:!0,roughness:.9,side:2}),o=nn(100);for(let n of e.harbours)this.buildHarbour(n,o,t,a);for(let n of e.map.islands)n.needles&&this.raiseNeedles(n,o,t,a);for(let e=0;e<fn-1;e+=dE)for(let n=0;n<fn-1;n+=dE)this.showsAt(n,e)&&(this.group.add(this.buildTile(n,e,i)),this.plantTile(n,e,o,t,a))}dispose(){this.texture.dispose(),this.group.traverse(e=>{e instanceof r2?e.dispose():e instanceof ay&&e.geometry.dispose()})}isFree(e,t,n=0){return this.taken.every(r=>Math.hypot(r.x-e,r.z-t)>r.radius+n)}update(e){for(let{mesh:t,sight:n}of this.plants){let{center:r,radius:i}=t.boundingSphere;t.visible=Math.hypot(r.x-e.x,r.z-e.z)-i<n}}sample(e,t){let n=e=>Math.min(fn-1,Math.max(0,e));return this.terrain.heights[n(t)*fn+n(e)]}showsAt(e,t){for(let n=t;n<=t+dE;n++)for(let t=e;t<=e+dE;t++)if(this.sample(t,n)>mE)return!0;return!1}buildTile(e,t,n){let r=new cv,i=dE/2*5;r.position.set((e+.5)*5-dn/2+i,0,(t+.5)*5-dn/2+i);for(let[i,a]of fE)r.addLevel(new ay(this.buildGround(e,t,i),n),a);return r}buildGround(e,t,n){let r=dE/n+1,i=r+2,a=new Float32Array(i*i*3),o=new Float32Array(i*i*3),s=new Float32Array(i*i*3),c=new W,l=new Y;for(let u=0;u<i;u++)for(let d=0;d<i;d++){let f=Math.min(r-1,Math.max(0,d-1)),p=Math.min(r-1,Math.max(0,u-1)),m=e+f*n,h=t+p*n,g=this.sample(m,h),_=f!==d-1||p!==u-1,v=(u*i+d)*3;a.set([(f*n-dE/2)*5,_?g-pE:g,(p*n-dE/2)*5],v),c.set(this.sample(m-1,h)-this.sample(m+1,h),10,this.sample(m,h-1)-this.sample(m,h+1)).normalize(),c.toArray(o,v),EE(l,(m+.5)*5,g,(h+.5)*5,c.y).toArray(s,v)}let u=[];for(let e=0;e<i-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t;u.push(n,n+i,n+1,n+1,n+i,n+i+1)}let d=new S0;return d.setAttribute(`position`,new a0(a,3)),d.setAttribute(`normal`,new a0(o,3)),d.setAttribute(`color`,new a0(s,3)),d.setIndex(u),d}slopeAt(e,t){let n=(n,r)=>this.terrain.heightAt(e+n,t+r);return Math.hypot(n(3,0)-n(-3,0),n(0,3)-n(0,-3))/6}plantTile(e,t,n,r,i){let a=dE*5;for(let o of lE){let s=[];for(let r=Math.round(o.perHectare*a*a/1e4);r>0;r--){let r=e*5-dn/2+n()*a,i=t*5-dn/2+n()*a,c=this.terrain.heightAt(r,i);if(c<o.low||c>o.high||this.slopeAt(r,i)>o.maxSlope||an(r/45,i/45,40,2)<=o.clump*.75*n()+o.clump*.2||!this.isFree(r,i))continue;let l=o.name.startsWith(`palm`)?n()*.22:0;s.push(gE(r,c-.15,i,F(...o.size,n()),n()*6.3,l))}let c=this.add(r,o.name,s,i,n);c&&this.plants.push({mesh:c,sight:o.sight})}}raiseNeedles(e,t,n,r){let i=[],a=Math.round((e.radius/100)**2/8)+2;for(let n=0;n<3e3&&i.length<a;n++){let n=t()*Math.PI*2,r=Math.sqrt(t())*e.radius,a=e.x+Math.cos(n)*r,o=e.z+Math.sin(n)*r,s=this.terrain.heightAt(a,o);if(s<8||s>60||!this.isFree(a,o,60))continue;let c=F(.9,1.9,t());i.push(gE(a,s-3,o,c,t()*6)),this.taken.push({x:a,z:o,radius:11*c})}this.add(n,`needles`,i,r,t)}buildHarbour({shore:e,angle:t},n,r,i){let a=(e,t)=>this.terrain.heightAt(e,t),o=(n,r=0)=>({x:e.x+Math.sin(t)*n+Math.cos(t)*r,z:e.z+Math.cos(t)*n-Math.sin(t)*r}),s=[];for(let e=-5;e<120;e+=uE){let n=o(e);if(s.push(gE(n.x,0,n.z,1,t)),a(n.x,n.z)<-5.5)break}this.add(r,`pier`,s,i,n);let c=o(-30,20);this.add(r,`tower`,[gE(c.x,a(c.x,c.z),c.z,1.15,t)],i,n),this.taken.push({...c,radius:9},{x:e.x,z:e.z,radius:10},{...o(-12),radius:9});let l=[];for(let t=0;t<9e3&&l.length<8;t++){let t=e.x+(n()-.5)*150,r=e.z+(n()-.5)*150,i=a(t,r);i<2.4||i>7||this.slopeAt(t,r)>.35||this.isFree(t,r,4)&&(l.push({x:t,y:i,z:r}),this.taken.push({x:t,z:r,radius:8}))}this.add(r,`hut`,l.map(e=>gE(e.x,e.y,e.z,1.25,t)),i,n)}add(e,t,n,r,i){let a=e.get(t);if(!a||n.length===0)return null;let o=new r2(a,r,n.length),s=new Y;return n.forEach((e,t)=>{o.setMatrixAt(t,e),o.setColorAt(t,s.setScalar(.85+i()*.3))}),o.computeBoundingSphere(),this.group.add(o),o}};function gE(e,t,n,r,i,a=0){let o=new xh().setFromAxisAngle(new W(0,1,0),i),s=new xh().setFromAxisAngle(new W(Math.cos(i),0,Math.sin(i)),a);return new J().compose(new W(e,t,n),s.multiply(o),new W(r,r,r))}var _E=new Y(`#e8d59a`),vE=new Y(`#f7d68c`),yE=new Y(`#d3a565`),bE=new Y(`#93c93c`),xE=new Y(`#4fa63a`),SE=new Y(`#1f7a3f`),CE=new Y(`#b08f73`),wE=new Y(`#7d6a66`),TE=new Y;function EE(e,t,n,r,i){let a=an(t/45,r/45,1,3),o=an(t/11,r/11,10,2);e.copy(_E).lerp(yE,St(-.8,.1,n)).lerp(vE,St(.3,1.3,n)),e.lerp(bE,St(2.6,3.6,n+(a-.5)*3)),e.lerp(xE,St(3.6,6.5,n+(a-.5)*7)),e.lerp(SE,St(8,22,n)*(.25+a));let s=1-St(.58,.74,i+(o-.5)*.12),c=St(110,170,n+(a-.5)*80);return e.lerp(TE.copy(CE).lerp(wE,o),n>1?Math.max(s,c):0),e.multiplyScalar(.86+.28*o)}var eD=[0,.18,.62,.88,1],tD=[3e-4,35e-5,7e-4,.0013,.0024],nD=[0,0,0,.45,1],rD=2.6,iD=1200,aD=class{renderer=new hS({antialias:!0,powerPreference:`high-performance`});chase;helm;firstPerson=!1;covered=0;world;props;shipyard;scene=new T_;ships=new Map;seaUniforms=new mC;ripples=new fC;wake;sky;ocean;land;lands=new Map;ground={value:null};particles;plunder;debris=new sC;playerId=-1;balls;sun=new E6(`#ffffff`,3);ambient=new s6(`#ffffff`,`#5f8a86`,3.1);fog=new w_(`#ffffff`,tD[2]);clouds=0;haze=0;rain=0;storm=new cE;aiming=null;aimCamera=`ship`;lastAiming=null;sinceAiming=1/0;aimView=new bS;splashes=[];art;guestArt=new Map;seat=0;constructor(e,t,n){this.props=t.props,this.art=n,this.shipyard=new hT(t.ships);let{renderer:r,sun:i,scene:a}=this;r.toneMapping=7,r.shadowMap.enabled=!0,r.shadowMap.type=1,this.chase=new CS(r.domElement),this.helm=new nC(r.domElement);let o={value:function(){let e=nn(7),t=Array.from({length:36},()=>{let t=(e()-.5)*2.6,n=3+e()*17,r=Math.round(Math.cos(t)*n),i=Math.round(Math.sin(t)*n);return{u:r,v:i,phase:e()*6.28,slope:1/Math.sqrt(Math.hypot(r,i)+1)}}),n=Array.from({length:196},()=>[e(),e()]),r=new Uint8Array(262144);for(let e=0;e<256;e++)for(let i=0;i<256;i++){let a=0,o=0;for(let n of t){let t=Math.cos((n.u*i+n.v*e)/256*2*Math.PI+n.phase)*n.slope,r=Math.hypot(n.u,n.v)||1;a+=t*n.u/r,o+=t*n.v/r}let s=an(i/256*8,e/256*8,5,3,8),c=i/256*14+s*1.2,l=e/256*14+s*1.2,u=9,d=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=Math.floor(c)+t,i=Math.floor(l)+e,a=n[(i%14+14)%14*14+(r%14+14)%14],o=Math.hypot(r+a[0]-c,i+a[1]-l);o<u?(d=u,u=o):o<d&&(d=o)}let f=Math.max(0,1-(d-u)*2.6),p=(e*256+i)*4;r[p]=128+Math.max(-127,Math.min(127,a*45)),r[p+1]=128+Math.max(-127,Math.min(127,o*45)),r[p+2]=f*255,r[p+3]=an(i/256*6,e/256*6,11,5,6)*255}let i=new vy(r,256,256,Cf);return i.wrapS=i.wrapT=Td,i.magFilter=af,i.minFilter=sf,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}()};this.sky=new wC(o),this.wake=new tw(this.seaUniforms,this.ground,o),this.ocean=new gw(this.ripples,this.seaUniforms,this.sky,this.wake,this.ground,o),this.particles=new Ew(o),this.plunder=new nT(t.props),this.balls=new r2(new f4(.26,10,8),new S4({color:`#101113`,roughness:.5,metalness:.5}),iD),this.balls.frustumCulled=!1,i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-6e-4,i.shadow.normalBias=.05,a.fog=this.fog,a.add(this.sky.mesh,this.ocean.mesh,this.particles.points,this.plunder.group,this.debris.mesh,this.storm.group,this.aimView.dots,this.balls,i,i.target,this.ambient),this.enter(e)}enter(e){let{terrain:t}=e;this.world=e;for(let e of this.ships.values())e.dispose();this.ships.clear(),this.land?.group.removeFromParent();for(let[e,n]of this.lands)e!==t&&e.id!==`caribbean`&&(n.dispose(),this.lands.delete(e));this.land=this.lands.get(t)??new hE(t,this.props),this.lands.set(t,this.land),this.ground.value=this.land.texture,this.scene.add(this.land.group),this.ocean.setWhirlpool(t.map.whirlpool===!0),this.splashes=[],this.aiming=this.lastAiming=null,this.updateAtmosphere(1/0),this.chase.restart()}repaint(e=this.art){this.art=e,this.dropShips(e=>e.look.art!==null),this.shipyard.forgetArt()}resize(e,t){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setSize(e,t),this.chase.camera.aspect=e/t,this.covered>0?this.chase.camera.setViewOffset(e,t,-this.covered*e/2,0,e,t):this.chase.camera.clearViewOffset(),this.chase.camera.updateProjectionMatrix()}beforeStep(){for(let e of this.ships.values())e.remember()}show(e){let{particles:t}=this;if(e.type===`shot`){let n=new W().copy(e.direction),r=Math.round(26/Math.sqrt(e.volley));t.emit(yw,e.at,n.clone().multiplyScalar(9),1.5,3),t.emit(vw,e.at,n.multiplyScalar(13),2.4,Math.min(r,14))}else if(e.type===`hit`){let n=new W().copy(e.velocity).multiplyScalar(-.09);n.y+=5,this.debris.burst(e.at,n,5),t.emit(xw,e.at,n,7,20),t.emit(Sw,e.at,n.multiplyScalar(.4),3,9),this.ships.get(e.shipId)?.strike(e.at,e.velocity);let r=this.world.ship(e.shipId);r&&e.shipId===this.playerId&&this.chase.shake(r.type.hull.spec.halfLength/15)}else if(e.type===`sailHit`)t.emit(Cw,e.at,new W().copy(e.velocity).multiplyScalar(.06),3,6);else if(e.type===`mastHit`)t.emit(xw,e.at,new W().copy(e.velocity).multiplyScalar(.05),5,14);else if(e.type===`mastDown`)t.emit(xw,e.at,new W(0,5,0),8,40);else if(e.type===`splash`){let{x:n,z:r}=e.at;t.emit(bw,e.at,new W(0,11,0),3.4,26),this.splashes.push({fromX:n,fromZ:r,toX:n,toZ:r,radius:2.2,push:-.7,foam:.8})}else e.type===`plunder`?t.emit(ww,e.at,new W(0,7,0),3,24):e.type===`landHit`&&(t.emit(xw,e.at,new W(0,7,0),4,10),t.emit(vw,e.at,new W(0,2,0),2,6))}render(e,t,n){let{world:r,chase:i,sky:a,sun:o}=this,{sea:s,terrain:c,wind:l}=r;this.playerId=n,this.syncShips();let u=s.time-(1-t)*bs;this.storm.update(u,this.rain,l,i.camera.position),this.updateAtmosphere(e),this.seaUniforms.update(u,s.strength),this.ripples.update(this.renderer,u);let d=[...this.ships.values()];for(let n of d)n.update(e,t,s.strength,l),e>0&&n.emitEffects(e,this.particles,l);this.stirWhirlpool(e),this.drawBalls(t),this.debris.update(e,s),this.plunder.update(e,r.crates,s,u,this.particles);let f=this.ships.get(n);if(f){let{pose:t}=f,n=d.filter(e=>Math.hypot(e.pose.x-t.x,e.pose.z-t.z)<168).flatMap(e=>e.stamps()),l=22-n.length;this.wake.update(this.renderer,e,t.x,t.z,[...n,...this.splashes.slice(0,l)])&&(this.splashes=this.splashes.slice(l));let{halfLength:u}=f.ship.type.hull.spec;this.aimView.update(r,f.ship,this.aiming),i.locked=this.aiming!==null,i.update(e,t,u/15,s,c,this.gunnerView(e,f)),this.standAtHelm(f),this.fitShadow(u),o.position.set(t.x,t.y,t.z).addScaledVector(a.sunDirection,u*7),o.target.position.set(t.x,t.y+u*.75,t.z)}let p=new Y().copy(a.sunColor).lerp(a.horizon,.45);this.particles.update(e,this.renderer.domElement.height,i.camera.fov,p);let m=i.camera.position;a.update(u,m),this.land.update(m);let h=d.filter(e=>e.ship.sinking<3).sort((e,t)=>e.group.position.distanceToSquared(m)-t.group.position.distanceToSquared(m));this.ocean.update(u,m,this.haze,h.map(e=>({matrix:e.group.matrixWorld,hull:e.ship.type.hull.spec}))),this.renderer.render(this.scene,i.camera)}standAtHelm(e){let{helm:t,chase:n}=this,r=this.firstPerson&&e.ship.alive;r&&!t.active&&t.enter(n.direction),t.active=n.idle=r,t.sight=null,e.showCaptain(!r),r&&t.update(n.camera,e.ship,e.pose)}steer(e,t){(t.turn||t.tilt)&&this.stopWatching(),(this.helm.active?this.helm:this.chase).steer(e,t)}lookAhead(){(this.helm.active?this.helm:this.chase).reset()}get facing(){return this.helm.active?this.helm.facing:this.lastAiming&&this.sinceAiming<=rD?this.lastAiming.side:this.chase.facing}stopWatching(){this.aiming||(this.sinceAiming=1/0)}gunnerView(e,{pose:t,ship:n}){return this.aiming&&(this.lastAiming=this.aiming),this.sinceAiming=this.aiming?0:this.sinceAiming+e,!this.lastAiming||this.sinceAiming>rD||!n.alive?null:this.aimCamera===`guns`?this.fromTheGuns(this.lastAiming,t,n):this.pastTheShip(this.lastAiming,t,n)}fromTheGuns({side:e,turn:t,range:n},r,i){let{halfLength:a,halfWidth:o,rail:s}=i.type.hull.spec,{sea:c}=this.world,l=a/15,u=r.heading+Math.PI/2*(e===`port`?1:-1),d=c.levelAt(r.x,r.z),f=o+5*l,p=new W(r.x+Math.sin(u)*f-Math.sin(r.heading)*a*.25,d+(r.y-d)*.7+s+7.5*l,r.z+Math.cos(u)*f-Math.cos(r.heading)*a*.25),m=u+t*.8,[h,g]=[r.x+Math.sin(m)*n,r.z+Math.cos(m)*n];return{from:p,to:new W(h,c.levelAt(h,g)+4,g),fov:40}}pastTheShip({side:e,turn:t,range:n},r,i){let{halfLength:a}=i.type.hull.spec,{sea:o}=this.world,s=e===`port`?1:-1,c=r.heading+Math.PI/2*s+t,l=c+Math.PI/2*s,u=2.3*a,d=(2+1.6*St(.12,.35,a/n))*a,f=o.levelAt(r.x,r.z),p=new W(r.x-Math.sin(c)*u+Math.sin(l)*d,f+(r.y-f)*.5+6+.95*a,r.z-Math.cos(c)*u+Math.cos(l)*d),m=c-s*F(Math.atan2(d,u+n),Math.atan2(d,u),.42),h=Math.hypot(u+n,d),[g,_]=[p.x+Math.sin(m)*h,p.z+Math.cos(m)*h];return{from:p,to:new W(g,o.levelAt(g,_)+.05*h,_),fov:50}}fitShadow(e){let{camera:t}=this.sun.shadow,n=e*2.15;t.right!==n&&(Object.assign(t,{left:-n,right:n,top:n,bottom:-n,near:1,far:e*14}),t.updateProjectionMatrix())}syncShips(){for(let e of this.world.ships){if(this.ships.has(e.id)||!this.shipyard.has(e.type.id))continue;let t=new eE(e,this.shipyard,this.lookOf(e));this.ships.set(e.id,t),this.scene.add(t.group)}this.dropShips(e=>!this.world.ship(e.ship.id))}dropShips(e){for(let[t,n]of this.ships)e(n)&&(n.dispose(),this.ships.delete(t))}lookOf(e){let{team:t=null,seat:n=this.seat}=this.world.arena?.contender(e.id)??{};return this.world.profile(e.id)?fu((n===this.seat?null:this.guestArt.get(n))??this.art,t,n):du(e.faction,t)}stirWhirlpool(e){if(!this.world.terrain.map.whirlpool||Math.random()>e*30)return;let t=Math.random()*Math.PI*2,[n,r]=[Math.sin(t)*48,Math.cos(t)*48],i=new W(n,this.world.sea.levelAt(n,r)+2,r);this.particles.emit(bw,i,new W(r*.25,15,-n*.25),6,9)}drawBalls(e){let{balls:t}=this.world.gunnery,n=new J,r=(1-e)*bs;this.balls.count=Math.min(t.length,iD);for(let e=0;e<this.balls.count;e++){let{position:i,velocity:a}=t[e];this.balls.setMatrixAt(e,n.makeTranslation(i.x-a.x*r,i.y-a.y*r,i.z-a.z*r))}this.balls.instanceMatrix.needsUpdate=!0}updateAtmosphere(e){let{roughness:t,hour:n}=this.world,r=1-Math.exp(-.5*e);this.clouds+=(Te(eD,t)-this.clouds)*r,this.haze+=(Te(tD,t)-this.haze)*r,this.rain+=(Te(nD,t)-this.rain)*r;let{flash:i}=this.storm;this.sky.setLook(n,this.clouds,this.rain,i),this.sun.color.copy(this.sky.sunColor),this.ambient.color.copy(this.sky.horizon).lerp(this.sky.sunColor,.35),this.ambient.intensity=3.1+1.6*this.rain+2.2*this.sky.night+5*i,this.fog.color.copy(this.sky.horizon),this.fog.density=this.haze,this.shipyard.setDaylight(1-.75*this.sky.night)}};new Int32Array(new Float64Array(1).buffer);function oD(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function sD(e){let t=new Map,n=new Map,r=e.clone();return cD(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function cD(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)cD(e.children[r],t.children[r],n)}var lD=class extends E3{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hD(e)}),this.register(function(e){return new gD(e)}),this.register(function(e){return new _D(e)}),this.register(function(e){return new ED(e)}),this.register(function(e){return new eO(e)}),this.register(function(e){return new tO(e)}),this.register(function(e){return new yD(e)}),this.register(function(e){return new bD(e)}),this.register(function(e){return new xD(e)}),this.register(function(e){return new SD(e)}),this.register(function(e){return new mD(e)}),this.register(function(e){return new CD(e)}),this.register(function(e){return new vD(e)}),this.register(function(e){return new TD(e)}),this.register(function(e){return new wD(e)}),this.register(function(e){return new fD(e)}),this.register(function(e){return new nO(e,Q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new nO(e,Q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new rO(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=eb.extractUrlBase(e);a=eb.resolveURL(t,this.path)}else a=eb.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new n6(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===iO){try{a[Q.KHR_BINARY_GLTF]=new sO(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ik(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new pD;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new cO(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new lO;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new uO;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function uD(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function dD(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},fD=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Cm);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new E6(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new C6(s),o.distance=c;break;case`spot`:o=new x6(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),TO(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},pD=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return mv}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Cm),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Sm))}return Promise.all(r)}},mD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},gD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},_D=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},vD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},yD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Cm)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Sm)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},bD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},xD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],Cm),Promise.all(r)}},SD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},CD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],Cm),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Sm)),Promise.all(r)}},wD=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},TD=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return dD(this.parser,e,this.name)===null?null:C4}extendMaterialParams(e,t){let n=dD(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},ED=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},eO=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},tO=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},nO=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},rO=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==mO.TRIANGLES&&e.mode!==mO.TRIANGLE_STRIP&&e.mode!==mO.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new W,a=new xh,s=new W(1,1,1),c=new r2(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Sy(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new S0,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Sy(t.array,t.itemSize,t.normalized))}h_.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},iO=`glTF`,aO=12,oO={JSON:0x4e4f534a,BIN:5130562},sO=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,aO),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==iO)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-aO,i=new DataView(e,aO),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===oO.JSON){let r=new Uint8Array(e,aO+a,t);this.content=n.decode(r)}else if(r===oO.BIN){let n=aO+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},cO=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=yO[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=yO[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=hO[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Cm,n)})})}},lO=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},uO=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},dO=class extends r3{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},fO=new xh,pO=class extends dO{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return fO.fromArray(i).normalize().toArray(i),i}},mO={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hO={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gO={9728:tf,9729:af,9984:nf,9985:of,9986:rf,9987:sf},_O={33071:Ed,33648:ef,10497:Td},vO={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yO={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},bO={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},xO={CUBICSPLINE:void 0,LINEAR:mm,STEP:pm},SO={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function CO(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new S4({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function wO(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function TO(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function EO(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ek(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+tk(n.attributes):e.indices+`:`+tk(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+tk(e.targets[n]);return t}function tk(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function nk(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var rk=new J,ik=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new uD,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new a6(this.options.manager):new nb(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new n6(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return wO(i,a,r),TO(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(eb.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=vO[r.type],t=hO[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new a0(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=vO[r.type],o=hO[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new C0(f,u/s),t.cache.add(n,c)),p=new E0(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new a0(f,a,d);if(r.sparse!==void 0){let t=vO.SCALAR,n=hO[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new a0(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=gO[n.magFilter]||1006,t.minFilter=gO[n.minFilter]||1008,t.wrapS=_O[n.wrapS]||1e3,t.wrapT=_O[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new lg(e);t.needsUpdate=!0,n(t)}),t.load(eb.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),TO(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new w2,av.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new u2,av.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return S4}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Cm),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Sm)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||SO.OPAQUE;if(l===SO.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===SO.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==mv&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==mv&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==mv){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],Cm)}return i.emissiveTexture!==void 0&&a!==mv&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Sm)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),TO(n,i),t.associations.set(n,{materials:e}),i.extensions&&wO(r,n,i),n})}createUniqueName(e){let t=gb.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ak(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ek(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(o):ak(new S0,o,t),o.mode===mO.TRIANGLE_STRIP?e=e.then(e=>oD(e,1)):o.mode===mO.TRIANGLE_FAN&&(e=e.then(e=>oD(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?CO(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===mO.TRIANGLES||u.mode===mO.TRIANGLE_STRIP||u.mode===mO.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new gy(l,f):new ay(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===mO.LINES)d=new S2(l,f);else if(u.mode===mO.LINE_STRIP)d=new v2(l,f);else if(u.mode===mO.LINE_LOOP)d=new C2(l,f);else if(u.mode===mO.POINTS)d=new n4(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&EO(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),TO(d,i),u.extensions&&wO(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&wO(r,c[0],i),c[0];let l=new g_;i.extensions&&wO(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new y6(bh.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new w6(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),TO(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new J;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new xy(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new x3(i,void 0,l);return TO(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,rk)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new _y:t.length>1?new g_:t.length===1?t[0]:new h_)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),TO(o,i),i.extensions&&wO(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new g_;n.name&&(i.name=r.createUniqueName(n.name)),TO(i,n),n.extensions&&wO(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(sD(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof av||e instanceof lg)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(bO[i.path]===bO.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),bO[i.path]){case bO.weights:c=g3;break;case bO.rotation:c=v3;break;case bO.translation:case bO.scale:c=b3;break;default:c=n.itemSize===1?g3:b3}let u=r.interpolation===void 0?mm:xO[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+bO[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=nk(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof v3?pO:dO)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ak(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=yO[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return K.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${K.workingColorSpace}" not supported.`),TO(e,t),function(e,t,n){let r=t.attributes,i=new p1;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=nk(hO[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=nk(hO[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new f0;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var ok=new URL(`battleship-DrOlI_ah.glb`,import.meta.url).href,sk=new URL(`corvette-B7VQJjoC.glb`,import.meta.url).href,ck=new URL(`cutter-B75kqmMH.glb`,import.meta.url).href,lk=new URL(`frigate-DP6aHYoh.glb`,import.meta.url).href,uk=new URL(`heavy-zRbEomf2.glb`,import.meta.url).href,dk=new URL(`leviathan-BAuMnhso.glb`,import.meta.url).href,fk=new URL(`manowar-DUZitmDZ.glb`,import.meta.url).href,pk=new URL(`props-Cli858xs.glb`,import.meta.url).href,mk=new URL(`razee-kuTvSw-4.glb`,import.meta.url).href,hk={cutter:ck,corvette:sk,sloop:new URL(`sloop-G-neMPjU.glb`,import.meta.url).href,frigate:lk,heavy:uk,razee:mk,manowar:fk,trader:new URL(`trader-DgPKmi1y.glb`,import.meta.url).href},gk={battleship:ok,leviathan:dk};async function _k(e){let{scene:t}=await new lD().loadAsync(e),n=new Map;return t.traverse(e=>{e instanceof ay&&n.set(e.name,e.geometry)}),n}var vk=5,yk=5,bk=6,xk={hull:[1.35,.12,80],sails:[.3,.14,80],flag:[1.2,.02,80]},Sk=document.getElementById(`loading`),[Ck,wk]=await Promise.all([async function(){let e=Object.entries(hk).map(async([e,t])=>[e,await _k(t)]),[t,...n]=await Promise.all([_k(pk),...e]);return{props:t,ships:Object.fromEntries(n)}}(),Sd(function(){try{return D(JSON.parse(localStorage.getItem(dd)??`{}`))}catch{return D({})}}())]),Tk=function(){try{let e=localStorage.getItem(ud);if(e)try{return sd(e)}catch{localStorage.setItem(`${ud}-unreadable`,e)}}catch{}return{profile:xr(),ship:`cutter`}}(),Ek=Tk.ship,eA=null,tA=`menu`,nA=`start`,rA=gA(Ek),iA=rA.players[0].id,aA=iA,oA=0,sA=null,cA=null,lA=null,uA=()=>{},$=new aD(rA,Ck,wk),dA=new xl,fA=new bd,pA=new hl,mA=new ll,hA=0;function gA(e){let t=new oc(1,`open`);return t.patrols=!1,t.addPlayer(e),t}function _A(e,t,n){rA=e,iA=aA=t,tA=n,document.body.dataset.mode=tA,mA.course=null,mA.toggle(!1),sj.close(),yj=0,pA.clearMessage(),$.enter(rA)}function vA(){let e=window.innerWidth>900;$.covered=!nA||!e?0:nA===`customize`?.46:.3,$.resize(window.innerWidth,window.innerHeight)}function yA(e){nA=e;for(let t of[`start`,`online`,`lobby`,`customize`,`settings`])document.getElementById(t).hidden=t!==e;vA(),e?document.querySelector(`#${e} button:enabled`).focus():document.activeElement?.blur()}async function bA(e){Sk.hidden=!1,await new Promise(e=>setTimeout(e,60)),e(),Sk.hidden=!0}function xA(e=`start`){tA===`sandbox`&&pj(),e!==`lobby`&&wA(),sA?.finish();let t=gA(Ek);_A(t,t.players[0].id,`menu`),uj.show(tj()),yA(e)}function SA(){return yA(null),bA(()=>{let{map:e,weather:t,time:n}=cj,r={seed:Date.now()%1e9,map:e,weather:t,time:n,contenders:cj.contenders.map(e=>({...e}))},i=oc.forBattle(r.seed,e,r.contenders,t,n);oA=i.sea.time,dA.reset(),_A(i,sA?i.arena.shipOf(0):i.players[0].id,`arena`),sA?.begin(r,i),pA.say(`Last side afloat wins!`,4)})}function CA(e){document.body.dataset.online=e,uA(),uA=function(e){let t=URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 16);`],{type:`text/javascript`})),n=new Worker(t);return n.onmessage=e,()=>{n.terminate(),URL.revokeObjectURL(t)}}(Tj)}function wA(){if(!sA&&!lA)return;let[e,t,n]=[sA,lA,cA];sA=lA=cA=null,uA(),e?.close(),t?.leave(),n?.close(),delete document.body.dataset.online,$.seat=0,$.guestArt.clear(),cj.closeToOthers()}function TA(e,t){Sd(t).then(t=>{$.guestArt.set(e,t),$.repaint()})}function EA(e){iA=aA=e,tA===`sandbox`&&(eA.playerId=e)}document.getElementById(`view`).append($.renderer.domElement),$.storm.onStroke=e=>fA.thunder(e.distance);var ej=new rl(e=>{let t=rA.trade(iA,e);t&&(EA(t.id),fA.plunder(),pj())});function tj(){if(!eA)return Tk;let e=eA.world.savedGame(eA.playerId);if(!e)return null;let t=new Date().toISOString();if(e.profile.owned.includes(e.ship))return Ek=e.ship,{...e,savedAt:t};let n=h[Ek],r=e.voyage&&{...e.voyage,health:n.health,masts:wo(n)};return{...e,ship:Ek,voyage:r,savedAt:t}}function nj(e){Ek=e.ship,Tk=e,eA&&(eA.playerId=eA.world.begin(e).id),tA===`sandbox`&&(EA(eA.playerId),mA.course=null,dA.reset(e.voyage?.sail),pA.clearMessage()),pj()}async function rj(e){Object.assign(wk,await Sd(e)),$.repaint(),md(e)}function ij(){let e=tj();return e&&function(e){let t=document.createElement(`a`),n=URL.createObjectURL(new Blob([od({...e,gameVersion:fd})],{type:`application/json`}));t.href=n,t.download=`pirates-${new Date().toLocaleDateString(`sv`)}-${fd}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}({...e,design:Cd(wk)}),e!==null}var aj=new hd(({design:e,...t})=>{nj(t),e&&rj(e),oj.close(),tA===`menu`?xA():pA.say(`Welcome back, captain!`,3),uj.say(`Progress loaded. Choose Sandbox to go on.`)},e=>(tA===`menu`?uj:oj).say(e)),oj=new ad({exportGame:()=>{ij()&&oj.say(`Saved as a file.`)},importGame:()=>aj.pick(),newGame:()=>nj({profile:xr(),ship:`cutter`}),again:SA,lobby:()=>xA(`lobby`),leave:()=>xA()}),sj=new nl({again:SA,lobby:()=>xA(`lobby`),leave:()=>xA()}),cj=new ru(Ek,SA,()=>{let e=sA||lA?`online`:`start`;wA(),yA(e)}),lj=new El({host:async function(e){let t=await function(e,t){return new Promise((n,r)=>{let i=new WebSocket(`${xt}/v1/host`),a=new Map,o=!1;i.onmessage=({data:t})=>{let r=JSON.parse(t);if(r.type===`open`&&(o=!0,n({code:r.code,close:()=>{o=!1,i.close()}})),r.type===`guest`){let t=new tn(e=>i.readyState===WebSocket.OPEN&&i.send(JSON.stringify({to:r.id,data:e})),()=>{a.delete(r.id),e(t)});a.set(r.id,t),setTimeout(()=>a.delete(r.id)&&t.close(),15e3)}r.type===`signal`&&a.get(r.from)?.hear(r.data)},i.onclose=()=>{o&&t(),o=!1,r(Error(`The go-between cannot be reached. Try again later.`))}})}(e=>sA?.accept(e),()=>sA&&pA.say(`The code does not work any more. Everyone here can go on.`,6));cA=t,sA=new Cc(cj,Cd(wk),{seat:e=>cj.welcome(e),changed:()=>cj.show(),left:e=>cj.leave(e),design:TA,say:e=>pA.say(e,4)}),CA(`host`),$.seat=0,cj.openTo(e,t.code,()=>sA?.sharePlan(),e=>sA?.dismiss(e)),yA(`lobby`)},join:async function(e,t){let n=new vc({token:Array.from(crypto.getRandomValues(new Uint32Array(4)),e=>e.toString(36)).join(``),name:e,ship:Ek,team:null,design:Cd(wk)},()=>function(e){return new Promise((t,n)=>{let r=new WebSocket(`${xt}/v1/join/${e}`),i=!1,a=new tn(e=>r.readyState===WebSocket.OPEN&&r.send(JSON.stringify({data:e})),()=>{i=!0,t(a),setTimeout(()=>r.close(),1e3)}),o=e=>{i||(i=!0,a.close(),r.close(),n(Error(e)))};a.onClose=()=>o(en),setTimeout(()=>o(en),15e3),r.onmessage=({data:e})=>{let t=JSON.parse(e);t.type===`welcome`&&a.offer(),t.type===`signal`&&a.hear(t.data),t.type===`refused`&&o(t.reason===`full`?`There is no room left.`:`There is no battle with this code.`)},r.onclose=({reason:e})=>o(e===`no such battle`?`The host has left.`:`The go-between cannot be reached. Try again later.`)})}(t),{plan:(e,t)=>{$.seat=t,cj.visit(e,t,e=>n.choose(e.ship,e.team,e.ready===!0)),tA===`menu`?nA!==`lobby`&&yA(`lobby`):xA(`lobby`)},design:TA,battle:(e,t)=>{yA(null),oA=0,bA(()=>{n.mirror===e&&(dA.reset(e.world.ship(t)?.sail||void 0),_A(e.world,t,`arena`),pA.say(`Last side afloat wins!`,4))})},lost:()=>pA.say(`The connection is lost. Trying to get back…`,1/0),ended:e=>{xA(`online`),lj.say(e)}});await n.join(),lA=n,CA(`guest`)},back:()=>yA(`start`)}),uj=new xd({sandbox:function(){return yA(null),bA(()=>{if(eA)dA.reset(eA.world.ship(eA.playerId)?.sail);else{let e=new oc(Date.now());e.changing=!0,eA={world:e,playerId:e.begin(Tk).id},dA.reset(Tk.voyage?.sail)}_A(eA.world,eA.playerId,`sandbox`)})},arena:()=>yA(`lobby`),online:()=>yA(`online`),customize:()=>{dj.open(rA.ship(iA).type.id),yA(`customize`),$.chase.restart(...xk.hull)},settings:()=>yA(`settings`),importGame:()=>aj.pick(),exportGame:()=>{ij()&&uj.say(`Saved as a file.`)}});new vd(({aimCamera:e})=>$.aimCamera=e,()=>yA(`start`));var dj=new nd(wk,{change:e=>e?$.repaint():$.shipyard.redraw(),show:e=>EA(rA.changeShip(iA,e).id),turn:e=>$.chase.restart(...xk[e]),done:()=>{let e=fj();yA(`start`),uj.say(e?`Your ships sail in their new paint.`:`This browser cannot keep the paint. Export it to a file.`),$.chase.restart()}});function fj(){if(!dj.dirty)return!0;let e=md(Cd(wk));return dj.dirty=!e,e}function pj(){let e=tj();e&&function(e){try{localStorage.setItem(ud,od({...e,gameVersion:fd}))}catch{}}(e),hA=0}function mj(){if(tA===`menu`)return rA.command(iA,{sail:.8,rudder:0,fire:null,aim:`hull`}),rA.step();let e=dA.read(bs);if(lA)return lA.step(e);rA.command(iA,e),tA===`arena`&&sA?.beforeStep();let t=rA.step();return tA===`arena`&&sA?.afterStep(t),t}function hj(){$.beforeStep();for(let e of mj()){if(bj||$.show(e),e.type===`shot`&&fA.cannon(e.at,e.volley),e.type===`mastDown`&&(fA.mastDown(e.at),pA.say(e.shipId===iA?`We lost a mast!`:`Their mast is down!`,3)),(e.type===`hit`||e.type===`mastHit`)&&fA.hit(e.at,e.shipId===iA),e.type===`splash`&&fA.splash(e.at),e.type===`sighted`){let t=e.faction===`navy`?`The Royal Navy is`:`Pirates are`;pA.say(`${t} after you${e.count>1?`: ${e.count} ships`:``}!`,4)}e.type===`battleship`&&pA.say(`Rumour has it that the great battleship has left Fort Serpent.`,7),e.type===`wanted`&&e.shipId===iA&&pA.say(`You are wanted by the Royal Navy now.`,4),e.type===`bounty`&&e.shipId===iA&&(fA.plunder(),pA.say(`Pirate sunk: ${e.value} gold bounty`,4)),e.type===`plunder`&&e.shipId===iA&&(fA.plunder(),pA.say(`+${e.value} plunder`,1.5)),rA.arena?gj(e,rA.arena):e.type===`sunk`&&(e.shipId===iA?pA.say(`Your ship and its plunder are lost. Press R to sail again.`,1/0):e.byId===iA&&!rA.profile(iA)?.service&&pA.say(`Ship sunk! Collect the plunder.`,4))}}function gj(e,t){if(e.type===`arenaOver`&&sj.show(t,oA,cj.isMe),e.type!==`sunk`)return;let n=e=>t.contender(e)?.name??`Someone`;e.shipId===iA?pA.say(`Your ship is lost. The battle goes on without you.`,5):e.byId===null?pA.say(`${n(e.shipId)} went down`,3):pA.say(`${e.byId===iA?`You`:n(e.byId)} sank ${n(e.shipId)}`,3)}var _j=!1,vj=new id,yj=0,bj=!1;function xj(e){yj+=e*(lA?.mirror?.pace??1);let t=0;for(;yj>=.016666666666666666&&t<vk;)hj(),yj-=bs,t++;t===vk&&(yj=Math.min(yj,bs))}document.getElementById(`pause-open`).addEventListener(`click`,()=>oj.show()),window.addEventListener(`pagehide`,()=>{tA===`sandbox`&&pj(),fj()}),window.addEventListener(`pointerdown`,()=>fA.start()),async function(e){for(let[t,n]of Object.entries(gk))e(t,await _k(n))}((e,t)=>$.shipyard.add(e,t)),dA.takeAim=e=>{let t=rA.ship(iA);return t?.alive?rA.takeAim(t,e,$.facing):null},dA.onKey=e=>{fA.start(),tA!==`menu`&&(e===`KeyR`&&!sA&&!lA&&function(){if(tA===`arena`)return void SA();let e=rA.respawn(iA);e&&(EA(e.id),dA.reset(),pA.clearMessage())}(),e===`KeyM`&&mA.toggle(),e===`KeyH`&&ej.focus(),e===`Backspace`&&(mA.open?mA.toggle(!1):oj.show()),e===`KeyN`&&fA.toggleMute(),e===`KeyX`&&$.lookAhead(),e===`KeyV`&&(_j=!_j,dA.dropAim()))},window.addEventListener(`resize`,vA),uj.show(Tk),n||uj.withoutOnline(),yA(n&&Tl()?`online`:`start`),Sk.hidden=!0;var Sj=performance.now(),Cj=Sj;function wj(e){let t=Math.min(Math.max((e-Sj)/1e3,.001),.25);return Sj=e,sA?.update(t),lA?.update(t),t}$.renderer.setAnimationLoop(e=>{Cj=performance.now(),bj=!1,function(e){let t=tA!==`menu`&&!sA&&!lA&&(mA.open||oj.open||aj.open);if(t||xj(e),tA===`menu`?$.chase.steer(e,{turn:nA===`customize`?0:.05,tilt:0,zoom:0}):t||$.steer(e,dA.look()),(t||tA===`menu`)&&dA.dropAim(),$.aiming=dA.aiming,function(){let e=rA.ship(aA);if(!rA.arena||!e||e.sinking<bk)return;let t=rA.nearest(e,()=>!0);t&&(aA=t.id,$.chase.restart())}(),$.firstPerson=_j&&tA!==`menu`&&aA===iA,$.render(t?0:e,yj/bs,aA),dA.atHelm=$.helm.active,dA.sight=$.helm.sight?.aiming??null,tA===`menu`){vj.hide(),fA.update($.chase.camera.position,rA.sea.strength,0,$.rain,rA.sea.time);return}let n=rA.ship(aA),r=rA.profile(iA);if(!n||!r)return;hA+=e,tA===`sandbox`&&hA>yk&&pj(),fA.update($.chase.camera.position,rA.sea.strength,n.speed,$.rain,rA.sea.time);let i=dA.handAim;vj.update($.helm.sight,n),pA.update(rA,n,r,i?`by hand, ${Math.round(i.range)} m`:dA.aim===`hull`?`hull`:`masts, sails`,mA.course,e),mA.draw(rA,n),ej.update(rA,n)}(wj(e))});function Tj(){let e=performance.now();if(e-Cj<300)return;bj=!0;let t=wj(e);tA===`arena`&&xj(t)}