const DN=Object.fromEntries(["aman","helmak"].map(k=>[k,[C.divisions[k].ar,C.divisions[k].en]]));
const $q=s=>document.querySelector(s);
// المحتوى يأتي من content/site.json (تعدله لوحة التحكم)
const IMG={logo:C.hero.logo,hero:C.hero.image,merge:C.merge},CL=C.clients,SHEET_URL=C.contact.sheet||"";
const list=L=>(L||[]).map(x=>[x.image,x.ar,x.en]),P=list(C.gallery),G=list(C.posters);
const S=(C.services||[]).map(s=>[s.ar,s.en]),D=i=>C.services[i].division;
const num=v=>String(v).replace(/\D/g,""),TEL="+2"+num(C.contact.call),WA="https://wa.me/2"+num(C.contact.whatsapp);
$q(".fab .wa").href=WA;$q(".fab .fb").href=C.contact.facebook;$q(".fab .call").href="tel:"+TEL;
$q(".brand img+img").src=C.hero.partner;

let L=0,page=0,filter="all",picked="",form={},summary="";
try{L=+localStorage.getItem("L")||0}catch(e){}
const T=(a,e)=>(L?e:a)||"",$=s=>document.querySelector(s);
const link=(href,cls,icon,label,num)=>`<a class="b contact ${cls}" href="${href}" ${href.startsWith("http")?'target="_blank" rel="noopener"':""}>${ICON[icon]}<span>${label}${num?` <bdi dir="ltr">${num}</bdi>`:""}</span></a>`;
const contacts=()=>`<div class="row">${link("tel:"+TEL,"call","fa-solid fa-phone",T(C.text.t1.ar,C.text.t1.en),C.contact.call)}${link(WA,"wa","fa-brands fa-whatsapp",T(C.text.t2.ar,C.text.t2.en),C.contact.whatsapp)}${link(C.contact.facebook,"fb","fa-brands fa-facebook",T(C.text.t3.ar,C.text.t3.en),"")}</div>`;
const card=x=>`<div class="card">${x}</div>`;
const trade=()=>T(C.text.t4.ar,C.text.t4.en);
const lic=()=>T(C.text.t5.ar,C.text.t5.en);
const certs=()=>(C.certs||[]).map(c=>card(T(c.ar,c.en))).join("");
const feats=()=>`<div class="grid">${(C.features||[]).map(f=>`<div class="card feat">${f.image?`<img src="${f.image}" alt="">`:""}<p>${T(f.ar,f.en)}</p></div>`).join("")}</div>`;
const stats=()=>`<div class="stats">${(C.stats||[]).map(x=>[x.n,x.prefix||"",x.ar,x.en]).map(s=>`<div class="card stat"><b dir="ltr" data-n="${s[0]}" data-p="${s[1]}">${s[1]}${s[0]>1000?2000:0}</b><span>${s[L+2]}</span></div>`).join("")}</div>`;
const about=()=>`<h2>${T(C.text.t6.ar,C.text.t6.en)}</h2><p class="lead">${T(C.text.t7.ar,C.text.t7.en)}</p>${stats()}
<div class="grid"><div class="card feat"><h3>${T(C.text.t8.ar,C.text.t8.en)}</h3><p>${T(C.text.t9.ar,C.text.t9.en)}</p></div><div class="card feat"><h3>${T(C.text.t10.ar,C.text.t10.en)}</h3><p>${T(C.text.t11.ar,C.text.t11.en)}</p></div></div>
<h2>${T(C.text.t12.ar,C.text.t12.en)}</h2>${feats()}`;
const uae=()=>`<h2>${T(C.text.t13.ar,C.text.t13.en)}</h2><div class="card feat"><h3>${T(C.text.t14.ar,C.text.t14.en)}</h3><p>${T(C.text.t15.ar,C.text.t15.en)}</p><p><a class="b" href="mailto:${C.contact.email}">${C.contact.email}</a></p></div><h2>${T(C.text.t16.ar,C.text.t16.en)}</h2><figure class="poster"><img src="${CL}" alt="ADX, Concrete Technology, Danube Home, Cladtech, Hilton, Ras Al Khaimah, Mabani Steel"></figure>`;
function gallery(){return `<section><h1>${T(C.text.t17.ar,C.text.t17.en)}</h1><p class="lead">${T(C.text.t18.ar,C.text.t18.en)}</p><div class="masonry">${P.map(g=>`<figure><img src="${g[0]}" alt="${g[1+L]}"><figcaption>${g[1+L]}</figcaption></figure>`).join("")}</div></section>`}
function count(){const run=el=>{const n=+el.dataset.n,from=n>1000?2000:0;let t0;const step=t=>{t0=t0||t;const k=Math.min(1,(t-t0)/1800);el.textContent=el.dataset.p+Math.floor(from+(n-from)*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};const els=document.querySelectorAll("[data-n]");if(!window.IntersectionObserver)return els.forEach(run);const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);setTimeout(()=>run(x.target),300)}}),{threshold:.6});els.forEach(el=>io.observe(el))}
function home(){return `<div class="hero"><section><span class="since">${T(C.hero.since_ar,C.hero.since_en)}</span><p class="sub">${T(C.hero.sub_ar,C.hero.sub_en)}</p><div class="union"><img src="${IMG.logo}" alt="${T(C.text.t19.ar,C.text.t19.en)}"><b aria-hidden="true">+</b><img src="${C.hero.partner}" alt="${T(C.text.t20.ar,C.text.t20.en)}"></div><h1>${T(C.hero.title_ar,C.hero.title_en)}</h1><p>${T(C.hero.intro_ar,C.hero.intro_en)}</p><p><button class="main cta" data-p="2">${T(C.text.t21.ar,C.text.t21.en)}</button></p><img src="${IMG.hero}" alt="${T(C.text.t22.ar,C.text.t22.en)}" style="border-radius:10px"></section></div>
<section>${about()}<h2>${T(C.text.t23.ar,C.text.t23.en)}</h2>${(C.why||[]).map(x=>card(T(x.ar,x.en))).join("")}
<h2>${T(C.text.t24.ar,C.text.t24.en)}</h2><div class="row">${Object.keys(DN).map(k=>`<button data-f="${k}">${DN[k][L]}</button>`).join("")}</div>
<h2>${T(C.text.t25.ar,C.text.t25.en)}</h2>${certs()}<h2>${T(C.text.t26.ar,C.text.t26.en)}</h2><p class="lead">${T(C.text.t27.ar,C.text.t27.en)}</p><figure class="poster"><img src="${IMG.merge}" alt="${T(C.text.t28.ar,C.text.t28.en)}"></figure><h2>${T(C.text.t29.ar,C.text.t29.en)}</h2>${contacts()}${uae()}</section>`}
function services(){return `<section><h1>${T(C.text.t30.ar,C.text.t30.en)}</h1><div class="row">${["all","aman","helmak"].map(k=>`<button data-f="${k}" class="${filter==k?"on":""}">${k=="all"?T(C.text.t31.ar,C.text.t31.en):DN[k][L]}</button>`).join("")}</div><br>
${S.map((s,i)=>filter=="all"||D(i)==filter?card(`<b>${s[L]}</b><button data-s="${i}">${T(C.text.t32.ar,C.text.t32.en)}</button>`):"").join("")}
<h2>${T(C.text.t33.ar,C.text.t33.en)}</h2>${G.map(g=>`<figure><img src="${g[0]}" alt="${g[1+L]}" loading="lazy"><figcaption>${g[1+L]}</figcaption></figure>`).join("")}
<h2>${T(C.text.t34.ar,C.text.t34.en)}</h2>${certs()}</section>`}
const F=["name","phone","type","service","place","date","time","notes"].map(k=>[k,C.form[k].ar,C.form[k].en]);
function booking(){const opt=(v,t,k)=>`<option value="${v}" ${form[k]===String(v)?"selected":""}>${t}</option>`;
const field=([k,a,e])=>{const l=`<label for="${k}">${T(a,e)}</label>`,val=(form[k]||"").replace(/[&<"]/g,c=>`&#${c.charCodeAt(0)};`);
if(k=="type")return l+`<select id="${k}" required>${opt("",T(C.text.t35.ar,C.text.t35.en),k)}${(C.client_types||[]).map((x,i)=>opt(i,T(x.ar,x.en),k)).join("")}</select>`;
if(k=="service")return l+`<select id="${k}" required>${opt("",T(C.text.t35.ar,C.text.t35.en),k)}${S.map((s,i)=>opt(i,DN[D(i)][L]+": "+s[L],k)).join("")}</select>`;
if(k=="notes")return l+`<textarea id="${k}" rows="3" maxlength="600">${val}</textarea>`;
return l+`<input id="${k}" value="${val}" required type="${k=="phone"?"tel":k=="date"||k=="time"?k:"text"}" ${k=="date"?`min="${new Date().toLocaleDateString("en-CA")}"`:""}>`};
return `<section><h1>${T(C.text.t36.ar,C.text.t36.en)}</h1><form>${F.map(field).join("")}<button class="main">${T(C.text.t37.ar,C.text.t37.en)}</button></form><div id="out"></div></section>`}
function show(){if(!summary)return;const o=$("#out");o.innerHTML=`<h2>${T(C.text.t38.ar,C.text.t38.en)}</h2><pre></pre><div class="row"><button id="copy">${T(C.text.t39.ar,C.text.t39.en)}</button><a class="b main" target="_blank" rel="noopener" href="${WA}?text=${encodeURIComponent(summary)}">${T(C.text.t40.ar,C.text.t40.en)}</a></div><p id="msg" role="status"></p>${contacts()}`;o.querySelector("pre").textContent=summary;
$("#copy").onclick=()=>{const t=document.createElement("textarea");t.value=summary;document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();$("#msg").textContent=ok?T(C.text.t41.ar,C.text.t41.en):T(C.text.t42.ar,C.text.t42.en)}}
const dim=h=>h.replace(/<img src="([^"]+)"/g,(m,s)=>{const d=SIZE[s.replace(/^\//,"")];return d?`<img width="${d[0]}" height="${d[1]}" decoding="async" ${s==IMG.hero?"":'loading="lazy"'} src="${s}"`:m});
function render(){document.documentElement.lang=T("ar","en");document.documentElement.dir=T("rtl","ltr");$("#lang").textContent=T("English","العربية");
$("nav").innerHTML=["home","services","booking","gallery"].map(k=>[C.nav[k].ar,C.nav[k].en]).map((n,i)=>`<button data-p="${i}" class="${page==i?"on":""}">${n[L]}</button>`).join("");
$("footer p").innerHTML=T(C.text.footer.ar,C.text.footer.en);
$("main").innerHTML=dim([home,services,booking,gallery][page]());
$("#marq").innerHTML=Array(2).fill(S.filter((s,i)=>D(i)=="aman").map(s=>`<span dir="auto">✦ ${s[L]}</span>`).join("")).join("");summary="";
count();
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.style.opacity="";x.target.classList.add("anim");io.unobserve(x.target)}}));
document.querySelectorAll("main h1,main h2,.card,figure,.since,form").forEach(el=>{el.style.opacity=0;io.observe(el)});
document.querySelectorAll(".card,figure,.since").forEach(el=>el.addEventListener("animationend",()=>el.classList.remove("anim"),{once:false}))}const f=$("form");if(!f)return;
f.oninput=e=>{form[e.target.id]=e.target.value;$("#out").innerHTML="";const p=$("#phone");p.setCustomValidity(/^\+?[\d٠-٩]{10,15}$/.test(p.value.replace(/[\s-]/g,""))?"":T(C.text.t43.ar,C.text.t43.en))};
f.onsubmit=e=>{e.preventDefault();summary=T(C.text.t44.ar,C.text.t44.en)+"\n"+F.map(([k,a,en])=>{const el=$("#"+k);return T(a,en)+": "+(el.tagName=="SELECT"?el.selectedOptions[0].text:el.value||"-")}).join("\n");show();save();window.open(WA+"?text="+encodeURIComponent(summary),"_blank")}}
document.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
if(b.id=="lang"){L=1-L;try{localStorage.setItem("L",L)}catch(x){}}else if(d.p){page=+d.p}else if(d.f){filter=d.f;page=1}else if(d.s){form.service=d.s;page=2}else return;
const keep=d.f&&page==1?0:0;render();scrollTo(0,keep)};
$("#logo").src=IMG.logo;render();
(function(){const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const bar=document.createElement("div");bar.id="bar";document.body.append(bar);
addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?scrollY/m*100:0)+"%"},{passive:true});
if(still)return;
let el;document.addEventListener("pointermove",e=>{if(e.pointerType!="mouse")return;const c=e.target.closest(".card,.masonry figure");if(el&&el!==c)el.style.transform="";el=c;if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateX(${-y*8}deg) rotateY(${x*8}deg) translateY(-3px)`});
const cv=document.createElement("canvas");cv.id="net";document.body.prepend(cv);const g=cv.getContext("2d");let w,h,d=[];
const size=()=>{w=cv.width=innerWidth;h=cv.height=innerHeight;d=Array.from({length:Math.min(70,w/14|0)},()=>({x:Math.random()*w,y:Math.random()*h,a:Math.random()*.6-.3,b:Math.random()*.6-.3}))};size();addEventListener("resize",size);
(function draw(){g.clearRect(0,0,w,h);d.forEach((p,i)=>{p.x=(p.x+p.a+w)%w;p.y=(p.y+p.b+h)%h;g.fillStyle="#22c55eaa";g.fillRect(p.x,p.y,2,2);for(let j=i+1;j<d.length;j++){const q=d[j],k=Math.hypot(p.x-q.x,p.y-q.y);if(k<110){g.strokeStyle=`rgba(34,197,94,${(1-k/110)*.35})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}});requestAnimationFrame(draw)})();
})();
const root=document.documentElement,th=$("#theme");
function theme(t){root.dataset.theme=t;th.textContent=t=="dark"?"☀️":"🌙";th.setAttribute("aria-pressed",t=="dark");th.setAttribute("aria-label",t=="dark"?"التبديل للوضع النهاري":"التبديل للوضع الليلي")}
theme(root.dataset.theme||"dark");
th.onclick=()=>{const t=root.dataset.theme=="dark"?"light":"dark";theme(t);try{localStorage.setItem("theme",t)}catch(e){}};

function save(){if(!SHEET_URL)return;const d={};F.forEach(([k,ar])=>{const el=$("#"+k);d[k]=el.tagName=="SELECT"?el.selectedOptions[0].text:el.value});
fetch(SHEET_URL,{method:"POST",mode:"no-cors",keepalive:true,body:JSON.stringify(d)}).catch(()=>{})}
