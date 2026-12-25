(function(){
var here=location.pathname.replace(/index\.html$/,""),m=here.match(/(lecture-\d+|strategies)\/$/),cur=m?m[1]:"",root=m?"../":"./";
var links=[["","Home"],["strategies","Strategies"],["lecture-6","L6"],["lecture-7","L7"],["lecture-8","L8"],["lecture-9","L9"],["lecture-10","L10"]];
var n=document.createElement("div");n.className="ubar";n.setAttribute("role","navigation");
n.innerHTML='<a class="brand" href="'+root+'">Ashraf\'s Math Notes</a>'+links.map(function(l){return '<a href="'+root+(l[0]?l[0]+"/":"")+'"'+(l[0]===cur?' class="on" aria-current="page"':'')+'>'+l[1]+'</a>'}).join("");
document.body.prepend(n);
var f=document.createElement("div");f.className="ufoot";
f.innerHTML="<b>Ashraf's Math Notes</b><br>&copy; Md. Ashraful Haque, Adjunct Faculty, CSE, AUST<br>Not allowed to copy or reuse.";
document.body.appendChild(f);
})();
