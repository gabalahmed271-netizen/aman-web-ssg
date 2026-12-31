# موقع أمان + لوحة التحكم (Vercel)
1. اسم المشروع بيتكتب في admin/config.yml تلقائي وقت النشر. تأكد بس إن base_url هو دومين الموقع.
2. GitHub > Settings > Developer settings > OAuth Apps:
   - Homepage URL: https://www.amanssg.online
   - Authorization callback URL: https://www.amanssg.online/api/callback
3. Vercel > Settings > Environment Variables: أضف GITHUB_CLIENT_ID و GITHUB_CLIENT_SECRET ثم اعمل Redeploy.
4. الدخول: https://www.amanssg.online/admin/
