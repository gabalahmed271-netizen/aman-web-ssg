
let L=0,page=0,filter="all",picked="",form={},summary="";
try{L=+localStorage.getItem("L")||0}catch(e){}
const T=(a,e)=>L?e:a,$=s=>document.querySelector(s);
const link=(href,cls,icon,label,num)=>`<a class="b contact ${cls}" href="${href}" ${href.startsWith("http")?'target="_blank" rel="noopener"':""}>${ICON[icon]}<span>${label}${num?` <bdi dir="ltr">${num}</bdi>`:""}</span></a>`;
const contacts=()=>`<div class="row">${link("tel:${PH.tel}","call","fa-solid fa-phone",T("اتصل الآن","Call now"),C.info.call)}${link("https://wa.me/"+PH.wa,"wa","fa-brands fa-whatsapp",T("رقم واتساب","WhatsApp"),C.info.whatsapp)}${link(C.info.facebook,"fb","fa-brands fa-facebook",T("صفحتنا على فيسبوك","Our Facebook page"),"")}</div>`;
const card=x=>`<div class="card">${x}</div>`;
const trade=()=>T("علامة «معًا لحلمك» المسجلة، الفئة 41","Registered “Maan Le Helmak” trademark, Class 41");
const lic=()=>T("رخصة وزارة الداخلية لحراسة المنشآت من الداخل","Ministry of Interior license for indoor facility guarding");
const certs=()=>C.info.certificates.map(c=>card(T(c.ar,c.en))).join("");
const feats=()=>`<div class="grid">${[
["تنفيذ التعليمات المستديمة والطارئة للموقع والمنشأة، والسيطرة على المداخل والمخارج، وحماية الأسوار الجانبية من المتسللين، وتسجيل حركة الزائرين.","We carry out standing and emergency site instructions, control entrances and exits, protect perimeter walls and log visitors."],
["طورت أمان لتضم حراس أمن على أعلى مستوى من التدريب للحفاظ على أمن العديد من الفنادق وسلامة نزلائها.","Aman has grown to include highly trained guards who protect many hotels and their guests."],
["خدمات أمنية موثوقة من قبل عملائنا المتميزين، للحفاظ على الأمن وسلامة الزائرين في المناسبات بفريق أمن مدرب جيدًا.","Security trusted by our distinguished clients, keeping event visitors safe with a well-trained team."],
["يخضع حراسنا لتدريب إضافي لزيادة معرفتهم ومهاراتهم في العلاقات العامة. هدفنا توفير أكثر من مجرد منتج أمان كامل.","Our guards take extra training in public relations. Our goal is to offer more than just a security product."]
].map((t,i)=>`<div class="card feat"><img src="${I[i]}" alt=""><p>${t[L]}</p></div>`).join("")}</div>`;
const stats=()=>`<div class="stats">${C.main.stats.map(x=>[x.number,x.prefix||"",x.ar,x.en]).map(s=>`<div class="card stat"><b dir="ltr" data-n="${s[0]}" data-p="${s[1]}">${s[1]}${s[0]>1000?2000:0}</b><span>${s[L+2]}</span></div>`).join("")}</div>`;
const about=()=>`<h2>${T("أمانك مسؤوليتنا","Your safety is our job")}</h2><p class="lead">${T("منشأتك وضيوفك ومناسبتك تستحق فريقًا حاضرًا ومنتبهًا. من أول مكالمة نحدد احتياجك ونجهز لك خطة تأمين مناسبة، فتتفرغ لشغلك وأنت مطمئن.","Your site, guests and events deserve an alert team. From the first call we learn what you need and plan your security, so you can focus on your work.")}</p>${stats()}
<div class="grid"><div class="card feat"><h3>${T("رؤيتنا","Vision")}</h3><p>${T("السعي الدائم للتميز في صناعة الأمن مع الحفاظ على قيمنا، بالشراكة مع عملائنا وفريق عملنا.","Constant excellence in security without giving up our values, in partnership with clients and team.")}</p></div><div class="card feat"><h3>${T("مهمتنا","Mission")}</h3><p>${T("حلول وخدمات أمنية فعالة للأشخاص والمنشآت، مصممة حسب احتياج كل عميل.","Effective security for people and facilities, shaped to each client’s needs.")}</p></div></div>
<h2>${T("لماذا تختارنا؟","Why choose us?")}</h2>${feats()}`;
const uae=()=>`<h2>${T("امتدادنا في الإمارات","Our presence in the UAE")}</h2><div class="card feat"><h3>${T("خبرة إقليمية في خدمة السوق المصري","Regional experience serving Egypt")}</h3><p>${T("لأمان حضور في دولة الإمارات العربية المتحدة من خلال مكتبها في رأس الخيمة، ونضع هذه الخبرة في خدمة عملائنا في مصر.","Aman is present in the United Arab Emirates through its Ras Al Khaimah office, and brings that experience to clients in Egypt.")}</p><p><a class="b" href="mailto:info@amansecurity.net">info@amansecurity.net</a></p></div><h2>${T("من عملائنا في الإمارات","Our clients in the UAE")}</h2><figure class="poster"><img src="${CL}" alt="ADX, Concrete Technology, Danube Home, Cladtech, Hilton, Ras Al Khaimah, Mabani Steel"></figure>`;
function gallery(){return `<section><h1>${T("من قلب الميدان","From the field")}</h1><p class="lead">${T("صور حقيقية لفرقنا أثناء العمل.","Real photos of our teams at work.")}</p><div class="masonry">${P.map(g=>`<figure><img src="${g[0]}" alt="${g[1+L]}"><figcaption>${g[1+L]}</figcaption></figure>`).join("")}</div></section>`}
function count(){const run=el=>{const n=+el.dataset.n,from=n>1000?2000:0;let t0;const step=t=>{t0=t0||t;const k=Math.min(1,(t-t0)/1800);el.textContent=el.dataset.p+Math.floor(from+(n-from)*k);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};const els=document.querySelectorAll("[data-n]");if(!window.IntersectionObserver)return els.forEach(run);const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);setTimeout(()=>run(x.target),300)}}),{threshold:.6});els.forEach(el=>io.observe(el))}
function home(){return `<div class="hero"><section><span class="since">${T(C.main.since_ar,C.main.since_en)}</span><p class="sub">${T(C.main.sub_ar,C.main.sub_en)}</p><div class="union"><img src="${IMG.logo}" alt="${T("لوجو أمان","Aman logo")}"><b aria-hidden="true">+</b><img src="${C.media.maan}" alt="${T("لوجو معًا لحلمك","Maan Le Helmak logo")}"></div><h1>${T(C.main.title_ar,C.main.title_en)}</h1><p>${T("كيان موحد يضم تحت مظلته «معًا لحلمك» ودعم التعليم واللغات والترجمة، والشحن اللوجستي والمنتجات، والنظافة، واللاندسكيب. كل خدماتك في مكان واحد.","One umbrella for Maan Le Helmak (education, languages, translation), logistics, cleaning and landscaping. All your services in one place.")}</p><p><button class="main cta" data-p="2">${T("احجز خدمتك الآن","Book your service now")}</button></p><img src="${IMG.hero}" alt="${T("هوية أمان: الزي والسيارة والمقر والتطبيق","Aman identity: uniform, van, offices and app")}" style="border-radius:10px"></section></div>
<section><h2>${T("شاهد من نحن","Watch: who we are")}</h2><video class="intro" controls playsinline preload="none" poster="${C.media.poster}" src="${C.media.video}" aria-label="${T("فيديو تعريفي عن أمان","Aman intro video (Arabic)")}"></video>${about()}<h2>${T("لماذا مظلة أمان الموحدة؟","Why the Aman umbrella?")}</h2>${[T("نقطة تنسيق واحدة","One point of coordination"),T("عقود مرنة","Flexible contracts"),T("سرعة استجابة دون أعباء إدارية","Fast response without admin burden")].map(card).join("")}
<h2>${T("اختر القسم","Choose a division")}</h2><div class="row">${Object.keys(DN).map(k=>`<button data-f="${k}">${DN[k][L]}</button>`).join("")}</div>
<h2>${T("الاعتمادات","Accreditations")}</h2>${certs()}<h2>${T("من أجل راحتك","For your convenience")}</h2><p class="lead">${T("تم دمج أمان للخدمات المتكاملة مع «معًا لحلمك».","Aman Integrated Services has joined with Maan Le Helmak.")}</p><figure class="poster"><img src="${IMG.merge}" alt="${T("الشراكة بين أمان ومعًا لحلمك","Aman and Maan Le Helmak partnership")}"></figure><h2>${T("تواصل معنا","Contact us")}</h2>${contacts()}${uae()}</section>`}
function services(){return `<section><h1>${T("الخدمات","Services")}</h1><div class="row">${["all","aman","helmak"].map(k=>`<button data-f="${k}" class="${filter==k?"on":""}">${k=="all"?T("الكل","All"):DN[k][L]}</button>`).join("")}</div><br>
${S.map((s,i)=>filter=="all"||D(i)==filter?card(`<b>${s[L]}</b><button data-s="${i}">${T("طلب هذه الخدمة","Request")}</button>`):"").join("")}
<h2>${T("خدماتنا بالصور","Our services in pictures")}</h2>${G.map(g=>`<figure><img src="${g[0]}" alt="${g[1+L]}" loading="lazy"><figcaption>${g[1+L]}</figcaption></figure>`).join("")}
<h2>${T("الشهادات والاعتمادات","Certificates")}</h2>${certs()}</section>`}
const F=[["name","الاسم الكامل","Full name"],["phone","رقم الهاتف / واتساب","Phone / WhatsApp"],["type","نوع العميل","Client type"],["service","القسم والخدمة","Division & service"],["place","المحافظة والعنوان","Governorate & address"],["date","التاريخ المفضل","Preferred date"],["time","الوقت المفضل","Preferred time"],["notes","تفاصيل وملاحظات","Notes"]];
function booking(){const opt=(v,t,k)=>`<option value="${v}" ${form[k]===String(v)?"selected":""}>${t}</option>`;
const field=([k,a,e])=>{const l=`<label for="${k}">${T(a,e)}</label>`,val=(form[k]||"").replace(/[&<"]/g,c=>`&#${c.charCodeAt(0)};`);
if(k=="type")return l+`<select id="${k}" required>${opt("",T("اختر","Choose"),k)}${[["فرد","Individual"],["شركة","Company"],["مؤسسة حكومية أو تعليمية","Government / educational"]].map((x,i)=>opt(i,x[L],k)).join("")}</select>`;
if(k=="service")return l+`<select id="${k}" required>${opt("",T("اختر","Choose"),k)}${S.map((s,i)=>opt(i,DN[D(i)][L]+": "+s[L],k)).join("")}</select>`;
if(k=="notes")return l+`<textarea id="${k}" rows="3" maxlength="600">${val}</textarea>`;
return l+`<input id="${k}" value="${val}" required type="${k=="phone"?"tel":k=="date"||k=="time"?k:"text"}" ${k=="date"?`min="${new Date().toLocaleDateString("en-CA")}"`:""}>`};
return `<section><h1>${T("احجز خدمة","Book a service")}</h1><form>${F.map(field).join("")}<button class="main">${T("إرسال الطلب","Send request")}</button></form><div id="out"></div></section>`}
function show(){if(!summary)return;const o=$("#out");o.innerHTML=`<h2>${T("ملخص طلبك","Summary")}</h2><pre></pre><div class="row"><button id="copy">${T("نسخ ملخص الطلب","Copy summary")}</button><a class="b main" target="_blank" rel="noopener" href="https://wa.me/${PH.wa}?text=${encodeURIComponent(summary)}">${T("إرسال عبر واتساب","Send on WhatsApp")}</a></div><p id="msg" role="status"></p>${contacts()}`;o.querySelector("pre").textContent=summary;
$("#copy").onclick=()=>{const t=document.createElement("textarea");t.value=summary;document.body.append(t);t.select();const ok=document.execCommand("copy");t.remove();$("#msg").textContent=ok?T("تم النسخ","Copied"):T("تعذر النسخ، انسخ النص يدويًا","Copy failed, copy manually")}}
const dim=h=>h.replace(/<img src="([^"]+)"/g,(m,s)=>{const d=SIZE[s];return d?`<img width="${d[0]}" height="${d[1]}" decoding="async" ${s==IMG.hero?"":'loading="lazy"'} src="${s}"`:m});
function render(){document.documentElement.lang=T("ar","en");document.documentElement.dir=T("rtl","ltr");$("#lang").textContent=T("English","العربية");
$("nav").innerHTML=[["الرئيسية","Home"],["الخدمات","Services"],["احجز خدمة","Booking"],["الصور","Gallery"]].map((n,i)=>`<button data-p="${i}" class="${page==i?"on":""}">${n[L]}</button>`).join("");
$("main").innerHTML=dim([home,services,booking,gallery][page]());
$("#marq").innerHTML=Array(2).fill(S.map(s=>`<span dir="auto">✦ ${s[L]}</span>`).join("")).join("");summary="";
count();
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.style.opacity="";x.target.classList.add("anim");io.unobserve(x.target)}}));
document.querySelectorAll("main h1,main h2,.card,figure,.since,form").forEach(el=>{el.style.opacity=0;io.observe(el)});
document.querySelectorAll(".card,figure,.since").forEach(el=>el.addEventListener("animationend",()=>el.classList.remove("anim"),{once:false}))}const f=$("form");if(!f)return;
f.oninput=e=>{form[e.target.id]=e.target.value;$("#out").innerHTML="";const p=$("#phone");p.setCustomValidity(/^\+?[\d٠-٩]{10,15}$/.test(p.value.replace(/[\s-]/g,""))?"":T("رقم غير صحيح","Invalid number"))};
f.onsubmit=e=>{e.preventDefault();summary=T("طلب جديد من أمان","New Aman request")+"\n"+F.map(([k,a,en])=>{const el=$("#"+k);return T(a,en)+": "+(el.tagName=="SELECT"?el.selectedOptions[0].text:el.value||"-")}).join("\n");show();save();window.open("https://wa.me/"+PH.wa+"?text="+encodeURIComponent(summary),"_blank")}}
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
