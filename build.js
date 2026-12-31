const fs=require("fs");
const {seo,hero}=JSON.parse(fs.readFileSync("content/site.json","utf8"));
const e=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
let h=fs.readFileSync("index.html","utf8").replace(/<title>.*?<\/title>/,()=>`<title>${e(seo.title)}</title>`);
const set=(k,v)=>h=h.replace(new RegExp(`((?:name|property)="${k}" content=")[^"]*`),(m,p)=>p+e(v));
set("description",seo.description);set("og:title",seo.title);set("og:description",seo.description);set("og:image","https://www.amanssg.online/assets/img/share.jpg");
fs.writeFileSync("index.html",h);

const {VERCEL_GIT_REPO_OWNER:owner,VERCEL_GIT_REPO_SLUG:repo}=process.env;
if(owner&&repo){const f="admin/config.yml";fs.writeFileSync(f,fs.readFileSync(f,"utf8").replace("repo: GITHUB_USER/REPO_NAME",()=>`repo: ${owner}/${repo}`))}
