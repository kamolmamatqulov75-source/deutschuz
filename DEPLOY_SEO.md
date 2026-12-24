# DeutschUz saytini internetga joylash va Google qidiruviga chiqarish qo‘llanmasi

Sayt ichida texnik SEO to‘liq sozlangan:
- `<title>`, `<meta name="description">`, `<meta name="keywords">`
- Open Graph (Telegram/Facebook) va Twitter Card teglari
- JSON-LD Structured Data (`WebSite`, `Course`, `FAQPage`)
- `sitemap.xml` va `robots.txt`
- `manifest.json` va `assets/favicon.svg`
- Tez yuklanuvchi optimallashtirilgan rasmlar va toza HTML5 tuzilmasi

## Google qidiruvida chiqishi uchun 4 ta qadam:

1. **Bepul hostingga joylang** (masalan, Vercel, Netlify yoki GitHub Pages):
   - `/home/antigravity/nemis-tili/` papkasini GitHub repositoryga yuklang yoki Netlify Drop (https://app.netlify.com/drop) ga tashlang.
   - Masalan, sayt manzili `https://deutschuz.uz` yoki `https://sizning-saytingiz.netlify.app` bo‘ladi.

2. **Domen URL manzilini yangilang**:
   - `index.html`, `sitemap.xml` va `robots.txt` fayllaridagi `https://deutschuz.uz` manzilini o‘zingizning haqiqiy domeningizga almashtiring.

3. **Google Search Console ga qo‘shing**:
   - https://search.google.com/search-console sahifasiga kiring.
   - Saytingiz URL manzilini qo‘shing va tasdiqlash `<meta name="google-site-verification" ...>` kodini `index.html` dagi `<head>` ichiga joylashtiring.

4. **Sitemap yuboring va indekslanishni so‘rang**:
   - Search Console → **Sitemaps** bo‘limiga `sitemap.xml` deb yozib yuboring.
   - **URL Inspection** orqali bosh sahifa manzilini tekshirib, **Request Indexing** tugmasini bosing.
   - Odatda Google 3–14 kun ichida saytni qidiruv natijalariga qo‘shadi.
