fetch("content/site.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(c=>{
const clean=v=>typeof v=="string"?v.replace(/</g,"&lt;").replace(/"/g,"&quot;"):Array.isArray(v)?v.map(clean):v&&typeof v=="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,clean(x)])):v;
window.C=clean(c);const s=document.createElement("script");s.src="app.js";document.body.append(s)
}).catch(()=>{document.querySelector("main").textContent="تعذر تحميل المحتوى، أعد المحاولة."});
