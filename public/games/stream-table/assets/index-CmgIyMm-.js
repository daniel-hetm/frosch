(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function e(e,t){return Math.hypot(t.x-e.x,t.y-e.y)}function t(e,t,n){return{x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n}}function n(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a,s=o>0?Math.min(1,Math.max(0,((e-n.x)*i+(t-n.y)*a)/o)):0;return Math.hypot(e-n.x-s*i,t-n.y-s*a)}function r(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var i=102.4,a=51.2;function o(e,t,n,r){return e.dx*(t.x*(.5*e.width-n)+t.y*(.5*e.height-r))}var s=30;function c(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function l(e){return Uint8Array.from(atob(e),e=>e.charCodeAt(0))}var u=class{height;data;dx;width;inflowCells=0;outflowCentre={x:0,y:0};dirtyFrom=0;dirtyTo;undoStack=[];constructor(e){this.height=e,this.dx=a/e,this.width=Math.round(i/this.dx),this.data=new Float32Array(this.width*e*2),this.dirtyTo=e}takeDirtyRows(){if(this.dirtyFrom>=this.dirtyTo)return null;let e={from:this.dirtyFrom,to:this.dirtyTo};return this.dirtyFrom=this.height,this.dirtyTo=0,e}pushUndo(){this.undoStack.push({data:this.data.slice()}),this.undoStack.length>s&&this.undoStack.shift()}undo(){let e=this.undoStack.pop();return e?(this.data.set(e.data),this.markAllChanged(),!0):!1}clear(){this.data.fill(0),this.markAllChanged()}stroke(e,t,i,a,o){let{width:s,height:c,dx:l,data:u}=this,d=(e,t)=>Math.min(t,Math.max(0,Math.round(e/l))),f=d(Math.min(t.x,i.x)-a,s),p=d(Math.max(t.x,i.x)+a,s),m=d(Math.min(t.y,i.y)-a,c),h=d(Math.max(t.y,i.y)+a,c);for(let c=m;c<h;c++)for(let d=f;d<p;d++){let f=n((d+.5)*l,(c+.5)*l,t,i)/a;if(f>=1)continue;let p=(c*s+d)*2;switch(e){case`carve`:u[p]=Math.min(u[p],-o*(1-r(.35,1,f)));break;case`raise`:u[p]=Math.max(u[p],o*(1-r(.6,1,f)));break;case`level`:u[p]*=r(.7,1,f),u[p+1]=0;break;case`inflow`:u[p+1]=1;break;case`outflow`:u[p+1]=-1}}this.dirtyFrom=Math.min(this.dirtyFrom,m),this.dirtyTo=Math.max(this.dirtyTo,h),(e===`level`||e===`inflow`||e===`outflow`)&&this.measureMarkers()}serialize(){let e=this.width*this.height,t=new Int16Array(e),n=new Int8Array(e);for(let r=0;r<e;r++)t[r]=Math.round(this.data[r*2]*1e3),n[r]=this.data[r*2+1];let r={format:`fluid-testing-map`,width:this.width,height:this.height,relief:c(new Uint8Array(t.buffer)),markers:c(new Uint8Array(n.buffer))};return JSON.stringify(r)}deserialize(e){let t=JSON.parse(e),n=t.width??t.n,r=t.height??t.n;if(t.format!==`fluid-testing-map`||!n||!r||!t.relief||!t.markers)throw Error(`This is not a saved map.`);let i=new Int16Array(l(t.relief).buffer),a=new Int8Array(l(t.markers).buffer);if(i.length!==n*r||a.length!==i.length)throw Error(`The saved map is damaged.`);let o=r/this.height;for(let e=0;e<this.height;e++)for(let t=0;t<this.width;t++){let r=Math.floor((t+.5)*o),s=Math.floor((e+.5)*o)*n+r,c=r<n,l=(e*this.width+t)*2;this.data[l]=c?i[s]/1e3:0,this.data[l+1]=c?a[s]:0}this.markAllChanged()}markAllChanged(){this.dirtyFrom=0,this.dirtyTo=this.height,this.measureMarkers()}measureMarkers(){let e=0,t=0,n=0,r=0;for(let i=0;i<this.width*this.height;i++){let a=this.data[i*2+1];a>.5&&e++,a<-.5&&(t++,n+=i%this.width,r+=Math.floor(i/this.width))}this.inflowCells=e,this.outflowCentre={x:n/Math.max(t,1),y:r/Math.max(t,1)}}};function d(e){e.clear();let t=[];for(let e=0;e<=130;e++){let n=e/130,r=Math.sin(Math.PI*Math.min(1,.15+1.1*n));t.push({x:i*(.04+.92*n),y:a*(.5+.27*r*Math.sin(n*Math.PI*4.4+.4))})}for(let n=1;n<t.length;n++){let r=4.3+.8*Math.sin(n*.23),i=1.5+.12*Math.sin(n*.41);e.stroke(`carve`,t[n-1],t[n],r,i)}let n=(n,r,i)=>{let a={x:t[n].x,y:t[n].y+r};e.stroke(`raise`,a,a,i,.9)};n(24,1.2,.8),n(48,-.9,.9),n(52,1.1,.6),n(83,.3,1),n(106,-1.3,.7);let r=t[0],o=t[t.length-1];return e.stroke(`inflow`,{x:r.x,y:r.y-1},{x:r.x,y:r.y+1},.9,0),e.stroke(`outflow`,{x:o.x,y:o.y-2},{x:o.x,y:o.y+2},1.2,0),t}var f={left:46,right:16,top:12,bottom:34};function p(e,t,n,r){let i=(t,n)=>Math.min(n-1,Math.max(0,Math.floor(t/e.dx))),a=i(r.x,e.width),s=i(r.y,e.height),c=(s*e.width+a)*4,l=t?.[c]??0,u=t&&l>.01?Math.hypot(t[c+1],t[c+2])/l:0;return{position:r,ground:e.data[(s*e.width+a)*2]+o(e,n,a,s),depth:l,speed:u}}function m(e,t){let n=e/t,r=10**Math.floor(Math.log10(n)),i=n/r;return r*(i>5?10:i>2?5:i>1?2:1)}var h=class{canvas;readout;hovered=null;pointerX=null;low=0;high=1;constructor(e,t){this.canvas=e,this.readout=t,e.addEventListener(`pointermove`,e=>{this.pointerX=e.offsetX}),e.addEventListener(`pointerleave`,()=>{this.pointerX=null})}draw(e){let{canvas:t}=this,n=window.devicePixelRatio,r=t.clientWidth,i=t.clientHeight;if(e.length===0||r===0)return;(t.width!==Math.round(r*n)||t.height!==Math.round(i*n))&&(t.width=Math.round(r*n),t.height=Math.round(i*n));let a=t.getContext(`2d`),o=getComputedStyle(t),s=e=>o.getPropertyValue(e).trim();a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,r,i);let c=e[e.length-1].along,l=1/0,u=-1/0;for(let t of e)l=Math.min(l,t.ground),u=Math.max(u,t.ground+t.depth);let d=m(Math.max(u-l,.2),4);this.low=Math.floor(l/d)*d,this.high=Math.ceil(u/d+.1)*d;let p=r-f.right,h=i-f.bottom,g=e=>f.left+e/c*(p-f.left),_=e=>h-(e-this.low)/(this.high-this.low)*(h-f.top);a.font=`11px system-ui, sans-serif`,a.lineWidth=1,a.fillStyle=s(`--text-secondary`),a.strokeStyle=s(`--gridline`),a.textAlign=`right`,a.textBaseline=`middle`;let v=d<.1?2:+(d<1);for(let e=this.low;e<=this.high+d/2;e+=d){let t=Math.round(_(e))+.5;a.beginPath(),a.moveTo(f.left,t),a.lineTo(p,t),a.stroke(),a.fillText(e.toFixed(v),f.left-6,t)}a.textAlign=`center`,a.textBaseline=`top`;let y=m(c,8);for(let e=0;e<=c;e+=y)a.fillText(String(Math.round(e*100)/100),g(e),h+5);a.fillText(`Distance along line (m)`,(f.left+p)/2,h+19);let b=t=>{a.beginPath();for(let n of e)a.lineTo(g(n.along),_(t(n)))},x=(e,t)=>{a.lineTo(p,h),a.lineTo(f.left,h),a.closePath(),a.globalAlpha=t,a.fillStyle=e,a.fill(),a.globalAlpha=1};a.lineJoin=`round`,a.lineCap=`round`,b(e=>e.ground+e.depth),x(s(`--water`),.3),b(e=>e.ground),x(s(`--surface`),1),b(e=>e.ground),x(s(`--ground`),.22),a.lineWidth=2,a.strokeStyle=s(`--ground`),b(e=>e.ground),a.stroke(),a.strokeStyle=s(`--water`),a.beginPath();let S=!1;for(let t of e){let e=t.depth>.01;e&&S?a.lineTo(g(t.along),_(t.ground+t.depth)):e&&a.moveTo(g(t.along),_(t.ground+t.depth)),S=e}if(a.stroke(),this.hovered=null,this.pointerX!==null&&this.pointerX>=f.left&&this.pointerX<=p){let t=(this.pointerX-f.left)/(p-f.left),n=e[Math.round(t*(e.length-1))];this.hovered=n;let r=g(n.along);a.lineWidth=1,a.strokeStyle=s(`--text-secondary`),a.beginPath(),a.moveTo(r,f.top),a.lineTo(r,h),a.stroke(),a.beginPath(),a.arc(r,_(n.ground+n.depth),4,0,Math.PI*2),a.fillStyle=s(`--water`),a.fill(),a.lineWidth=2,a.strokeStyle=s(`--surface`),a.stroke()}this.readout.textContent=this.hovered?`At ${this.hovered.along.toFixed(1)} m: ground ${this.hovered.ground.toFixed(2)} m, water ${this.hovered.depth.toFixed(2)} m deep, ${this.hovered.speed.toFixed(1)} m/s`:`Point at the chart to read values`}},g=.12,_=9.81,v=2.6,y=3.2,b=1.2,x=.15,S=.01,C=[[1.2,0],[.7,.35],[.7,-.35],[0,.5],[0,-.5],[-1.2,.4],[-1.2,-.4]],w=[[.9,1.1],[.9,-1.1],[-.9,1.1],[-.9,-1.1]],T=class{position;heading;velocity={x:0,y:0};altitude=3;splash=0;throttle=0;steer=0;fallSpeed=0;turnRate=0;constructor(e,t){this.position=e,this.heading=t}get speed(){return Math.hypot(this.velocity.x,this.velocity.y)}update(e,t,n,r,i){let a=Math.ceil(e/S);for(let o=0;o<a;o++)this.step(e/a,t,n,r,i)}step(e,t,n,r,i){if(this.altitude>0){this.fallSpeed+=_*e,this.altitude=Math.max(0,this.altitude-this.fallSpeed*e),this.altitude===0&&(this.splash=x);return}this.splash=Math.max(0,this.splash-e);let a=1-Math.exp(-6*e);this.throttle+=(t.throttle-this.throttle)*a,this.steer+=(t.steer-this.steer)*a;let o=Math.cos(this.heading),s=Math.sin(this.heading),c=([e,t])=>({x:this.position.x+e*o-t*s,y:this.position.y+e*s+t*o}),l={x:0,y:0},u=0,d=0;for(let e of w){let t=this.flowAt(c(e),n,r);t&&(d++,l.x+=t.x,l.y+=t.y,u+=Math.sign(e[0])*(t.y*o-t.x*s)/1.8)}d>0&&(l.x/=d,l.y/=d,u/=d);let f=this.velocity.x-l.x,p=this.velocity.y-l.y,m=f*o+p*s,h=-f*s+p*o,g=this.throttle>0?v:m>.1?y:b,S=this.throttle*g-.2*m-.11*m*Math.abs(m),C=-2.5*h;this.velocity.x+=(S*o-C*s)*e,this.velocity.y+=(S*s+C*o)*e;let T=u+this.steer*(.75+.4*Math.min(Math.abs(m),3));this.turnRate+=(T-this.turnRate)*(1-Math.exp(-4*e)),this.touchGround(e,c,n,r,i),this.heading+=this.turnRate*e;let{width:E,height:D,dx:O}=n,k=(e,t)=>Math.min(t-1,Math.max(1,e));this.position={x:k(this.position.x+this.velocity.x*e,E*O),y:k(this.position.y+this.velocity.y*e,D*O)}}touchGround(e,t,n,r,i){if(!r)return;let a=0;for(let o of C){let s=t(o),c=g-p(n,r,i,s).depth;if(c<=0)continue;a++;let l=(e,t)=>p(n,r,i,{x:s.x+e,y:s.y+t}).ground,u=l(-.3,0)-l(.3,0),d=l(0,-.3)-l(0,.3),f=Math.hypot(u,d);if(f<.02)continue;u/=f,d/=f;let m=this.velocity.x*u+this.velocity.y*d;if(m<0){this.velocity.x-=1.25*m*u,this.velocity.y-=1.25*m*d;let e=s.x-this.position.x,t=s.y-this.position.y;this.turnRate+=(e*d-t*u)*-m*.5}let h=c/g*2.5*e;this.velocity.x+=u*h,this.velocity.y+=d*h}this.turnRate=Math.min(2.5,Math.max(-2.5,this.turnRate));let o=Math.exp(-3*a*e/C.length);this.velocity.x*=o,this.velocity.y*=o}flowAt(e,t,n){if(!n)return null;let r=Math.floor(e.x/t.dx),i=Math.floor(e.y/t.dx);if(r<0||i<0||r>=t.width||i>=t.height)return null;let a=(i*t.width+r)*4,o=n[a];return o>.05?{x:n[a+1]/o,y:n[a+2]/o}:null}},E=`// Shared by every pipeline. Must match the params array in simulation.ts.
struct Params {
  size: vec2f,         // grid cells in x and y
  dt: f32,             // simulation substep [s]
  dx: f32,             // cell size [m]
  tilt: vec2f,         // ground slope, falling towards +x (right) and +y (top)
  inflowRate: f32,     // water column added to inflow cells [m/s]
  roughness: f32,      // Manning coefficient
  brush: vec4f,        // dye brush segment, from.xy to.xy [cells]
  brushRadius: f32,    // [cells], 0 = brush inactive
  viscosity: f32,      // eddy viscosity [m^2/s]
  frameDt: f32,        // simulated time covered by this frame [s]
  time: f32,           // simulated time [s]
  viewMode: f32,       // 0 realistic, 1 depth, 2 speed
  outflowLevel: f32,   // outflow cells only drain water above this height [m]
  outflowRate: f32,    // most water column an outflow cell may lose [m/s]
  boat: vec4f,         // position [cells], direction it points to
  boatMotion: vec4f,   // velocity [m/s], throttle, height above water [m]
  boatState: vec4f,    // 1 if there is a boat, landing splash 0..1, rudder, unused
  camera: vec4f,       // centre and visible share of the map (0..1), unused
}

const GRAVITY = 9.81;
const DRY = 1e-4;
// Cells next to shallower water than this are treated as flat (first order);
// sloped reconstruction would feed energy into the shoreline.
const SHORE = 0.02;

// Height the tilt adds at a cell, zero at the map centre.
// Must match tiltHeight() in terrain.ts.
fn tiltHeight(p: Params, cell: vec2i) -> f32 {
  return p.dx * dot(p.tilt, 0.5 * p.size - vec2f(cell));
}

// Cell inside a tile listed by tiles.wgsl.
fn tileCell(tile: u32, local: vec2u) -> vec2u {
  return 8u * vec2u(tile & 0xffffu, tile >> 16u) + local;
}

// Map position [m] to boat coordinates: x forward, y left.
fn boatLocal(p: Params, position: vec2f) -> vec2f {
  let d = position - p.boat.xy * p.dx;
  return vec2f(dot(d, p.boat.zw), dot(d, vec2f(-p.boat.w, p.boat.z)));
}

// Roughly the distance to the hull outline, negative inside. Size as in boat.ts.
fn hullDistance(q: vec2f) -> f32 {
  let t = clamp(q.x / 1.2, -1.0, 1.0);
  let halfWidth = 0.5 * select(1.0 - 0.18 * t * t, 1.0 - pow(max(t, 0.0), 2.4), t > 0.0);
  return max(abs(q.y) - halfWidth, abs(q.x) - 1.2);
}

// Velocity from depth and momentum, fading to zero for vanishing depth.
fn velocityOf(s: vec4f) -> vec2f {
  let h2 = s.x * s.x;
  return 2.0 * s.x * s.yz / (h2 + max(h2, 1e-4));
}
`,D=`// Second-order finite-volume fluxes for the shallow water equations:
// MUSCL-Hancock reconstruction, hydrostatic reconstruction (keeps still water still
// over uneven ground) and an HLLC-type Riemann solver.
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> cells: array<vec2f>;  // relief, marker
@group(0) @binding(2) var<storage, read> state: array<vec4f>;  // h, hu, hv, unused
// Per face: mass, normal momentum seen by the lower cell, normal momentum seen
// by the upper cell, tangential momentum. Entry i is the face below cell i.
@group(0) @binding(3) var<storage, read_write> fluxX: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> fluxY: array<vec4f>;
@group(0) @binding(5) var<storage, read> activeTiles: array<u32>;

// h, surface height, u, v
fn prim(x: i32, y: i32) -> vec4f {
  let size = vec2i(P.size);
  let c = clamp(vec2i(x, y), vec2i(0), size - 1);
  let i = c.y * size.x + c.x;
  let s = state[i];
  let bed = cells[i].x + tiltHeight(P, c);
  return vec4f(s.x, s.x + bed, velocityOf(s));
}

// Change across cell c, given its neighbours.
fn cellSlope(l: vec4f, c: vec4f, r: vec4f) -> vec4f {
  if (min(c.x, min(l.x, r.x)) < SHORE) { return vec4f(0.0); }
  let a = c - l;
  let b = r - c;
  let mc = min(min(2.0 * abs(a), 2.0 * abs(b)), 0.5 * abs(a + b));
  return select(vec4f(0.0), sign(a) * mc, a * b > vec4f(0.0));
}

// Moves a face value half a time step ahead, given the change across its cell.
fn halfStep(face: vec4f, cell: vec4f, change: vec4f) -> vec4f {
  let k = 0.5 * P.dt / P.dx;
  let dh = -k * (cell.z * change.x + cell.x * change.z);
  let du = -k * (cell.z * change.z + GRAVITY * change.y);
  let dv = -k * cell.z * change.w;
  return face + vec4f(vec2f(max(dh, -0.5 * face.x)), du, dv);
}

fn faceFlux(ll: vec4f, l: vec4f, r: vec4f, rr: vec4f) -> vec4f {
  let slopeL = cellSlope(ll, l, r);
  let slopeR = cellSlope(l, r, rr);
  let L = halfStep(l + 0.5 * slopeL, l, slopeL);
  let R = halfStep(r - 0.5 * slopeR, r, slopeR);
  let bedFace = max(L.y - L.x, R.y - R.x);
  let hl = max(0.0, L.y - bedFace);
  let hr = max(0.0, R.y - bedFace);
  let balanceL = 0.5 * GRAVITY * (L.x * L.x - hl * hl);
  let balanceR = 0.5 * GRAVITY * (R.x * R.x - hr * hr);
  if (hl < DRY && hr < DRY) {
    return vec4f(0.0, balanceL, balanceR, 0.0);
  }

  let cl = sqrt(GRAVITY * hl);
  let cr = sqrt(GRAVITY * hr);
  var sl = min(L.z - cl, R.z - cr);
  var sr = max(L.z + cl, R.z + cr);
  if (hl < DRY) { sl = R.z - 2.0 * cr; }
  if (hr < DRY) { sr = L.z + 2.0 * cl; }
  sl = min(sl, 0.0);
  sr = max(sr, 0.0);

  let ql = vec2f(hl, hl * L.z);
  let qr = vec2f(hr, hr * R.z);
  let fl = vec2f(ql.y, ql.y * L.z + 0.5 * GRAVITY * hl * hl);
  let fr = vec2f(qr.y, qr.y * R.z + 0.5 * GRAVITY * hr * hr);
  let f = (sr * fl - sl * fr + sl * sr * (qr - ql)) / max(sr - sl, 1e-6);
  // Upwinding the tangential velocity keeps shear layers, and so eddies, sharp.
  let tangential = f.x * select(R.w, L.w, f.x > 0.0);
  return vec4f(f.x, f.y + balanceL, f.y + balanceR, tangential);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_id) local: vec3u) {
  let id = tileCell(activeTiles[group.x], local.xy);
  let size = vec2u(P.size);
  if (any(id >= size)) { return; }
  let x = i32(id.x);
  let y = i32(id.y);
  let i = id.y * size.x + id.x;
  let left = select(i - 1u, i, id.x == 0u);
  let below = select(i - size.x, i, id.y == 0u);
  if (max(state[i].x, max(state[left].x, state[below].x)) < DRY) {
    fluxX[i] = vec4f(0.0);
    fluxY[i] = vec4f(0.0);
    return;
  }
  let c = prim(x, y);
  // Domain edge faces are solid walls and handled in update.wgsl.
  fluxX[i] = faceFlux(prim(x - 2, y), prim(x - 1, y), c, prim(x + 1, y));
  fluxY[i] = faceFlux(prim(x, y - 2).xywz, prim(x, y - 1).xywz, c.xywz, prim(x, y + 1).xywz);
}
`,O=`// Once per frame: lists the 8 x 8 cell tiles that hold water or touch one that
// does, so the solver can skip dry land. Water moves less than one tile per
// frame (see MAX_STEPS_PER_FRAME), so the list stays valid for all steps.
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> cells: array<vec2f>;
@group(0) @binding(2) var<storage, read> stateA: array<vec4f>;
@group(0) @binding(3) var<storage, read> stateB: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> wetTiles: array<u32>;
@group(0) @binding(5) var<storage, read_write> activeTiles: array<u32>;
@group(0) @binding(6) var<storage, read_write> dispatchSize: array<atomic<u32>, 3>;

var<workgroup> anyWet: atomic<u32>;

fn tileCount() -> vec2i {
  return (vec2i(P.size) + 7) / 8;
}

@compute @workgroup_size(8, 8)
fn mark(
  @builtin(global_invocation_id) id: vec3u,
  @builtin(workgroup_id) tile: vec3u,
  @builtin(local_invocation_index) local: u32,
) {
  let size = vec2u(P.size);
  if (all(id.xy < size)) {
    let i = id.y * size.x + id.x;
    // Both states count: a tile may only rest once neither holds water.
    if (max(stateA[i].x, stateB[i].x) >= DRY || cells[i].y > 0.5) {
      atomicStore(&anyWet, 1u);
    }
  }
  workgroupBarrier();
  if (local == 0u) {
    wetTiles[tile.y * u32(tileCount().x) + tile.x] = atomicLoad(&anyWet);
  }
}

@compute @workgroup_size(8, 8)
fn collect(@builtin(global_invocation_id) id: vec3u) {
  let count = tileCount();
  let tile = vec2i(id.xy);
  if (any(tile >= count)) { return; }
  var wet = 0u;
  for (var y = max(tile.y - 1, 0); y <= min(tile.y + 1, count.y - 1); y++) {
    for (var x = max(tile.x - 1, 0); x <= min(tile.x + 1, count.x - 1); x++) {
      wet |= wetTiles[y * count.x + x];
    }
  }
  if (wet != 0u) {
    activeTiles[atomicAdd(&dispatchSize[0], 1u)] = id.x | (id.y << 16u);
  }
}
`,k=`// Applies the fluxes, then friction, inflow and outflow.
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> cells: array<vec2f>;
@group(0) @binding(2) var<storage, read> state: array<vec4f>;
@group(0) @binding(3) var<storage, read> fluxX: array<vec4f>;
@group(0) @binding(4) var<storage, read> fluxY: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> result: array<vec4f>;
@group(0) @binding(6) var<storage, read> activeTiles: array<u32>;

const MAX_SPEED = 7.0;

struct Cell { h: f32, bed: f32, vel: vec2f }

fn load(x: i32, y: i32) -> Cell {
  let size = vec2i(P.size);
  let c = clamp(vec2i(x, y), vec2i(0), size - 1);
  let i = c.y * size.x + c.x;
  let s = state[i];
  return Cell(s.x, cells[i].x + tiltHeight(P, c), velocityOf(s));
}

fn limited(a: f32, b: f32) -> f32 {
  if (a * b <= 0.0) { return 0.0; }
  return sign(a) * min(min(2.0 * abs(a), 2.0 * abs(b)), 0.5 * abs(a + b));
}

// Bed difference across the cell, reconstructed exactly like in flux.wgsl.
fn bedStep(l: Cell, c: Cell, r: Cell) -> f32 {
  if (min(c.h, min(l.h, r.h)) < SHORE) { return 0.0; }
  let eta = c.h + c.bed;
  return limited(eta - l.h - l.bed, r.h + r.bed - eta) - limited(c.h - l.h, r.h - c.h);
}

fn viscousPull(c: Cell, o: Cell) -> vec2f {
  return select(vec2f(0.0), o.vel - c.vel, o.h > 0.01);
}

fn advance(id: vec2u) -> vec4f {
  let size = vec2u(P.size);
  let i = id.y * size.x + id.x;
  let x = i32(id.x);
  let y = i32(id.y);
  let c = load(x, y);
  let l = load(x - 1, y);
  let r = load(x + 1, y);
  let d = load(x, y - 1);
  let u = load(x, y + 1);

  let p = 0.5 * GRAVITY * c.h * c.h;
  let wall = vec4f(0.0, p, p, 0.0);
  var fl = wall; var fr = wall; var fd = wall; var fu = wall;
  if (id.x > 0u) { fl = fluxX[i]; }
  if (id.x + 1u < size.x) { fr = fluxX[i + 1u]; }
  if (id.y > 0u) { fd = fluxY[i]; }
  if (id.y + 1u < size.y) { fu = fluxY[i + size.x]; }

  var rate = vec3f(
    fl.x - fr.x + fd.x - fu.x,
    fl.z - fr.y + fd.w - fu.w,
    fl.w - fr.w + fd.z - fu.y,
  );
  rate -= vec3f(0.0, GRAVITY * c.h * vec2f(bedStep(l, c, r), bedStep(d, c, u)));
  if (c.h > 0.01) {
    let pull = viscousPull(c, l) + viscousPull(c, r) + viscousPull(c, d) + viscousPull(c, u);
    rate += vec3f(0.0, P.viscosity * c.h * pull / P.dx);
  }
  return vec4f(state[i].xyz + rate * P.dt / P.dx, 0.0);
}

fn sanitize(s: vec4f) -> vec4f {
  let h = clamp(s.x, 0.0, 50.0);
  if (h < DRY) { return vec4f(h, 0.0, 0.0, 0.0); }
  let speed = length(s.yz) / h;
  return vec4f(h, s.yz * min(1.0, MAX_SPEED / max(speed, 1e-6)), 0.0);
}

// The boat drags water along, its propeller throws it back and its landing
// pushes it aside. That is all it takes to get bow waves and a wake.
fn boatForces(s: vec4f, id: vec2u) -> vec4f {
  if (P.boatState.x < 0.5 || P.boatMotion.w > 0.0 || s.x < 0.01) { return s; }
  let q = boatLocal(P, (vec2f(id) + 0.5) * P.dx);
  if (dot(q, q) > 9.0) { return s; }
  let ahead = P.boat.zw;
  var momentum = s.yz;
  let inside = 1.0 - smoothstep(-0.2, 0.1, hullDistance(q));
  momentum = mix(momentum, s.x * P.boatMotion.xy, inside * (1.0 - exp(-5.0 * P.dt)));
  let wash = exp(-6.0 * dot(q - vec2f(-1.6, 0.0), q - vec2f(-1.6, 0.0)));
  momentum -= s.x * ahead * P.boatMotion.z * wash * 7.0 * P.dt;
  let r = length(q);
  let away = (ahead * q.x + vec2f(-ahead.y, ahead.x) * q.y) / max(r, 0.1);
  momentum += s.x * away * P.boatState.y * 16.0 * P.dt * (1.0 - smoothstep(1.0, 2.0, r));
  return vec4f(s.x, momentum, 0.0);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_id) local: vec3u) {
  let id = tileCell(activeTiles[group.x], local.xy);
  let size = vec2u(P.size);
  let last = size.x * size.y - 1u;
  if (any(id >= size)) { return; }
  let i = id.y * size.x + id.x;
  let marker = cells[i].y;

  var s = state[i];
  let incoming = fluxX[i].x + fluxY[i].x
    - select(fluxX[min(i + 1u, last)].x, 0.0, id.x + 1u == size.x)
    - select(fluxY[min(i + size.x, last)].x, 0.0, id.y + 1u == size.y);
  if (s.x >= DRY || incoming != 0.0) {
    s = sanitize(advance(id));
    let depth = max(s.x, 0.01);
    let speed = length(velocityOf(s));
    let drag = GRAVITY * P.roughness * P.roughness * speed / pow(depth, 4.0 / 3.0);
    s = boatForces(vec4f(s.x, s.yz / (1.0 + P.dt * drag), 0.0), id);
  }
  if (marker > 0.5) { s.x += P.inflowRate * P.dt; }
  if (marker < -0.5 && s.x > 0.0) {
    let level = s.x + cells[i].x + tiltHeight(P, vec2i(id));
    let excess = clamp(level - P.outflowLevel, 0.0, s.x);
    let removed = min(excess * (1.0 - exp(-10.0 * P.dt)), P.outflowRate * P.dt);
    s *= 1.0 - removed / s.x;
  }
  result[i] = s;
}
`,A=`// Once per frame: turns the simulation state into filterable textures and
// moves foam and dye along with the flow.
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> cells: array<vec2f>;
@group(0) @binding(2) var<storage, read> state: array<vec4f>;
@group(0) @binding(3) var tracerIn: texture_2d<f32>;
@group(0) @binding(4) var linearSampler: sampler;
@group(0) @binding(5) var waterOut: texture_storage_2d<rgba16float, write>;   // h, u, v, relief
@group(0) @binding(6) var slopeOut: texture_storage_2d<rgba16float, write>;   // water slope, ground slope
@group(0) @binding(7) var tracerOut: texture_storage_2d<rgba16float, write>;  // foam, dye, wetness, marker

fn index(c: vec2i) -> i32 {
  let size = vec2i(P.size);
  let q = clamp(c, vec2i(0), size - 1);
  return q.y * size.x + q.x;
}

fn segmentDistance(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let ab = b - a;
  let t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
  return distance(p, a + t * ab);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= vec2u(P.size))) { return; }
  let c = vec2i(id.xy);
  let i = index(c);
  let s = state[i];
  let cell = cells[i];
  let vel = velocityOf(s);
  let level = s.x + cell.x;

  var offsets = array<vec2i, 4>(vec2i(-1, 0), vec2i(1, 0), vec2i(0, -1), vec2i(0, 1));
  var levels: array<f32, 4>;
  var ground: array<f32, 4>;
  var vels: array<vec2f, 4>;
  for (var k = 0; k < 4; k++) {
    let j = index(c + offsets[k]);
    ground[k] = cells[j].x;
    levels[k] = select(level, state[j].x + cells[j].x, state[j].x > 0.005);
    vels[k] = select(vel, velocityOf(state[j]), state[j].x > 0.02);
  }
  let scale = 0.5 / P.dx;
  let waterSlope = vec2f(levels[1] - levels[0], levels[3] - levels[2]) * scale;
  let groundSlope = vec2f(ground[1] - ground[0], ground[3] - ground[2]) * scale;
  let divergence = (vels[1].x - vels[0].x + vels[3].y - vels[2].y) * scale;
  let curl = (vels[1].y - vels[0].y - vels[3].x + vels[2].x) * scale;

  // Foam and dye are carried backwards along the velocity.
  let origin = (vec2f(c) + 0.5 - vel * P.frameDt / P.dx) / P.size;
  let carried = textureSampleLevel(tracerIn, linearSampler, origin, 0.0);
  let wetness = textureLoad(tracerIn, c, 0).z;

  let speed = length(vel);
  let breaking = smoothstep(1.2, 5.0, -divergence)
    + 0.4 * smoothstep(0.35, 0.9, length(waterSlope))
    + 0.2 * smoothstep(3.0, 9.0, abs(curl)) * smoothstep(0.5, 1.5, speed);
  let deepEnough = smoothstep(0.02, 0.08, s.x);
  var foam = carried.x * exp(-1.1 * P.frameDt) + breaking * smoothstep(0.3, 1.2, speed) * 2.5 * P.frameDt;
  var dye = carried.y * exp(-0.03 * P.frameDt);
  if (P.brushRadius > 0.0) {
    let d = segmentDistance(vec2f(c), P.brush.xy, P.brush.zw);
    dye = max(dye, 1.0 - smoothstep(0.5 * P.brushRadius, P.brushRadius, d));
  }
  if (P.boatState.x > 0.5 && P.boatMotion.w <= 0.0) {
    let q = boatLocal(P, (vec2f(c) + 0.5) * P.dx);
    let boatSpeed = length(P.boatMotion.xy - vel);
    let behind = q - vec2f(-1.55, 0.0);
    let wash = exp(-9.0 * dot(behind, behind)) * (0.9 * abs(P.boatMotion.z) + 0.15 * boatSpeed);
    let hull = hullDistance(q);
    let bowSpray = smoothstep(0.22, 0.0, abs(hull - 0.05)) * smoothstep(-0.2, 0.9, q.x)
      * smoothstep(1.0, 4.0, length(P.boatMotion.xy));
    let splash = P.boatState.y * smoothstep(0.6, 0.0, abs(length(q) - 1.3));
    foam += (6.0 * wash + 5.0 * bowSpray + 14.0 * splash) * P.frameDt;
  }
  foam = clamp(foam, 0.0, 1.0) * deepEnough;
  dye *= smoothstep(0.002, 0.01, s.x);
  let soaked = max(wetness * exp(-0.06 * P.frameDt), smoothstep(0.002, 0.01, s.x));

  textureStore(waterOut, c, vec4f(s.x, vel, cell.x));
  textureStore(slopeOut, c, vec4f(waterSlope, groundSlope));
  textureStore(tracerOut, c, vec4f(foam, dye, soaked, cell.y));
}
`,j=`@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var waterTex: texture_2d<f32>;
@group(0) @binding(3) var slopeTex: texture_2d<f32>;
@group(0) @binding(4) var tracerTex: texture_2d<f32>;

const SUN = vec3f(-0.52, 0.55, 0.65);

struct VertexOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f }

@vertex
fn vertexMain(@builtin(vertex_index) i: u32) -> VertexOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return VertexOut(vec4f(p * 2.0 - 1.0, 0.0, 1.0), p);
}

fn hash(p: vec2f) -> f32 {
  var q = fract(p * vec2f(0.1031, 0.1030));
  q += dot(q, q.yx + 33.33);
  return fract((q.x + q.y) * q.x);
}

// Value noise in x, its gradient in yz.
fn noise(p: vec2f) -> vec3f {
  let i = floor(p);
  let f = p - i;
  let w = f * f * (3.0 - 2.0 * f);
  let dw = 6.0 * f * (1.0 - f);
  let a = hash(i);
  let b = hash(i + vec2f(1.0, 0.0));
  let c = hash(i + vec2f(0.0, 1.0));
  let d = hash(i + vec2f(1.0, 1.0));
  let k = a - b - c + d;
  return vec3f(
    a + (b - a) * w.x + (c - a) * w.y + k * w.x * w.y,
    dw * vec2f(b - a + k * w.y, c - a + k * w.x),
  );
}

fn fbm(p: vec2f) -> f32 {
  return 0.5 * noise(p).x + 0.3 * noise(p * 2.1 + 7.0).x + 0.2 * noise(p * 4.3 + 19.0).x;
}

fn ripples(p: vec2f) -> vec3f {
  let a = noise(p * 1.6);
  let b = noise(p.yx * 3.7 + 11.0);
  let c = noise(p * 8.1 + 5.0);
  return vec3f(0.45 * a.x + 0.33 * b.x + 0.22 * c.x, a.yz * 0.5 + b.zy * 0.5 + c.yz * 0.45);
}

// Ripple pattern dragged along by the flow. Two copies cross-fade so neither
// is ever stretched for long.
fn flowingRipples(p: vec2f, vel: vec2f) -> vec3f {
  let period = 1.6;
  let t = P.time / period + 0.35 * noise(p * 0.25).x;
  let phaseA = fract(t);
  let phaseB = fract(t + 0.5);
  let a = ripples(p - vel * phaseA * period + 17.0 * floor(t));
  let b = ripples(p - vel * phaseB * period + 17.0 * floor(t + 0.5) + 43.0);
  return mix(a, b, abs(1.0 - 2.0 * phaseA));
}

fn groundColor(relief: f32, slope: vec2f, p: vec2f, wetness: f32) -> vec3f {
  let coarse = fbm(p * 0.35);
  // Two turned octaves, so no grid shows when zoomed in.
  let turnA = mat2x2f(0.8, 0.6, -0.6, 0.8);
  let turnB = mat2x2f(0.28, 0.96, -0.96, 0.28);
  let fineA = noise(turnA * p * 5.0);
  let fineB = noise(turnB * p * 13.0);
  let fine = vec3f(0.55 * fineA.x + 0.45 * fineB.x, 0.55 * fineA.yz * turnA + 0.45 * fineB.yz * turnB);
  let grains = noise(turnA * p * 23.0).x;
  let grass = mix(vec3f(0.10, 0.16, 0.045), vec3f(0.23, 0.27, 0.09), coarse) * (0.7 + 0.6 * fine.x);
  let soil = mix(vec3f(0.27, 0.19, 0.11), vec3f(0.42, 0.32, 0.20), coarse) * (0.8 + 0.4 * fine.x);
  let gravel = mix(vec3f(0.30, 0.27, 0.22), vec3f(0.52, 0.47, 0.38), grains) * (0.75 + 0.5 * fine.x);
  let stone = mix(vec3f(0.26, 0.26, 0.27), vec3f(0.46, 0.45, 0.43), fbm(p * 1.3));
  let edge = relief + 0.12 * (coarse - 0.5);
  var color = mix(gravel, soil, smoothstep(-0.55, -0.2, edge));
  color = mix(color, grass, smoothstep(-0.13, -0.03, edge));
  color = mix(color, stone, smoothstep(0.12, 0.3, edge));
  color *= mix(1.0, 0.5, wetness);

  let normal = normalize(vec3f(-slope - 0.12 * fine.yz, 1.0));
  let sun = max(dot(normal, normalize(SUN)), 0.0);
  return color * (vec3f(0.30, 0.36, 0.45) + sun * vec3f(1.65, 1.5, 1.25));
}

// Marches towards the sun over the relief.
fn shadow(uv: vec2f, height: f32) -> f32 {
  let sun = normalize(SUN);
  let size = P.size * P.dx;
  var lit = 1.0;
  for (var k = 1; k <= 10; k++) {
    let t = 0.28 * f32(k);
    let blocker = textureSampleLevel(waterTex, linearSampler, uv + sun.xy * t / size, 0.0).w;
    lit = min(lit, 1.0 - smoothstep(0.0, 0.25, blocker - height - sun.z * t));
  }
  return mix(0.4, 1.0, lit);
}

fn skyColor(d: vec3f) -> vec3f {
  let up = clamp(d.z, 0.0, 1.0);
  return mix(vec3f(0.75, 0.82, 0.88), vec3f(0.16, 0.34, 0.62), pow(up, 0.7));
}

// Single-hue ramp, dark = low, light = high.
fn ramp(t: f32) -> vec3f {
  let low = vec3f(0.055, 0.15, 0.30);
  let mid = vec3f(0.145, 0.49, 0.88);
  let high = vec3f(0.80, 0.89, 0.99);
  return mix(mix(low, mid, smoothstep(0.0, 0.5, t)), high, smoothstep(0.5, 1.0, t));
}

@fragment
fn fragmentMain(in: VertexOut) -> @location(0) vec4f {
  let uv = P.camera.xy + (in.uv - 0.5) * P.camera.z;
  let water = textureSampleLevel(waterTex, linearSampler, uv, 0.0);
  let slopes = textureSampleLevel(slopeTex, linearSampler, uv, 0.0);
  let tracer = textureSampleLevel(tracerTex, linearSampler, uv, 0.0);
  let size = P.size * P.dx;
  let p = uv * size;
  let pixel = length(dpdx(p));
  let h = water.x;
  let vel = water.yz;
  let speed = length(vel);
  let coverage = smoothstep(0.008, 0.035, h);
  let lit = shadow(uv, water.w + h);

  if (P.viewMode > 0.5) {
    let value = select(speed / 4.0, h / 1.5, P.viewMode < 1.5);
    let normal = normalize(vec3f(-slopes.zw, 1.0));
    let plain = vec3f(0.17) * (0.5 + 0.8 * max(dot(normal, normalize(SUN)), 0.0)) + 0.05 * clamp(water.w, 0.0, 1.0);
    return vec4f(drawBoat(mix(plain, ramp(clamp(value, 0.0, 1.0)), coverage), p, pixel), 1.0);
  }

  var color: vec3f;
  let detail = flowingRipples(p, vel);
  let agitation = 0.025 + 0.11 * smoothstep(0.1, 2.5, speed);
  let slope = slopes.xy * 1.6 + detail.yz * agitation;
  let normal = normalize(vec3f(-slope, 1.0));

  // The bottom, seen through a bent surface.
  let bentUv = uv - slope * min(h, 1.0) * 0.45 / size * coverage;
  let bottom = textureSampleLevel(waterTex, linearSampler, bentUv, 0.0);
  let bottomSlope = textureSampleLevel(slopeTex, linearSampler, bentUv, 0.0).zw;
  color = groundColor(bottom.w, bottomSlope, bentUv * size, tracer.z) * lit;

  if (coverage > 0.0) {
    let caustic = pow(1.0 - abs(2.0 * detail.x - 1.0), 5.0);
    color *= 1.0 + 0.7 * caustic * smoothstep(0.03, 0.2, h) * exp(-1.5 * h);
    let transmitted = exp(-h * vec3f(3.4, 1.35, 1.1));
    let scattered = vec3f(0.035, 0.17, 0.20) * (0.55 + 0.45 * lit);
    var body = color * transmitted + scattered * (1.0 - transmitted);

    let dye = clamp(tracer.y, 0.0, 1.0) * (1.0 - exp(-7.0 * h));
    body = mix(body, vec3f(0.80, 0.07, 0.16) * (0.5 + 0.5 * lit), 0.88 * dye);

    let view = vec3f(0.0, 0.0, 1.0);
    let reflected = reflect(-view, normal);
    let fresnel = 0.05 + 0.95 * pow(1.0 - normal.z, 3.0);
    body = mix(body, skyColor(reflected), clamp(fresnel + 0.05, 0.0, 0.6));
    let halfway = normalize(normalize(SUN) + view);
    let glint = pow(max(dot(normalize(vec3f(-slope * 2.2, 1.0)), halfway), 0.0), 160.0);
    body += vec3f(1.0, 0.95, 0.85) * glint * 0.9 * lit;

    // Thin foam breaks up into lace along the ripple pattern.
    let lace = 1.0 - abs(2.0 * detail.x - 1.0);
    let foamPattern = smoothstep(0.95 - 0.8 * tracer.x, 1.25 - 0.6 * tracer.x, 0.75 * lace + 0.3 * detail.x);
    let foam = foamPattern * smoothstep(0.02, 0.4, tracer.x);
    body = mix(body, vec3f(0.86, 0.90, 0.91) * (0.55 + 0.45 * lit), 0.85 * foam);
    color = mix(color, body, coverage);
  }

  // Outline of the inflow (blue) and outflow (orange) areas.
  let outline = 1.0 - smoothstep(0.15, 0.45, abs(abs(tracer.w) - 0.5));
  let markerColor = select(vec3f(0.9, 0.25, 0.04), vec3f(0.10, 0.45, 1.0), tracer.w > 0.0);
  color = mix(color, markerColor, 0.85 * outline);

  color = drawBoat(color, p, pixel);

  // Tone mapping and display gamma.
  color = color * (1.0 + color * 0.12) / (1.0 + color * 0.55);
  color = pow(max(color, vec3f(0.0)), vec3f(1.0 / 2.0));
  return vec4f(color + (hash(in.pos.xy) - 0.5) / 255.0, 1.0);
}
`,M=`// Draws the boat on top of an already lit scene colour. \`p\` is in metres.

fn over(base: vec3f, color: vec3f, distance: f32, blur: f32) -> vec3f {
  return mix(base, color, 1.0 - smoothstep(-blur, blur, distance));
}

fn boxDistance(p: vec2f, half: vec2f) -> f32 {
  let d = abs(p) - half;
  return max(d.x, d.y);
}

fn drawBoat(scene: vec3f, p: vec2f, pixel: f32) -> vec3f {
  if (P.boatState.x < 0.5) { return scene; }
  let altitude = P.boatMotion.w;
  let centre = P.boat.xy * P.dx;
  if (distance(p, centre) > 8.0) { return scene; }
  let sun = normalize(SUN);

  // The shadow moves away from the boat the higher it is.
  let shadowAt = p + sun.xy / sun.z * (altitude + 0.22);
  let shadowDistance = hullDistance(boatLocal(P, shadowAt));
  var color = over(scene, scene * 0.42, shadowDistance, 0.06 + 0.1 * altitude);

  let size = 1.0 + 0.16 * altitude; // nearer to the viewer while falling
  let q = boatLocal(P, p) / size;
  let hull = hullDistance(q);
  let blur = 0.75 * pixel / size;
  if (hull > 0.5) { return color; }

  // Outboard motor, turned by the rudder.
  let angle = -0.5 * P.boatState.z;
  let m = q - vec2f(-1.2, 0.0);
  let motor = vec2f(m.x * cos(angle) + m.y * sin(angle), m.y * cos(angle) - m.x * sin(angle));
  let motorColor = vec3f(0.05, 0.055, 0.06) + 0.10 * smoothstep(0.05, -0.05, abs(motor.y + 0.02) - 0.03);

  let sunLocal = vec2f(dot(sun.xy, P.boat.zw), dot(sun.xy, vec2f(-P.boat.w, P.boat.z)));
  let rimColor = vec3f(0.92, 0.90, 0.84) * (0.85 + 0.5 * dot(normalize(q + vec2f(1e-4)), sunLocal));
  color = over(color, vec3f(0.62, 0.05, 0.04), hull - 0.03, blur);
  color = over(color, rimColor, hull, blur);

  // Planked floor in the shade of the hull.
  let plank = smoothstep(0.0, 0.012 + blur, abs(fract(q.y / 0.13) - 0.5) * 0.13);
  let grain = noise(q * vec2f(5.0, 45.0)).x;
  let wood = mix(vec3f(0.30, 0.17, 0.075), vec3f(0.46, 0.28, 0.13), grain);
  let shade = 1.0 - 0.6 * smoothstep(-0.22, -0.06, hullDistance(q + sunLocal * 0.14));
  color = over(color, wood * mix(0.45, 1.0, plank) * shade, hull + 0.075, blur);

  // Bow deck and benches.
  let insideHull = hull + 0.075;
  color = over(color, vec3f(0.70, 0.10, 0.07) * (0.9 + 0.2 * grain), max(insideHull, 0.62 - q.x), blur);
  let bench = vec3f(0.66, 0.44, 0.23) * (0.85 + 0.3 * grain);
  color = over(color, color * 0.55, max(insideHull, boxDistance(q - vec2f(0.20, 0.0) + sunLocal * 0.05, vec2f(0.12, 0.6))), 0.03);
  color = over(color, bench, max(insideHull, boxDistance(q - vec2f(0.20, 0.0), vec2f(0.11, 0.6))), blur);
  color = over(color, bench, max(insideHull, boxDistance(q - vec2f(-0.72, 0.0), vec2f(0.13, 0.6))), blur);
  color = over(color, motorColor, boxDistance(motor - vec2f(-0.08, 0.0), vec2f(0.19, 0.11)) , blur);

  // Skipper in a life vest.
  let body = q - vec2f(-0.62, 0.0);
  color = over(color, color * 0.5, length((body + sunLocal * 0.12) * vec2f(1.3, 0.85)) - 0.2, 0.04);
  color = over(color, vec3f(0.95, 0.36, 0.04), length(body * vec2f(1.45, 0.85)) - 0.19, blur);
  let head = length(body - vec2f(0.03, 0.0)) - 0.105;
  color = over(color, vec3f(0.10, 0.16, 0.30) * (1.1 + 2.0 * dot(body, sunLocal)), head, blur);
  return color;
}
`,N=1e6,P=12,F=8,I=class e{device;context;terrain;readback=null;time=0;outflow=0;dt;params;cells;states;staging;dispatchSize;markPipeline;collectPipeline;fluxPipeline;updatePipeline;surfacePipeline;renderPipeline;markGroup;collectGroup;fluxGroups;updateGroups;surfaceGroups;renderGroups;current=0;tracer=0;pendingTime=0;added=0;wetOutflowCells=0;lastMeasure=null;readbackBusy=!1;generation=0;static async create(t,n){let r=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!r)throw Error(`WebGPU is not available in this browser.`);let i=await r.requestDevice(),a=t.getContext(`webgpu`);if(!a)throw Error(`Could not create a WebGPU canvas.`);let o=navigator.gpu.getPreferredCanvasFormat();return a.configure({device:i,format:o}),new e(i,a,o,n)}constructor(e,t,n,r){this.device=e,this.context=t,this.terrain=r;let{width:i,height:a,dx:o}=r;this.dt=o/30;let s=(t,n,r=0)=>e.createBuffer({label:t,size:i*a*n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|r});this.params=e.createBuffer({label:`params`,size:144,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.cells=s(`cells`,8),this.states=[0,1].map(e=>s(`state ${e}`,16,GPUBufferUsage.COPY_SRC));let c=s(`flux x`,16),l=s(`flux y`,16),u=Math.ceil(i/F)*Math.ceil(a/F),d=t=>e.createBuffer({label:t,size:u*4,usage:GPUBufferUsage.STORAGE}),f=d(`wet tiles`),p=d(`active tiles`);this.dispatchSize=e.createBuffer({label:`dispatch size`,size:12,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST}),this.staging=e.createBuffer({label:`readback`,size:i*a*16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});let m=t=>e.createTexture({label:t,size:[i,a],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}).createView(),h=m(`water`),g=m(`slopes`),_=[m(`tracer 0`),m(`tracer 1`)],v=e.createSampler({magFilter:`linear`,minFilter:`linear`}),y=(t,n)=>e.createShaderModule({label:t,code:`${E}
${n}`}),b=(t,n,r)=>e.createComputePipeline({label:t,layout:`auto`,compute:{module:n,entryPoint:r}}),x=y(`render`,`${j}
${M}`),S=y(`tiles`,O);this.markPipeline=b(`mark tiles`,S,`mark`),this.collectPipeline=b(`collect tiles`,S,`collect`),this.fluxPipeline=b(`flux`,y(`flux`,D),`main`),this.updatePipeline=b(`update`,y(`update`,k),`main`),this.surfacePipeline=b(`surface`,y(`surface`,A),`main`),this.renderPipeline=e.createRenderPipeline({label:`render`,layout:`auto`,vertex:{module:x,entryPoint:`vertexMain`},fragment:{module:x,entryPoint:`fragmentMain`,targets:[{format:n}]}});let C=(t,n)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(n).map(([e,t])=>({binding:Number(e),resource:t}))}),w=e=>({buffer:e}),T={0:w(this.params),1:w(this.cells)},N={3:w(c),4:w(l)},[P,I]=this.states;this.markGroup=C(this.markPipeline,{...T,2:w(P),3:w(I),4:w(f)}),this.collectGroup=C(this.collectPipeline,{0:w(this.params),4:w(f),5:w(p),6:w(this.dispatchSize)}),this.fluxGroups=this.states.map(e=>C(this.fluxPipeline,{...T,2:w(e),...N,5:w(p)})),this.updateGroups=[[P,I],[I,P]].map(([e,t])=>C(this.updatePipeline,{...T,2:w(e),...N,5:w(t),6:w(p)})),this.surfaceGroups=[P,I].map(e=>[0,1].map(t=>C(this.surfacePipeline,{...T,2:w(e),3:_[t],4:v,5:h,6:g,7:_[1-t]}))),this.renderGroups=_.map(e=>C(this.renderPipeline,{0:w(this.params),1:v,2:h,3:g,4:e}))}drain(){let e=this.device.createCommandEncoder();for(let t of this.states)e.clearBuffer(t);this.device.queue.submit([e.finish()]),this.added=0,this.outflow=0,this.wetOutflowCells=0,this.lastMeasure=null,this.generation++}frame(e,t,n,r,i){let{device:a,terrain:s}=this,{width:c,height:l,dx:u}=s;this.pendingTime+=e*t.speed;let d=Math.floor(this.pendingTime/this.dt);this.pendingTime-=d*this.dt,d=Math.min(d,P),this.time+=d*this.dt;let f=s.takeDirtyRows();if(f){let e=c*8;a.queue.writeBuffer(this.cells,f.from*e,s.data.buffer,f.from*e,(f.to-f.from)*e)}let p=s.inflowCells>0?t.discharge/(s.inflowCells*u*u):0;s.inflowCells>0&&(this.added+=t.discharge*d*this.dt);let{outflowMode:m}=t,{x:h,y:g}=s.outflowCentre,_=m===`level`?t.outflowLevel+o(s,t.tilt,h,g):-1e6,v=m===`max`?t.outflowMax/(Math.max(this.wetOutflowCells,1)*u*u):N,y=new Float32Array([c,l,this.dt,u,t.tilt.x,t.tilt.y,p,t.roughness,(r?.from.x??0)/u,(r?.from.y??0)/u,(r?.to.x??0)/u,(r?.to.y??0)/u,(r?.radius??0)/u,t.viscosity,d*this.dt,this.time,t.viewMode,_,v,0,(i?.position.x??0)/u,(i?.position.y??0)/u,Math.cos(i?.heading??0),Math.sin(i?.heading??0),i?.velocity.x??0,i?.velocity.y??0,i?.throttle??0,i?.altitude??0,+!!i,i&&i.splash>0?1:0,i?.steer??0,0,n.x,n.y,n.share,0]);a.queue.writeBuffer(this.params,0,y),a.queue.writeBuffer(this.dispatchSize,0,new Uint32Array([0,1,1]));let b=a.createCommandEncoder(),x=b.beginComputePass(),S=(e,t)=>{x.setPipeline(e),x.setBindGroup(0,t)},C=Math.ceil(c/F),w=Math.ceil(l/F);d>0&&(S(this.markPipeline,this.markGroup),x.dispatchWorkgroups(C,w),S(this.collectPipeline,this.collectGroup),x.dispatchWorkgroups(Math.ceil(C/F),Math.ceil(w/F)));for(let e=0;e<d;e++)S(this.fluxPipeline,this.fluxGroups[this.current]),x.dispatchWorkgroupsIndirect(this.dispatchSize,0),S(this.updatePipeline,this.updateGroups[this.current]),x.dispatchWorkgroupsIndirect(this.dispatchSize,0),this.current=1-this.current;S(this.surfacePipeline,this.surfaceGroups[this.current][this.tracer]),x.dispatchWorkgroups(C,w),this.tracer=1-this.tracer,x.end();let T=b.beginRenderPass({colorAttachments:[{view:this.context.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});return T.setPipeline(this.renderPipeline),T.setBindGroup(0,this.renderGroups[this.tracer]),T.draw(3),T.end(),a.queue.submit([b.finish()]),d*this.dt}flowAt(e){let{width:t,height:n,dx:r}=this.terrain,i=Math.min(t-1,Math.max(0,Math.floor(e.x/r))),a=(Math.min(n-1,Math.max(0,Math.floor(e.y/r)))*t+i)*4,o=this.readback?.[a]??0;return!this.readback||o<.05?{x:0,y:0}:{x:this.readback[a+1]/o,y:this.readback[a+2]/o}}async requestReadback(){if(this.readbackBusy)return;this.readbackBusy=!0;let{time:e,added:t,generation:n}=this;try{let r=this.device.createCommandEncoder();r.copyBufferToBuffer(this.states[this.current],0,this.staging,0,this.staging.size),this.device.queue.submit([r.finish()]),await this.staging.mapAsync(GPUMapMode.READ),this.readback??=new Float32Array(this.staging.size/4),this.readback.set(new Float32Array(this.staging.getMappedRange())),this.staging.unmap(),n===this.generation&&this.measure(e,t)}finally{this.readbackBusy=!1}}measure(e,t){let{terrain:n,readback:r}=this;if(!r)return;let i=0,a=0;for(let e=0;e<n.width*n.height;e++){let t=r[e*4];i+=t,t>.01&&n.data[e*2+1]<-.5&&a++}this.wetOutflowCells=a;let o=t-i*n.dx*n.dx,s=this.lastMeasure;if(!(s&&e<=s.time)){if(s){let t=(o-s.removed)/(e-s.time),n=1-Math.exp(-(e-s.time)/.7);this.outflow+=(Math.max(t,0)-this.outflow)*n}this.lastMeasure={time:e,removed:o}}}},L={carve:`Drag to dig a channel.`,raise:`Drag to place rock and walls.`,level:`Drag to restore flat ground and remove inflow or outflow.`,inflow:`Drag where water should enter.`,outflow:`Drag where water should leave.`,dye:`Drag over water to colour it.`,profile:`Draw a line along the stream to see its section.`,boat:`Click on the water to throw in the boat.`};function R(e){let t=document.getElementById(e);if(!t)throw Error(`Missing element #${e}`);return t}function z(e,t,n){let r=R(e),i=R(`${e}-value`),a=()=>{i.value=t(r.valueAsNumber),n(r.valueAsNumber)};r.addEventListener(`input`,a),a()}(async function(){let n=R(`water`),r=R(`overlay`),o=R(`stage`),s=R(`message`),c=new u(function(){let e=Number(new URLSearchParams(location.search).get(`n`));return[256,512,768,1024].includes(e)?e:512}()),l=d(c),f=await I.create(n,c);f.device.lost.then(e=>{s.textContent=`The graphics device was lost (${e.message}). Reload the page.`,s.hidden=!1}),f.device.addEventListener(`uncapturederror`,e=>{s.textContent=`Graphics error: ${e.error.message}`,s.hidden=!1});let m={discharge:0,tilt:{x:0,y:0},outflowMode:`free`,outflowLevel:0,outflowMax:0,roughness:0,viscosity:0,speed:1,viewMode:0},g=`carve`,_=!1,v=1,y=1,b=null,x=null,S=null,C=null,w={x:.5,y:.5,share:1},E=new Set;z(`brush-size`,e=>`${e.toFixed(1)} m`,e=>v=e/2),z(`brush-depth`,e=>`${e.toFixed(1)} m`,e=>y=e),z(`discharge`,e=>`${e.toFixed(1)} m³/s`,e=>m.discharge=e),z(`outflow-level`,e=>`${e.toFixed(2)} m`,e=>m.outflowLevel=e),z(`outflow-max`,e=>`${e.toFixed(1)} m³/s`,e=>m.outflowMax=e),z(`tilt-y`,e=>`${e.toFixed(1)} %`,e=>m.tilt.y=e/100),z(`tilt-x`,e=>`${e.toFixed(1)} %`,e=>m.tilt.x=e/100),z(`roughness`,e=>e.toFixed(3),e=>m.roughness=e),z(`viscosity`,e=>`${e.toFixed(2)} m²/s`,e=>m.viscosity=e),z(`speed`,e=>`${e.toFixed(2)}×`,e=>m.speed=e);let D=R(`profile-panel`),O=new h(R(`profile`),R(`profile-readout`)),k=e=>{l=e,D.hidden=e.length<2,A()},A=()=>{let e=i/a,t=Math.floor(Math.min(o.clientHeight,o.clientWidth/e)),s=Math.min(1280,Math.max(1,Math.round(t*window.devicePixelRatio)));for(let i of[n,r])i.style.width=`${t*e}px`,i.style.height=`${t}px`,i.height!==s&&(i.width=Math.round(s*e),i.height=s)};new ResizeObserver(A).observe(o);let j=e=>{let t=r.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,o=1-(e.clientY-t.top)/t.height;return{x:(w.x+(n-.5)*w.share)*i,y:(w.y+(o-.5)*w.share)*a}},M=()=>{C=null,E.clear(),R(`ride`).hidden=!0},N=e=>{let{depth:t}=p(c,f.readback,m.tilt,e);if(t<.2){R(`hint`).textContent=`Too shallow here. Click on deeper water.`;return}R(`hint`).textContent=L.boat;let n=f.flowAt(e);C=new T(e,Math.hypot(n.x,n.y)>.1?Math.atan2(n.y,n.x):0),E.clear(),R(`ride`).hidden=!1,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),_&&U()};R(`ride-end`).addEventListener(`click`,M);let P=e=>{let t=C?.3:1,n=1-Math.exp(-3.5*e);w.share*=(t/w.share)**n,Math.abs(w.share-t)<.001&&(w.share=t);let r=C?(C.position.x+C.velocity.x*.5)/i:.5,o=C?(C.position.y+C.velocity.y*.5)/a:.5,s=e=>Math.min(1-w.share/2,Math.max(w.share/2,e));w.x=s(w.x+(r-w.x)*n),w.y=s(w.y+(o-w.y)*n)},F=(t,n)=>{g===`dye`?S={from:S?.from??t,to:n,radius:v}:g===`profile`?e(l[l.length-1],n)>.3&&l.push(n):g!==`boat`&&c.stroke(g,t,n,v,y)};r.addEventListener(`pointerdown`,e=>{e.button===0&&(g===`boat`?N(j(e)):(r.setPointerCapture(e.pointerId),b=x=j(e),g===`profile`?l=[b]:g!==`dye`&&c.pushUndo(),F(b,b)))}),r.addEventListener(`pointermove`,e=>{for(let t of e.getCoalescedEvents?.()??[e])b=j(t),x&&=(F(x,b),b)});let B=()=>{x&&g===`profile`&&k(l),x=null};r.addEventListener(`pointerup`,B),r.addEventListener(`pointercancel`,B),r.addEventListener(`pointerleave`,()=>b=null);let V=e=>{B(),g=e,R(`hint`).textContent=L[e];for(let t of document.querySelectorAll(`input[name="tool"]`))t.checked=t.value===e};for(let e of document.querySelectorAll(`input[name="tool"]`))e.addEventListener(`change`,()=>V(e.value));V(`carve`);for(let e of document.querySelectorAll(`input[name="view"]`))e.addEventListener(`change`,()=>{m.viewMode=Number(e.value),R(`legend`).hidden=m.viewMode===0,R(`legend-max`).textContent=m.viewMode===1?`1.5 m deep`:`4 m/s`});for(let e of document.querySelectorAll(`input[name="outflow"]`))e.addEventListener(`change`,()=>{m.outflowMode=e.value,R(`outflow-level-row`).hidden=m.outflowMode!==`level`,R(`outflow-max-row`).hidden=m.outflowMode!==`max`});let H=R(`pause`),U=()=>{_=!_,H.textContent=_?`Resume`:`Pause`};H.addEventListener(`click`,U),R(`undo`).addEventListener(`click`,()=>c.undo()),R(`drain`).addEventListener(`click`,()=>{f.drain(),M()}),R(`clear`).addEventListener(`click`,()=>{c.pushUndo(),c.clear(),f.drain(),M(),k([])}),R(`example`).addEventListener(`click`,()=>{c.pushUndo(),k(d(c)),f.drain(),M()}),R(`save`).addEventListener(`click`,()=>{let e=URL.createObjectURL(new Blob([c.serialize()],{type:`application/json`})),t=document.createElement(`a`);t.href=e,t.download=`stream-map.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)});let W=R(`file`);R(`load`).addEventListener(`click`,()=>W.click()),W.addEventListener(`change`,async()=>{let e=W.files?.[0];if(W.value=``,e)try{let t=await e.text();c.pushUndo(),c.deserialize(t),f.drain(),M(),k([]),s.hidden=!0}catch(e){s.textContent=`Could not load the map: ${e instanceof Error?e.message:e}`,s.hidden=!1}}),R(`profile-close`).addEventListener(`click`,()=>k([])),window.addEventListener(`keydown`,e=>{C&&e.key.startsWith(`Arrow`)?(e.preventDefault(),E.add(e.key)):C&&e.key===`Escape`?M():(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`?(e.preventDefault(),c.undo()):e.code===`Space`&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),U())}),window.addEventListener(`keyup`,e=>E.delete(e.key)),window.addEventListener(`blur`,()=>E.clear());let G=(e,t)=>Number(E.has(e))-Number(E.has(t)),K=()=>{let e=r.getContext(`2d`),t=r.width/i/w.share,n=window.devicePixelRatio,o=e=>[r.width/2+(e.x-w.x*i)*t,r.height/2-(e.y-w.y*a)*t];if(e.clearRect(0,0,r.width,r.height),l.length>1){for(let[t,r]of[[`rgba(0,0,0,0.3)`,3],[`rgba(255,255,255,0.7)`,1.25]]){e.beginPath();for(let t of l)e.lineTo(...o(t));e.setLineDash([7*n,6*n]),e.strokeStyle=t,e.lineWidth=r*n,e.stroke()}e.setLineDash([])}O.hovered&&!D.hidden&&(e.beginPath(),e.arc(...o(O.hovered.position),6*n,0,Math.PI*2),e.fillStyle=`#338ced`,e.fill(),e.strokeStyle=`#fff`,e.lineWidth=2*n,e.stroke()),b&&(e.beginPath(),e.arc(...o(b),g===`profile`||g===`boat`?4*n:v*t,0,Math.PI*2),e.strokeStyle=`rgba(0,0,0,0.55)`,e.lineWidth=3*n,e.stroke(),e.strokeStyle=`#fff`,e.lineWidth=1.25*n,e.stroke())},q=R(`status`),J=performance.now(),Y=0,X=16,Z=n=>{let r=Math.min((n-J)/1e3,.1);X+=(Math.max(n-J,1)-X)*.05,J=n,x&&g===`dye`&&F(x,x),P(r);let i=f.frame(_?0:r,m,w,S,C),a={throttle:G(`ArrowUp`,`ArrowDown`),steer:G(`ArrowLeft`,`ArrowRight`)};if(C?.update(i,a,c,f.readback,m.tilt),S=null,n-Y>(C?40:80)){Y=n,f.requestReadback(),D.hidden||O.draw(function(n,r,i,a){let o=0;for(let t=1;t<a.length;t++)o+=e(a[t-1],a[t]);if(o===0)return[];let s=[],c=1,l=0;for(let u=0;u<=400;u++){let d=o*u/400,f=e(a[c-1],a[c]);for(;c<a.length-1&&d>l+f;)l+=f,c++,f=e(a[c-1],a[c]);let m=f>0?Math.min(1,(d-l)/f):0;s.push({along:d,...p(n,r,i,t(a[c-1],a[c],m))})}return s}(c,f.readback,m.tilt,l));let r=b&&p(c,f.readback,m.tilt,b);q.textContent=`${Math.round(1e3/X)} fps · outflow ${f.outflow.toFixed(1)} m³/s`+(C?` · boat ${C.speed.toFixed(1)} m/s`:``)+(r?` · depth ${r.depth.toFixed(2)} m · speed ${r.speed.toFixed(1)} m/s`:``)}K(),requestAnimationFrame(Z)};k(l),requestAnimationFrame(Z)})().catch(e=>{let t=R(`message`);t.textContent=`${e instanceof Error?e.message:e} Try a current Chrome or Chromium.`,t.hidden=!1});