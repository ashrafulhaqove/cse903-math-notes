(function(){
var here=location.pathname.replace(/index\.html$/,""),m=here.match(/(lecture-\d+|strategies)\/$/),cur=m?m[1]:"",root=m?"../":"./";
var links=[["","Home"],["strategies","Strategies"],["lecture-6","L6"],["lecture-7","L7"],["lecture-8","L8"],["lecture-9","L9"],["lecture-10","L10"]];
var n=document.createElement("div");n.className="ubar";n.setAttribute("role","navigation");
n.innerHTML='<div class="unav"><a class="brand" href="'+root+'">Ashraf\'s Math Notes</a>'+links.map(function(l){return '<a href="'+root+(l[0]?l[0]+"/":"")+'"'+(l[0]===cur?' class="on" aria-current="page"':'')+'>'+l[1]+'</a>'}).join("")+'</div><div class="utheme" role="group" aria-label="Colour theme">'+
[["light","\u2600\uFE0E","Light"],["dark","\u263E","Dark"],["device","\u25D0","Device"]].map(function(t){return '<button type="button" data-mode="'+t[0]+'" title="'+t[2]+' mode" aria-label="'+t[2]+' mode"><i>'+t[1]+'</i><span>'+t[2]+'</span></button>'}).join("")+'</div>';
document.body.prepend(n);

/* theme: every page themes itself with prefers-color-scheme rules, so switch those rules on or off */
var media=[];
(function walk(list){[].forEach.call(list,function(r){
var t=r.media&&r.media.mediaText;
if(t&&/prefers-color-scheme:\s*dark/.test(t))media.push([r.media,t]);
else if(r.cssRules)walk(r.cssRules);
});})([].reduce.call(document.styleSheets,function(a,sh){try{return a.concat([].slice.call(sh.cssRules))}catch(e){return a}},[]));
function apply(mode){
var h=document.documentElement;
media.forEach(function(x){x[0].mediaText=mode==="dark"?"all":mode==="light"?"not all":x[1]});
if(mode==="device"){h.removeAttribute("data-theme");h.style.colorScheme="light dark"}
else{h.setAttribute("data-theme",mode);h.style.colorScheme=mode}
[].forEach.call(n.querySelectorAll("[data-mode]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-mode")===mode)});
}
var saved="device";try{saved=localStorage.getItem("theme")||"device"}catch(e){}
apply(saved);
n.querySelector(".utheme").addEventListener("click",function(e){
var b=e.target.closest("[data-mode]");if(!b)return;
var m=b.getAttribute("data-mode");try{localStorage.setItem("theme",m)}catch(e){}
apply(m);
});
var f=document.createElement("div");f.className="ufoot";
f.innerHTML="<b>Ashraf's Math Notes</b><br>&copy; Md. Ashraful Haque, Adjunct Faculty, CSE, AUST<br>Not allowed to copy or reuse.";
document.body.appendChild(f);
})();
