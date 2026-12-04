(function(){
const RECT=[{n:"A4",im:[228.6,152.4],pa:[297,210],l:"9 × 6 in image on A4 paper",p:60},{n:"A3",im:[330.2,215.9],pa:[420,297],l:"13 × 8.5 in image on A3 paper",p:120},{n:"A2",im:[482.6,317.5],pa:[594,420],l:"19 × 12.5 in image on A2 paper",p:175}];
const SQ=[{n:"297 mm",im:[203.2,203.2],pa:[297,297],l:"8 × 8 in image on 297 × 297 mm paper",p:120},{n:"420 mm",im:[304.8,304.8],pa:[420,420],l:"12 × 12 in image on 420 × 420 mm paper",p:175}];
const WALLS=[["White","#f2f1ee"],["Warm grey","#d6d0c7"],["Sage","#b7c3ae"],["Dusty blue","#a9b9c8"],["Charcoal","#3d4146"]];
const ROOMS={sofa:"Living room",side:"Sideboard",bed:"Bedroom"};
const $=id=>document.getElementById(id);
const st={room:"sofa",wall:0,person:"stand"};
const r=(x,y,w,h,f,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const ro=(x,y,w,h,f,o,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" fill-opacity="${o}"/>`;
const gr=(id,a,b,h)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const DEFS=`<filter id="sh" x="-10%" y="-10%" width="125%" height="130%"><feDropShadow dx="6" dy="14" stdDeviation="14" flood-opacity=".3"/></filter><filter id="bl" x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation="28"/></filter>`
+gr("sf","#8c9ca8","#697a87")+gr("sd","#6a7a87","#53616d")+gr("wd","#ad8660","#8c6746")+gr("wt","#c79f70","#aa8259")+gr("fl","#bb9062","#9c7550")+gr("hb","#9a8a7a","#7d6e60")+gr("dv","#a8b9c1","#8397a1")+gr("cu","#e3dccf","#c4baa9",1)+gr("pt","#d4cbbd","#b8ad9b")
+`<radialGradient id="gl"><stop offset="0" stop-color="#ffd98a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><radialGradient id="lt" cx="0" cy=".3" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="vg" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></radialGradient>`;
const cs=(cx,w)=>`<ellipse cx="${cx}" cy="2408" rx="${w/2+80}" ry="38" fill="#000" opacity=".3" filter="url(#bl)"/>`;
const rug=(a,b)=>`<path d="M${a} 2412H${b}L${b+120} 2585H${a-120}Z" fill="#c9b9a0"/><path d="M${a+70} 2440H${b-70}L${b+30} 2560H${a-30}Z" fill="none" stroke="#9d8b73" stroke-width="6"/>`;
const curtain=(x,w)=>r(x,70,w,2330,"url(#cu)")+[1,2,3].map(i=>`<path d="M${x+i*w/4} 70V2400" stroke="#000" stroke-opacity=".14" stroke-width="7"/>`).join("");
const lamp=(cx,top)=>`<ellipse cx="${cx}" cy="${top-40}" rx="420" ry="420" fill="url(#gl)"/>`+r(cx-12,top,24,250,"#3b3b3b")+r(cx-70,top+245,140,18,"#3b3b3b",6)+`<path d="M${cx-120} ${top}h240l-40-220h-160z" fill="#f6e4bd"/>`+ro(cx-120,top-4,240,8,"#fff",.4);
function backdrop(vx,vw){let s=r(-100,0,3800,2400,WALLS[st.wall][1])+r(-100,0,3800,2400,"url(#lt)")+r(-100,0,3800,2400,"url(#vg)")+ro(-100,0,3800,55,"#fff",.35)+ro(-100,2310,3800,90,"#fff",.5)+ro(-100,2300,3800,10,"#000",.08)+r(-100,2400,3800,200,"url(#fl)");
 for(let k=0;k<2;k++)for(let x=-100+(k?310:0);x<3700;x+=620)s+=`<path d="M${x} ${2400+k*100}v100" stroke="#000" stroke-opacity=".18" stroke-width="4"/>`;
 return s+`<path d="M-100 2500H3700" stroke="#000" stroke-opacity=".18" stroke-width="4"/>`+ro(-100,2400,3800,16,"#000",.18)+r(-100,56,3800,14,"#3a3a3a")+curtain(vx-5,115)+curtain(vx+vw-110,115)}
function sofa(){const x=750,c="url(#sf)",d="url(#sd)";let s=rug(450,3050)+cs(1800,2100)+r(x+110,1550,1880,540,c,80)+ro(x+110,1550,1880,40,"#fff",.12,40);
 for(let i=0;i<3;i++)s+=r(x+215+i*590,1615,560,400,c,55)+`<path d="M${x+225+i*590} 1720q270 50 540 0" stroke="#000" stroke-opacity=".2" stroke-width="5" fill="none"/>`;
 s+=r(x+200,1950,1700,330,c,45);for(let i=1;i<3;i++)s+=`<path d="M${x+200+i*567} 1960v310" stroke="#000" stroke-opacity=".28" stroke-width="7"/>`;
 s+=ro(x+200,1950,1700,24,"#fff",.15,12)+r(x,1700,215,650,d,70)+r(x+1885,1700,215,650,d,70)+ro(x+10,1705,195,40,"#fff",.12,20)+ro(x+1895,1705,195,40,"#fff",.12,20)+r(x,2280,2100,75,d,18)+r(x+70,2350,44,50,"url(#wd)")+r(x+1986,2350,44,50,"url(#wd)");
 s+=`<path d="M${x+1880} 1690h225v470l-30 60-45-40-50 50-45-60-55 40z" fill="#c4875a"/><path d="M${x+1920} 1700v470M${x+1990} 1700v490M${x+2050} 1700v480" stroke="#fff" stroke-opacity=".25" stroke-width="10"/>`;
 s+=`<g transform="rotate(-10 ${x+470} 1900)">${r(x+300,1740,330,290,"#d9a441",34)}</g><g transform="rotate(8 ${x+1500} 1900)">${r(x+1340,1760,320,280,"#f1ece2",34)}${r(x+1340,1800,320,30,"#3d6e8f")}${r(x+1340,1880,320,30,"#3d6e8f")}</g>`;
 s+=cs(3125,350)+r(2950,1850,350,34,"url(#wt)",6)+r(2975,1884,28,516,"url(#wd)")+r(3247,1884,28,516,"url(#wd)")+r(2965,1824,140,26,"#3d6e8f")+r(2975,1798,120,26,"#c0553f")+lamp(3190,1600);
 s+='<g transform="translate(80 0)">'+cs(450,250)+`<path d="M330 2150h240l-30 250h-180z" fill="url(#pt)"/>`;
 [[450,1900,150,330,-15],[450,1800,130,380,12],[450,1650,120,400,-5],[390,1950,110,260,-40],[520,1950,110,260,40]].forEach(a=>s+=`<ellipse cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[3]}" transform="rotate(${a[4]} ${a[0]} ${a[1]+a[3]})" fill="#5f8a4f"/>`);s+="</g>";
 return[s,850,400,2800]}
function side(){const x=1000,w=1600;let s=rug(700,2900)+cs(1800,w)+r(x+55,2250,44,150,"url(#wd)")+r(x+w-99,2250,44,150,"url(#wd)")+r(x-25,1650,w+50,36,"url(#wt)",8)+r(x,1686,w,564,"url(#wd)",6)+ro(x-25,1650,w+50,8,"#fff",.25,4);
 for(let i=0;i<9;i++)s+=`<path d="M${x+10} ${1700+i*62}H${x+w-10}" stroke="#000" stroke-opacity=".06" stroke-width="3"/>`;
 const pw=(w-60)/4;for(let i=0;i<4;i++){const px=x+30+i*pw+6;s+=r(px,1712,pw-12,510,"#9b744f",5)+r(px+22,1736,pw-56,462,"#a98159",4)+r(px+(i%2?pw-62:30),1950,12,100,"#d8b45a",5)}
 s+=`<ellipse cx="1260" cy="1565" rx="75" ry="85" fill="#6e8fa6"/>`+r(1235,1410,50,110,"#6e8fa6",10)+`<path d="M1260 1415l-90-200M1260 1415l8-250M1260 1415l95-170M1260 1415l-30-210" stroke="#8a6b3d" stroke-width="7" stroke-linecap="round"/>`;
 s+=r(2090,1608,330,42,"#c0553f")+r(2110,1566,290,42,"#3d6e8f")+r(2095,1524,300,42,"#d9a441")+`<ellipse cx="1650" cy="1630" rx="120" ry="22" fill="#e9e4d9"/>`+lamp(2530,1400);
 return[s,750,500,2600]}
function bed(){let s=rug(600,3000)+cs(1800,1600)+r(1000,1300,1600,880,"url(#hb)",50);
 for(let i=0;i<7;i++)for(let j=0;j<3;j++)s+=`<circle cx="${1130+i*223}" cy="${1420+j*120}" r="12" fill="#000" fill-opacity=".2"/>`;
 s+=r(1090,1680,650,200,"#fbfaf7",60)+r(1860,1680,650,200,"#fbfaf7",60)+ro(1090,1790,650,90,"#000",.06,40)+ro(1860,1790,650,90,"#000",.06,40)+r(1020,1850,1560,340,"url(#dv)",26)+r(1020,1850,1560,70,"#c8d5db",26);
 for(let i=1;i<6;i++)s+=`<path d="M${1020+i*260} 1930q-10 120 0 250" stroke="#000" stroke-opacity=".12" stroke-width="6" fill="none"/>`;
 s+=r(1000,2190,1600,120,"#6e5f52",10)+r(1040,2310,50,90,"url(#wd)")+r(2510,2310,50,90,"url(#wd)");
 [520,2700].forEach(x=>s+=cs(x+200,400)+r(x-10,1830,420,28,"url(#wt)",6)+r(x+10,1858,380,442,"url(#wd)",6)+r(x+35,1884,330,190,"#a98159",4)+r(x+35,2094,330,190,"#a98159",4)+`<circle cx="${x+200}" cy="1980" r="13" fill="#d8b45a"/><circle cx="${x+200}" cy="2190" r="13" fill="#d8b45a"/>`+r(x+40,2300,30,100,"url(#wd)")+r(x+330,2300,30,100,"url(#wd)")+lamp(x+200,1580));
 return[s,1100,300,3000]}
const fn={sofa,side,bed};
function person(){if(st.person==="none")return"";const sk="#e0b99b",tp="#6f8f86",tr="#3b4252";
 const up=`${r(-190,-1490,380,540,tp,70)}<path d="M-190 -1440L-270 -1400L-292 -900L-215 -885L-190 -1100ZM190 -1440L270 -1400L292 -900L215 -885L190 -1100Z" fill="${tp}"/><circle cx="-255" cy="-862" r="40" fill="${sk}"/><circle cx="255" cy="-862" r="40" fill="${sk}"/>${r(-40,-1540,80,70,sk,20)}<ellipse cx="0" cy="-1600" rx="82" ry="98" fill="${sk}"/><path d="M-86 -1600Q-92 -1702 0 -1702Q92 -1702 86 -1600Q70 -1662 0 -1668Q-70 -1662 -86 -1600Z" fill="#3a2b22"/>`;
 const shoes=x=>`<ellipse cx="${x-78}" cy="2370" rx="82" ry="32" fill="#222"/><ellipse cx="${x+78}" cy="2370" rx="82" ry="32" fill="#222"/>`;
 if(st.person==="sit"&&st.room==="sofa"){const x=2230;return `<g>${r(x-190,1840,380,130,tr,40)}${r(x-170,1900,110,470,tr,30)}${r(x+60,1900,110,470,tr,30)}${shoes(x).replace(/cy="2370"/g,'cy="2372"')}<g transform="translate(${x} 2780)">${up}</g></g>`.replace('translate('+x+' 2780)','translate('+x+' 2780)')}
 if(st.person==="sit"&&st.room==="bed")return `<g transform="translate(1250 2830)">${up}</g>`;
 const x={sofa:720,side:2820,bed:2960}[st.room];return `<ellipse cx="${x}" cy="2408" rx="230" ry="28" fill="#000" opacity=".3" filter="url(#bl)"/><g transform="translate(${x} 2400)">${r(-135,-950,120,900,tr,30)}${r(15,-950,120,900,tr,30)}${r(-150,-1000,300,120,tr,40)}<ellipse cx="-78" cy="-28" rx="82" ry="32" fill="#222"/><ellipse cx="78" cy="-28" rx="82" ry="32" fill="#222"/>${up}</g>`}
function ruler(vx,vw){const L=vx+150;let s=`<path d="M${L} 0V2400" stroke="#000" stroke-opacity=".4" stroke-width="4"/>`;for(let k=0;k<=4;k++){const y=2400-k*500;s+=`<path d="M${L} ${y}h45" stroke="#000" stroke-opacity=".55" stroke-width="4"/><text x="${L+60}" y="${y-12}" font-size="46" fill="#000" fill-opacity=".65">${k?k*.5+" m":""}</text>`}
 const R=vx+vw-150;return s+`<path d="M${R-1000} 2500h1000M${R-1000} 2480v40M${R} 2480v40" stroke="#000" stroke-opacity=".65" stroke-width="5"/><text x="${R-500}" y="2475" font-size="50" fill="#000" fill-opacity=".7" text-anchor="middle">1 m</text>`}

function zruler(cx,cy,cw,ch){const s=cw/2800,R=cx+cw-90*s,y=cy+ch-120*s;return `<g stroke="#fff" stroke-opacity=".9" stroke-width="${9*s}"><path d="M${R-500} ${y}H${R}M${R-500} ${y-24*s}v48M${R} ${y-24*s}v48"/></g><path d="M${R-500} ${y}H${R}M${R-500} ${y-24*s}v48M${R} ${y-24*s}v48" stroke="#000" stroke-width="${5*s}"/><text x="${R-250}" y="${y-34*s}" font-size="${52*s}" text-anchor="middle" fill="#000" stroke="#fff" stroke-width="${8*s}" paint-order="stroke">50 cm</text>`}
var DIM={a4:[0,0],a3:[0,1],a2:[0,2],s297:[1,0],s420:[1,1]};
window.WallPreview={rooms:ROOMS,
 render:function(el,o){
  var d=DIM[o.size],z=(d[0]?SQ:RECT)[d[1]];
  st.room=o.room||"sofa";st.person=o.person||"stand";
  var im=z.im,pa=z.pa;if(o.portrait){im=[im[1],im[0]];pa=[pa[1],pa[0]]}
  var f=fn[st.room](),fs=f[0],top=f[1],vx=f[2],vw=f[3],vh=vw*2600/3800,vy=2600-vh,
   px=1800-pa[0]/2,py=2400-top-250-pa[1],ix=px+(pa[0]-im[0])/2,iy=py+(pa[1]-im[1])/2;
  var z2=o.zoom|0,cx=vx,cy=vy,cw=vw,ch=vh;if(z2){cw=Math.max(pa[0]*(z2===1?1.9:1.3),z2===1?800:600);ch=cw*2600/3800;cx=1800-cw/2;cy=Math.max(0,Math.min(py+pa[1]/2-ch/2,2600-ch))}
  el.innerHTML='<svg viewBox="'+cx+' '+cy+' '+cw+' '+ch+'" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto"><defs>'+DEFS+'</defs>'+backdrop(vx,vw)+fs+'<g filter="url(#sh)">'+r(px,py,pa[0],pa[1],"#fdfdfb")+'</g><image href="'+o.src+'" x="'+ix+'" y="'+iy+'" width="'+im[0]+'" height="'+im[1]+'" preserveAspectRatio="xMidYMid slice"/>'+person()+(z2?zruler(cx,cy,cw,ch):ruler(vx,vw))+'</svg>';
  return z;
 }};
})();
