# موقع أمان + لوحة التحكم

1. ارفع محتويات هذا الفولدر على GitHub (فرع main).
2. في Netlify: Add new site ثم Import from Git. اترك Build command فارغًا، وPublish directory = `.`
3. ادخل decapbridge.com، واضغط Add site، واربطه بالـ repository ورابط موقع Netlify.
4. انسخ كود backend الذي يظهر لك وضعه مكان قسم backend في `admin/config.yml`، ثم احفظ (commit).
5. من DecapBridge ادعُ العميل بإيميله.
6. العميل يدخل على `موقعك/admin`، يعدّل، ثم يضغط Publish. التحديث يظهر بعد دقيقة أو دقيقتين.

ملاحظات: الموقع لا يعمل بفتح index.html مباشرة من الجهاز، لأنه يقرأ ملفات content.
للتجربة محليًا: `npx serve .`
