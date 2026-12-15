/* Shows the chosen photograph as a print on white paper (same proportions as the Unframed Prints page),
   with an optional black or white frame. */
(function(){
var SZ={
 a4:{im:[228.6,152.4],pa:[297,210],l:"9 × 6 in image on A4 paper"},
 a3:{im:[330.2,215.9],pa:[420,297],l:"13 × 8.5 in image on A3 paper"},
 a2:{im:[482.6,317.5],pa:[594,420],l:"19 × 12.5 in image on A2 paper"},
 s297:{im:[203.2,203.2],pa:[297,297],sq:1,l:"8 × 8 in image on 297 × 297 mm paper"},
 s420:{im:[304.8,304.8],pa:[420,420],sq:1,l:"12 × 12 in image on 420 × 420 mm paper"}};
var FR=[["none","Unframed"],["black","Black frame"],["white","White frame"]];
var frame="none",last=null;
function $(id){return document.getElementById(id)}
function draw(){
 if(!last)return;var z=SZ[last.size];if(!z)return;
 var img=$("vi"),fw=$("pfw"),fr=$("pfr"),sh=$("psheet");if(!img||!fw||!fr||!sh)return;
 var im=z.im.slice(),pa=z.pa.slice();
 if(!z.sq&&img.naturalWidth&&img.naturalHeight>img.naturalWidth){im=[im[1],im[0]];pa=[pa[1],pa[0]]}
 var t=frame==="none"?0:0.019*Math.max(pa[0],pa[1]),TW=pa[0]+2*t,TH=pa[1]+2*t;
 fw.style.setProperty("--ar",(TW/TH).toFixed(4));
 fr.style.setProperty("--fp",(t/TW*100).toFixed(3)+"cqw");
 fr.className="fr "+frame;
 sh.style.aspectRatio=pa[0]+" / "+pa[1];
 img.style.width=(im[0]/pa[0]*100).toFixed(3)+"%";
 img.style.aspectRatio=im[0]+" / "+im[1];
 var c=$("pcap");if(c)c.textContent=z.l+(frame==="none"?"":" · frame shown for illustration only")+" · drawn in proportion";
 var b=document.querySelectorAll("#pframes button");for(var i=0;i<b.length;i++)b[i].setAttribute("aria-pressed",b[i].dataset.f===frame);
}
window.PrintView={
 init:function(){
  var el=$("pframes");if(!el||el.children.length)return;
  el.innerHTML=FR.map(function(f){return '<button type="button" data-f="'+f[0]+'">'+f[1]+'</button>'}).join("");
  el.onclick=function(e){var b=e.target.closest("button");if(b){frame=b.dataset.f;draw()}};
  draw();
 },
 render:function(o){
  last=o;var img=$("vi");if(img)img.onload=draw;
  draw();
 }
};
})();
