(function(){var b=document.querySelector(".ddb"),m=document.querySelector(".ddm");if(!b||!m)return;
function c(){m.classList.remove("open");b.setAttribute("aria-expanded","false")}
b.addEventListener("click",function(e){e.stopPropagation();var o=m.classList.toggle("open");b.setAttribute("aria-expanded",String(o))});
document.addEventListener("click",c);document.addEventListener("keydown",function(e){if(e.key==="Escape")c()});
var y=document.getElementById("yr");if(y&&!y.textContent)y.textContent=new Date().getFullYear();})();
