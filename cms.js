// يقرأ المحتوى الذي يعدّله العميل من /admin ثم يشغّل الموقع
let C,PH;
(async()=>{
const esc=v=>typeof v=="string"?v.replace(/[<>"`]/g,c=>"&#"+c.charCodeAt(0)+";"):Array.isArray(v)?v.map(esc):v&&typeof v=="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,esc(x)])):v;
try{const n=["main","info","services","media"],r=await Promise.all(n.map(f=>fetch("content/"+f+".json",{cache:"no-cache"}).then(x=>{if(!x.ok)throw f;return x.json()})));C=esc(Object.fromEntries(n.map((k,i)=>[k,r[i]])))}
catch(e){document.querySelector("main").textContent="تعذر تحميل المحتوى. حدّث الصفحة.";return}
const intl=p=>"2"+p.replace(/\D/g,"").replace(/^2(?=01)/,""),m=C.media,g=l=>(l||[]).map(x=>[x.image,x.ar,x.en]);
PH={wa:intl(C.info.whatsapp),tel:"+"+intl(C.info.call)};
IMG={logo:m.logo,hero:m.hero,merge:m.merge};CL=m.clients;P=g(m.gallery);G=g(m.posters);
const s=C.services.items||[];S=s.map(x=>[x.ar,x.en]);D=i=>s[i].division;SHEET_URL=C.info.sheet||"";
document.title=C.main.seo_title;document.querySelector('meta[name="description"]').content=C.main.seo_description;
document.querySelector(".brand img+img").src=m.maan;
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>a.href="https://wa.me/"+PH.wa);
document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.href="tel:"+PH.tel);
document.querySelectorAll('.fab a.fb').forEach(a=>a.href=C.info.facebook);
const sc=document.createElement("script");sc.src="app.js";document.body.append(sc);
})();
