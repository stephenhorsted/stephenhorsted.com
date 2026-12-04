(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
var D=window.EXH.series;
var C={W:480,H:300,D:600,SLOT:130,DOORW:150,DOORH:230,EYE:160,HANG:150,FR:1.27,PER:8,LW:360};
var SIZES={s:{r:{i:22.9,p:[29.7,21]},q:{i:20.3,p:[29.7,29.7]}},m:{r:{i:33,p:[42,29.7]},q:{i:30.5,p:[42,42]}},l:{r:{i:48.3,p:[59.4,42]},q:{i:30.5,p:[42,42]}}};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var qs=new URLSearchParams(location.search);
var st={g:qs.get("g")||D[0].slug,layout:qs.get("layout")==="long"?"long":"rooms",frame:qs.get("frame")==="white"?"white":"black",size:"m"};
if(!D.some(function(s){return s.slug===st.g}))st.g=D[0].slug;
var cam={x:0,z:-70,yaw:0,pitch:0},world=$("world"),stage=$("stage");
var works=[],arts=[],rooms=[],geo={W:C.W,D:C.D,long:false},cur=-1,busy=null,P=900;

function plane(parent,cls,cx,cy,cz,w,h,rx,ry,extra){
 var e=document.createElement("div");e.className="pl "+cls;
 e.style.width=w+"px";e.style.height=h+"px";
 e.style.transform="translate3d("+(cx-w/2)+"px,"+(cy-h/2)+"px,"+cz+"px) rotateY("+(ry||0)+"deg) rotateX("+(rx||0)+"deg)";
 if(extra)e.style.cssText+=extra;
 parent.appendChild(e);return e}
function wallBg(pools,w){
 var g=["linear-gradient(#dcdcd8 0,rgba(238,238,235,0) 110px)","linear-gradient(to top,#d4d4d0 0,#d4d4d0 8px,rgba(238,238,235,0) 8px)"];
 pools.forEach(function(x){g.push("radial-gradient(ellipse 130px 150px at "+x+"px 150px,rgba(255,255,255,.95),rgba(255,255,255,0))")});
 return "background-image:"+g.join(",")+";"}
function artDims(w){
 var sq=Math.abs(w.w-w.h)<w.w*0.04,s=SIZES[st.size][sq?"q":"r"],a=w.w/w.h,L=s.i;
 var iw=a>=1?L:L*a,ih=a>=1?L/a:L,pw=a>=1?s.p[0]:s.p[1],ph=a>=1?s.p[1]:s.p[0];
 if(sq){iw=ih=L;pw=ph=s.p[0]}
 return {iw:iw,ih:ih,pw:pw,ph:ph,ow:pw+2*C.FR,oh:ph+2*C.FR}}
var K=8;
function mkArt(wall,w,i,lx){
 var d=artDims(w),e=document.createElement("div");e.className="art";e.dataset.i=i;
 e.style.width=d.ow*K+"px";e.style.height=d.oh*K+"px";e.style.left=(lx-d.ow*K/2)+"px";e.style.top=(C.H-C.HANG-d.oh*K/2)+"px";
 e.style.transform="translateZ(1.5px) scale("+(1/K)+")";
 e.style.boxShadow="0 "+K+"px "+2*K+"px rgba(0,0,0,.4),"+2*K+"px "+7*K+"px "+16*K+"px rgba(0,0,0,.22)";
 if(wall.parentNode&&0){}
 e.setAttribute("role","button");e.setAttribute("aria-label",w.t+". "+w.d);
 var p=document.createElement("div");p.className="paper";p.style.cssText="left:"+C.FR*K+"px;top:"+C.FR*K+"px;width:"+d.pw*K+"px;height:"+d.ph*K+"px";
 var im=document.createElement("img");im.alt="";im.style.cssText="left:"+(d.pw-d.iw)/2*K+"px;top:"+(d.ph-d.ih)/2*K+"px;width:"+d.iw*K+"px;height:"+d.ih*K+"px";
 p.appendChild(im);e.appendChild(p);wall.appendChild(e);return {el:e,img:im,loaded:false,d:d,w:w}}

function build(){
 var S=D.find(function(s){return s.slug===st.g});works=S.works;
 world.innerHTML="";arts=[];rooms=[];cur=-1;
 var long=st.layout==="long",W=long?C.LW:C.W,n=works.length;
 var nr=long?1:Math.ceil(n/C.PER),per=Math.ceil(n/nr),Dp=long?n*C.SLOT+240:C.D,H=C.H;
 geo={W:W,D:Dp,long:long,nr:nr};
 world.classList.toggle("fw",st.frame==="white");
 var k,idx=0;
 for(k=0;k<nr;k++){
  var z0=-k*Dp,zb=z0-Dp,zc=z0-Dp/2,room=document.createElement("div");room.style.cssText="position:absolute;left:0;top:0;transform-style:preserve-3d";world.appendChild(room);
  var items=[];while(items.length<per&&idx<n){items.push(idx++)}
  var cL=long?items.length:Math.ceil(items.length/2),cR=long?0:Math.floor(items.length/2);
  var lx=[],rx=[],left=[],right=[],j;
  for(j=0;j<items.length;j++){var side=long?0:j%2,id=long?j:Math.floor(j/2),cnt=side?cR:cL,off=(id-(cnt-1)/2)*C.SLOT;
   if(side===0){var x=Dp/2+off;lx.push(x);left.push([items[j],x,zc-off])}else{var x2=Dp/2-off;rx.push(x2);right.push([items[j],x2,zc-off])}}
  plane(room,"floor",0,0,zc,W,Dp,90);
  plane(room,"ceil",0,-H,zc,W,Dp,-90);
  var wl=plane(room,"wall",-W/2,-H/2,zc,Dp,H,0,90,wallBg(lx));
  var wr=plane(room,"wall",W/2,-H/2,zc,Dp,H,0,-90,wallBg(rx));
  if(k===0)plane(room,"wall",0,-H/2,z0,W,H,0,180);
  var last=k===nr-1;
  if(!last){
   var sw=(W-C.DOORW)/2;
   var bl=plane(room,"wall",-(C.DOORW/2+sw/2),-H/2,zb,sw,H,0,0);
   plane(room,"wall",(C.DOORW/2+sw/2),-H/2,zb,sw,H,0,0);
   plane(room,"wall",0,-(C.DOORH+(H-C.DOORH)/2),zb,C.DOORW,H-C.DOORH,0,0);
   plane(room,"wall",-C.DOORW/2,-C.DOORH/2,zb-7,14,C.DOORH,0,90);
   plane(room,"wall",C.DOORW/2,-C.DOORH/2,zb-7,14,C.DOORH,0,-90);
   if(k===0&&!long){var t=document.createElement("div");t.className="wtxt";t.style.cssText="left:18px;top:70px;width:"+(sw-30)+"px";t.innerHTML=intro(S);bl.appendChild(t)}
  }else{
   var bw=plane(room,"wall",0,-H/2,zb,W,H,0,0);
   var t2=document.createElement("div");t2.className="wtxt";t2.style.cssText="left:0;right:0;top:110px;text-align:center";t2.innerHTML="<small>End of exhibition</small><p style='margin-top:10px'>Thank you for visiting.<br>Choose another gallery from the menu above.</p>";bw.appendChild(t2);
   if(long){var tr=document.createElement("div");tr.className="wtxt";tr.style.cssText="left:"+(Dp-300)+"px;top:60px;width:220px";tr.innerHTML=intro(S);wr.appendChild(tr)}
  }
  left.forEach(function(a){arts[a[0]]=Object.assign(mkArt(wl,works[a[0]],a[0],a[1]),{wx:-W/2,wz:a[2],room:k,face:-90})});
  right.forEach(function(a){arts[a[0]]=Object.assign(mkArt(wr,works[a[0]],a[0],a[1]),{wx:W/2,wz:a[2],room:k,face:90})});
  rooms.push({el:room,z0:z0,zb:zb,door:!last})
 }
 cam.x=0;cam.z=-70;cam.yaw=0;cam.pitch=0;
 $("hud").style.display="none";
 apply();tick(true)}
function intro(S){return "<small>Stephen Horsted</small><h1 style='margin-top:6px'>"+S.name+"</h1><p>"+S.intro+"</p><p>"+S.works.length+" photographs. Walk through, and click any print to see it close up.</p>"}

var still=null,sharp=false;
function unsharp(){if(!sharp)return;sharp=false;arts.forEach(function(x){x.el.style.willChange=""})}
function resharp(){still=null;sharp=true;arts.forEach(function(x){if(Math.abs(x.wz-cam.z)<700&&x.el.style.display!=="none")x.el.style.willChange="transform"})}
function apply(){unsharp();clearTimeout(still);still=setTimeout(resharp,220);
 world.style.transform="translateZ("+P+"px) rotateX("+cam.pitch+"deg) rotateY("+cam.yaw+"deg) translate3d("+(-cam.x)+"px,"+C.EYE+"px,"+(-cam.z)+"px)"}
function setP(){var w=stage.clientWidth,h=stage.clientHeight;P=Math.max(0.785*w,0.6*h);stage.style.perspective=P+"px";apply()}
window.addEventListener("resize",setP);

function constrain(nx,nz,oz){
 var m=geo.W/2-32;nx=Math.max(-m,Math.min(m,nx));
 var tot=geo.nr*geo.D;nz=Math.min(-30,Math.max(-tot+32,nz));
 for(var k=0;k<rooms.length;k++){var r=rooms[k];if(!r.door)continue;var zb=r.zb;
  if((oz>zb&&nz<=zb+26)||(oz<=zb&&nz>zb-26)){
   if(Math.abs(nx)>C.DOORW/2-22){nz=oz>zb?zb+26:zb-26}}}
 return [nx,nz]}
var keys={},pad={};
function step(dt){
 if(busy)return;var sp=(keys.Shift?2:1),f=0,s=0,t=0;
 if(keys.w||keys.ArrowUp||pad.f)f+=1;if(keys.s||keys.ArrowDown||pad.b)f-=1;
 if(keys.d)s+=1;if(keys.a)s-=1;
 if(keys.ArrowRight||keys.e||pad.r)t+=1;if(keys.ArrowLeft||keys.q||pad.l)t-=1;
 if(!f&&!s&&!t)return;
 cam.yaw+=t*85*dt;
 var yr=cam.yaw*Math.PI/180,fx=Math.sin(yr),fz=-Math.cos(yr),rx=Math.cos(yr),rz=Math.sin(yr),v=230*sp*dt;
 var c=constrain(cam.x+(fx*f+rx*s)*v,cam.z+(fz*f+rz*s)*v,cam.z);cam.x=c[0];cam.z=c[1];apply()}
document.addEventListener("keydown",function(e){
 if($("lb").classList.contains("open")){if(e.key==="Escape")closeLB();if(e.key==="ArrowRight")lbStep(1);if(e.key==="ArrowLeft")lbStep(-1);if(e.key==="+"||e.key==="=")zoomBy(1.3);if(e.key==="-")zoomBy(1/1.3);return}
 if(e.target&&/select|input/i.test(e.target.tagName))return;
 var k=e.key.length===1?e.key.toLowerCase():e.key;
 if(["w","a","s","d","q","e","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Shift"].indexOf(k)>=0){keys[k]=true;if(k.indexOf("Arrow")===0)e.preventDefault()}
 if(k==="n"||k===" "){e.preventDefault();stepArt(1)}if(k==="p")stepArt(-1);
 if(k==="Enter"&&cur>=0)openLB(cur)});
document.addEventListener("keyup",function(e){var k=e.key.length===1?e.key.toLowerCase():e.key;delete keys[k]});
window.addEventListener("blur",function(){keys={};pad={}});
Array.prototype.forEach.call(document.querySelectorAll("#pad button"),function(b){
 var k=b.dataset.k;function on(e){e.preventDefault();pad[k]=true}function off(){pad[k]=false}
 b.addEventListener("pointerdown",on);["pointerup","pointerleave","pointercancel"].forEach(function(n){b.addEventListener(n,off)})});

var drag=null;
stage.addEventListener("pointerdown",function(e){if(busy)return;drag={x:e.clientX,y:e.clientY,t:e.target,moved:0,id:e.pointerId};stage.classList.add("drag");try{stage.setPointerCapture(e.pointerId)}catch(_){}hideHelp()});
stage.addEventListener("pointermove",function(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;
 cam.yaw-=dx*0.18;cam.pitch=Math.max(-35,Math.min(35,cam.pitch+dy*0.15*-1));apply()});
function endDrag(e){if(!drag)return;var d=drag;drag=null;stage.classList.remove("drag");
 if(d.moved<8&&e.type==="pointerup"){var a=d.t.closest&&d.t.closest(".art");if(a)clickArt(+a.dataset.i)}}
stage.addEventListener("pointerup",endDrag);stage.addEventListener("pointercancel",endDrag);
stage.addEventListener("wheel",function(e){e.preventDefault();if(busy)return;var yr=cam.yaw*Math.PI/180,v=-e.deltaY*0.6,c=constrain(cam.x+Math.sin(yr)*v,cam.z-Math.cos(yr)*v,cam.z);cam.x=c[0];cam.z=c[1];apply()},{passive:false});
function hideHelp(){var h=$("help");if(h)h.style.opacity=0,setTimeout(function(){h.style.display="none"},900)}
setTimeout(hideHelp,9000);

function norm(a){a%=360;if(a>180)a-=360;if(a<-180)a+=360;return a}
function glideTo(i,after){
 var a=arts[i];if(!a)return;var d=a.d,dist=Math.max(135,1.75*Math.max(d.ow,d.oh)+55);
 var tx=a.wx>0?a.wx-dist:a.wx+dist,tz=a.wz,pts=[[cam.x,cam.z]];
 var r0=roomAt(cam.z),r1=a.room,dir=r1>r0?1:-1,k;
 for(k=r0;k!==r1;k+=dir){var zb=rooms[dir>0?k:k-1].zb;
  if(dir>0){pts.push([0,zb+80]);pts.push([0,zb-80])}else{pts.push([0,zb-80]);pts.push([0,zb+80])}}
 pts.push([tx,tz]);
 var yaws=[cam.yaw],j;for(j=1;j<pts.length-1;j++){yaws.push(Math.atan2(pts[j+1][0]-pts[j][0],-(pts[j+1][1]-pts[j][1]))*180/Math.PI)}
 yaws.push(a.face);
 for(j=1;j<yaws.length;j++){yaws[j]=yaws[j-1]+norm(yaws[j]-yaws[j-1])}
 var len=[0],tot=0;for(j=1;j<pts.length;j++){tot+=Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]);len.push(tot)}
 var dur=RM?1:Math.max(800,Math.min(3200,tot*4.2+400)),t0=performance.now(),p0=cam.pitch;
 busy=true;
 (function fr(now){var u=Math.min(1,(now-t0)/dur),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,s=e*tot,q=1;
  while(q<len.length-1&&len[q]<s)q++;
  var seg=(s-len[q-1])/Math.max(1e-6,len[q]-len[q-1]);seg=Math.max(0,Math.min(1,seg));
  cam.x=pts[q-1][0]+(pts[q][0]-pts[q-1][0])*seg;cam.z=pts[q-1][1]+(pts[q][1]-pts[q-1][1])*seg;
  cam.yaw=yaws[q-1]+(yaws[q]-yaws[q-1])*seg;cam.pitch=p0*(1-e);apply();
  if(u<1)requestAnimationFrame(fr);else{busy=null;cam.yaw=norm(cam.yaw);cur=i;tick(true);if(after)after()}})(t0)}
function roomAt(z){var k=Math.floor(-z/geo.D);return Math.max(0,Math.min(geo.nr-1,k))}
function clickArt(i){if(busy)return;var a=arts[i],dx=a.wx>0?a.wx-cam.x:cam.x-a.wx,near=Math.hypot(cam.x-a.wx,cam.z-a.wz)<Math.max(260,1.75*Math.max(a.d.ow,a.d.oh)+120)&&Math.abs(cam.z-a.wz)<120;
 if(cur===i&&near)openLB(i);else glideTo(i)}
function nearest(){var best=-1,bs=1e9,yr=cam.yaw*Math.PI/180,fx=Math.sin(yr),fz=-Math.cos(yr);
 arts.forEach(function(a,i){var dx=a.wx-cam.x,dz=a.wz-cam.z,dist=Math.hypot(dx,dz);if(dist>620)return;
  var ang=Math.acos(Math.max(-1,Math.min(1,(dx*fx+dz*fz)/Math.max(dist,1))));if(ang>0.7)return;
  var sc=ang*300+dist*0.5;if(sc<bs){bs=sc;best=i}});return best}
function stepArt(dir){if(busy)return;var i=cur;if(i<0)i=dir>0?-1:0;i=(i+dir+arts.length)%arts.length;glideTo(i)}
$("next").onclick=function(){stepArt(1)};$("prev").onclick=function(){stepArt(-1)};

var tickT=0;
function tick(force){
 var now=performance.now();if(!force&&now-tickT<120)return;tickT=now;
 arts.forEach(function(a){var dz=Math.abs(a.wz-cam.z),near=dz<1300;
  if(near&&!a.loaded){a.img.src=works[+a.el.dataset.i].src;a.loaded=true}
  var wk=works[+a.el.dataset.i];if(a.loaded&&!a.hiq&&wk.hi&&Math.hypot(a.wx-cam.x,a.wz-cam.z)<520){a.hiq=true;(function(a,u){var q=new Image();q.onload=function(){a.img.src=u};q.src=u})(a,wk.hi)}
  var disp=dz<2400?"":"none";if(a.el.style.display!==disp)a.el.style.display=disp});
 var rk=roomAt(cam.z);rooms.forEach(function(r,k){var disp=Math.abs(k-rk)<=1?"":"none";if(r.el.style.display!==disp)r.el.style.display=disp});
 var n=busy?-1:nearest(),h=$("hud");
 if(n>=0&&!busy){var w=works[n];h.innerHTML="<b>"+w.t+"</b><span>"+w.d+"</span>";h.style.display="block"}else if(!busy){h.style.display="none"}}
var last=performance.now();
(function loop(now){var dt=Math.min(.05,(now-last)/1000);last=now;step(dt);tick(false);requestAnimationFrame(loop)})(last);

var lb=$("lb"),lbv=$("lbv"),lbi=$("lbimg"),lz=1,lx=0,ly=0,li=0;
function lbApply(){lbi.style.transform="translate(-50%,-50%) translate("+lx+"px,"+ly+"px) scale("+lz+")";lbv.style.cursor=lz>1?"grab":"zoom-in"}
function openLB(i){li=i;var w=works[i];lz=1;lx=0;ly=0;lbi.src=w.src;lbi.alt=w.t+": "+w.d;if(w.hi){var hq=new Image();hq.onload=function(){if(li===i)lbi.src=w.hi};hq.src=w.hi}$("lbt").textContent=w.t;$("lbd").textContent=w.d;$("lbb").href=w.page+"#w"+w.idx;lb.classList.add("open");lbApply()}
function closeLB(){lb.classList.remove("open")}
function lbStep(d){openLB((li+d+works.length)%works.length)}
function zoomBy(f){lz=Math.max(1,Math.min(4,lz*f));if(lz===1){lx=0;ly=0}lbApply()}
$("lbx").onclick=closeLB;$("lbp").onclick=function(){lbStep(-1)};$("lbn").onclick=function(){lbStep(1)};$("lbz").onclick=function(){zoomBy(1.4)};$("lbm").onclick=function(){zoomBy(1/1.4)};
lbv.addEventListener("wheel",function(e){e.preventDefault();zoomBy(Math.exp(-e.deltaY*0.0018))},{passive:false});
lbv.addEventListener("dblclick",function(){lz=lz>1?1:2.5;lx=0;ly=0;lbApply()});
var ptrs={},pd0=0,pz0=1,ldrag=null;
lbv.addEventListener("pointerdown",function(e){ptrs[e.pointerId]=[e.clientX,e.clientY];var ids=Object.keys(ptrs);if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]];pd0=Math.hypot(a[0]-b[0],a[1]-b[1]);pz0=lz}else{ldrag={x:e.clientX,y:e.clientY,m:0}}});
lbv.addEventListener("pointermove",function(e){if(!ptrs[e.pointerId])return;ptrs[e.pointerId]=[e.clientX,e.clientY];var ids=Object.keys(ptrs);
 if(ids.length===2){var a=ptrs[ids[0]],b=ptrs[ids[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);lz=Math.max(1,Math.min(4,pz0*d/Math.max(pd0,1)));lbApply()}
 else if(ldrag&&lz>1){lx+=e.clientX-ldrag.x;ly+=e.clientY-ldrag.y;ldrag.x=e.clientX;ldrag.y=e.clientY;ldrag.m+=1;lbApply()}});
function lbUp(e){delete ptrs[e.pointerId];if(!Object.keys(ptrs).length)ldrag=null}
lbv.addEventListener("pointerup",lbUp);lbv.addEventListener("pointercancel",lbUp);
["contextmenu","dragstart"].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()})});

function seg(id,opts,key){var el=$(id);el.innerHTML="";opts.forEach(function(o){var b=document.createElement("button");b.className="btn";b.type="button";b.textContent=o[1];b.setAttribute("aria-pressed",st[key]===o[0]);b.onclick=function(){if(st[key]===o[0])return;st[key]=o[0];refreshSeg();if(key==="frame"){world.classList.toggle("fw",st.frame==="white")}else{var keep=cur;build();}};el.appendChild(b)});}
function refreshSeg(){seg("o-layout",[["rooms","Several rooms"],["long","One long gallery"]],"layout");seg("o-frame",[["black","Black"],["white","White"]],"frame");seg("o-size",[["s","Small (A4)"],["m","Medium (A3)"],["l","Large (A2)"]],"size")}
$("obtn").onclick=function(){var o=$("opts"),on=o.classList.toggle("open");$("obtn").setAttribute("aria-expanded",on)};
$("ser").innerHTML=D.map(function(s){return "<option value='"+s.slug+"'>"+s.name+"</option>"}).join("");
$("ser").value=st.g;
$("ser").onchange=function(){st.g=$("ser").value;setBack();build()};
function setBack(){var S=D.find(function(s){return s.slug===st.g});$("back").href=S.page;$("back2").href=S.page;document.title=S.name+" – Virtual Exhibition – Photography by Stephen Horsted"}
refreshSeg();setBack();setP();build();
})();
