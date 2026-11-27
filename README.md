# COMSTORE

**Your Store. Your Brand.**

COMSTORE O‘zbekistondagi sotuvchilarga mustaqil online do‘kon ochish, katalog yuritish va xaridorlardan buyurtma olish imkonini beradi. Interfeys o‘zbek, rus va ingliz tillarida ishlaydi. Ommaviy do‘kon manzili `/shop/<slug>` ko‘rinishida.

## Windows’da ishga tushirish

Node.js 22 yoki 24 LTS, PowerShell va Supabase loyihasi kerak. Mahalliy Supabase ishlatsangiz, Docker Desktop’ni ham ishga tushiring.

```powershell
npm ci
Copy-Item .env.example .env.local
```

**Supabase Cloud** uchun Supabase Dashboard’da alohida loyiha oching. `.env.local` faylida `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` va `APP_URL` ni to‘ldiring. Supabase’ning eski loyihalarida `anon` kaliti publishable qiymati, `service_role` kaliti secret qiymati sifatida ishlaydi. Secret kalit serverga tegishli. Uni `NEXT_PUBLIC_` bilan belgilamang.

Ma’lumotlar bazasiga migratsiyalarni bir marta qo‘llash uchun Supabase CLI’dan foydalaning.

```powershell
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase db push
```

CLI o‘rniga Supabase SQL Editor’da `supabase/migrations` fayllarini raqam tartibida bajarish mumkin.

**Mahalliy Supabase** Docker Desktop ishga tushgan holda Supabase CLI orqali ochiladi.

```powershell
npx supabase start
npx supabase status
```

Chiqarilgan API URL, publishable va secret kalitlarni `.env.local` fayliga yozing. Birinchi ishga tushishda migratsiyalar qo‘llanadi. Mahalliy tasdiqlash va parolni tiklash xatlari CLI ko‘rsatgan Mailpit yoki Inbucket manzilida paydo bo‘ladi.

```powershell
npm run dev
```

Brauzerda `http://localhost:3000` ni oching. Hisob oching, xatdagi havolani tasdiqlang va onboarding orqali birinchi mahsulotni joylang. Do‘kon manzilini mehmon oynasida ochib, savatcha va buyurtmani tekshiring.

### Elektron pochta

Supabase Authentication → URL Configuration bo‘limida Site URL’ni `APP_URL` bilan bir xil qiling. Redirect URLs ro‘yxatiga quyidagilarni kiriting. Cloudflare uchun `http://localhost:3000` o‘rniga domeningizni yozing.

- `http://localhost:3000/auth/callback`
- `http://localhost:3000/auth/callback?next=/reset-password`

Email provider’da tasdiqlashni yoqing. Standart Supabase shablonlari PKCE oqimi bilan ishlaydi. Havola boshqa brauzerda ham ochilishi kerak bo‘lsa, Email Templates bo‘limida tasdiqlash va tiklash shablonlariga quyidagi havolalarni mos ravishda joylang.

```text
{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email
{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery
```

Ommaviy ro‘yxatdan o‘tish uchun Supabase Auth’da o‘zingizning SMTP provayderingizni ulang. Supabase’ning ichki SMTP xizmati ishlab chiqish sinovlari uchun mo‘ljallangan va tashqi xaridorlar uchun jo‘natishni cheklaydi. [Supabase SMTP qo‘llanmasi](https://supabase.com/docs/guides/auth/auth-smtp)

### Administrator va to‘lovlar

Administrator hisobini odatiy usulda ro‘yxatdan o‘tkazing va emailini tasdiqlang. Supabase Auth → Users bo‘limidan shu hisobning UUID qiymatini oling. Faqat loyiha egasi sifatida SQL Editor’da quyidagini bajaring.

```sql
update public.profiles
set role = 'admin'
where id = 'CONFIRMED_USER_UUID'::uuid;
```

`/admin/settings` da yordam pochtasi va to‘lov yo‘riqnomasini kiriting. `PAYMENT_INSTRUCTIONS` va `CONTACT_EMAIL` o‘zgaruvchilari administrator hali qiymat kiritmagan muhitlar uchun ixtiyoriy boshlang‘ich sozlamalar. Sotuvchi to‘lovni tashqarida amalga oshirib, tranzaksiya raqamini yuboradi. Administrator yozuvni mustaqil tekshirib, `/admin/payments` sahifasida tasdiqlaydi yoki rad etadi.

| Tarif | Narx | Aktiv mahsulot |
| --- | ---: | ---: |
| Start | 29 900 so‘m / 30 kun | 10 |
| Pro | 49 900 so‘m / 30 kun | 100 |
| Business | 99 900 so‘m / 30 kun | 1 000 |

Oylik muddat 720 soat, yillik muddat 365 kun davom etadi. Amaldagi yoki navbatdagi pullik muddat bo‘lsa, yangisi oxirgi muddat yakunida boshlanadi. Tasdiqlashni qayta yuborish ikkinchi obuna yaratmaydi. PostgreSQL soati orqali samarali tarif har so‘rovda hisoblanadi. Obuna tugaganda ommaviy savdo to‘xtaydi. Yangilangach katalog tiklanadi.

### Ilova yaratish, topshirish va tahlillar

Ko‘rinish menyusida Tizim, Yorug‘ yoki Qorong‘i rejimini tanlang. Tanlov shu brauzerda saqlanadi. «Animatsiyalarni kamaytirish» o‘tishlar va 3D sahnani to‘xtatadi. Tizimda kamaytirilgan harakat yoqilganida ilova ham shu sozlamaga amal qiladi.

`/trial` savolnomasi brend, katalog yo‘nalishi, tarif va loyiha hajmini tanlash orqali alohida do‘kon-ilova yaratadi. Mini ilovaga 5 soat, katta ilovaga 24 soat ajratiladi. Toshkent vaqti bilan 21:00 dan 09:00 gacha sanoq eng yaqin 09:00 da boshlanadi. Vitrina va sinov xaridi darhol ishlaydi. Muddat loyiha bilan saqlanadi.

`/pricing` da Start, Pro va Business uchun oylik yoki yillik xarid mavjud. `Buy` bo‘limida mini loyiha $89, katta loyiha $259–$899. Mustaqil namunalarni `/templates` bo‘limida oching. Sotuvchi xaridi kabinetdagi to‘lovga o‘tadi. Mehmon va Buy xarid so‘rovlari sozlangan Supabase orqali administratorga yetkaziladi.

Ilovani ulashish katalogning joriy nusxasini havolaga joylaydi. Ilova havolasi saytning kirish ruxsatlariga amal qiladi. Sinov savatchasi, tanlanganlar, xabarlar, buyurtmalar va tahlil shu brauzerda saqlanadi. ZIP’ni ochib `index.html` orqali ilovani qurilmada ishlating. ZIP fayllarini HTTPS statik hostingga joylasangiz, bosh ekranga o‘rnatish va oflayn ochish ham ishlaydi. Business rejimida brauzer do‘konning rasmlari va narxlaridan yuklab olinadigan qisqa promo video yaratadi.

Haqiqiy sotuvchi hisoblari, xaridor buyurtmalari va umumiy ma’lumotlar uchun Supabase migratsiyalarini raqam tartibida qo‘llang. `202611220002_annual_and_enquiries.sql` yillik to‘lov va Business mijozlar qutisini qo‘shadi. Yillik narx oylik narxning 12 baravari, muddat tasdiqlangach 365 kun. Yillik muddat amaldagi pullik muddat ortidan boshlanadi. Haqiqiy uzluksiz xizmat va tiklash kafolati xizmat shartnomasida belgilanadi.

Yangi pullik sinovlar yopilgan. `202611230001_end_paid_trials.sql` migratsiyasi avval berilgan muddatlarni saqlaydi. Real sotuvchining tahlili Toshkent vaqti bilan Bugun, Kecha, 7 kun va 30 kun uchun bazadan hisoblanadi. Business vitrinasi mijoz xabarini sotuvchining `/dashboard/customers` qutisiga yozadi. Ulangan Telegram bot ham nusxasini yuboradi.

### Telegram

Telegram’da bot yarating. `TELEGRAM_BOT_TOKEN`, `TELEGRAM_BOT_USERNAME` va tasodifiy `TELEGRAM_WEBHOOK_SECRET` ni server muhitiga qo‘ying. Bot uchun `APP_URL` ommaviy HTTPS domen bo‘lishi kerak. Mahalliy checkout bot sozlamasisiz ham buyurtmani saqlaydi.

Webhook’ni PowerShell 7 orqali botga ro‘yxatdan o‘tkazing.

```powershell
$ComstoreUrl = Read-Host "COMSTORE HTTPS manzili"
$ComstoreBotToken = Read-Host "Bot tokeni" -MaskInput
$ComstoreHookSecret = Read-Host "Serverdagi webhook siri" -MaskInput
$ComstorePayload = @{
  url = "$ComstoreUrl/api/telegram/webhook"
  secret_token = $ComstoreHookSecret
  allowed_updates = @("message")
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "https://api.telegram.org/bot$ComstoreBotToken/setWebhook" -ContentType "application/json" -Body $ComstorePayload
Remove-Variable ComstoreBotToken, ComstoreHookSecret, ComstorePayload
```

Sotuvchi dashboard sozlamalarida **Telegram’ni ulash** ni tanlaydi va bir martalik havola orqali botdagi **Start** tugmasini bosadi. Bot faqat tasdiqlangan shaxsiy chatga yuboradi. Buyurtma avval bazaga yoziladi. Bildirishnoma yuborilmasa, sotuvchi buyurtma sahifasidan qayta urinishi mumkin. [Telegram Bot API](https://core.telegram.org/bots/api#setwebhook)

## Cloudflare Workers’ga joylash

Next.js App Router server sahifalari, Server Actions, route handler, cookie va proxy’dan foydalanadi. `@opennextjs/cloudflare` ularni Worker formatiga yig‘adi. `wrangler.jsonc` dagi Worker nomi va `WORKER_SELF_REFERENCE.service` qiymatini bir xil saqlang. `npm run cf:build` Worker’ga Next.js dotenv qiymatlari qo‘shilishini bartaraf qiladi. Worker sozlamalari Cloudflare bindings orqali beriladi.

1. Cloudflare’da Workers & Pages bo‘limidan `workers.dev` manzilini yoki COMSTORE domeningizni belgilang. `wrangler.jsonc` ga `"vars": { "APP_URL": "https://your-worker.your-account.workers.dev" }` qo‘shing.
2. Supabase’da shu manzil uchun email redirect URL’larini sozlang.
3. Wrangler’da hisobga kiring. Supabase qiymatlarini Worker sezgir o‘zgaruvchilari sifatida saqlang. Telegram ishlatilsa, uning uchta qiymatini ham shu usulda kiriting.
4. Worker’ni yig‘ing, yuklash o‘lchamini tekshiring va joylang.

```powershell
npx wrangler login
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_PUBLISHABLE_KEY
npx wrangler secret put SUPABASE_SECRET_KEY
npm run cf:build
npx wrangler deploy --dry-run
npm run cf:deploy
```

Joylangan HTTPS manzilida ro‘yxatdan o‘tish, rasmlar va mehmon buyurtmasini tekshiring. Worker loglarida CPU, tashqi so‘rov va xato ko‘rsatkichlarini kuzating. Worker preview uchun `.dev.vars` ga mahalliy yoki sinov Supabase qiymatlarini kiriting va `APP_URL=http://localhost:8787` bilan `npm run cf:preview` ni ishga tushiring. Shu portni email redirect ro‘yxatiga ham qo‘shing.

### Bepul tarif chegaralari

- **Cloudflare Workers Free.** Kuniga 100 000 Worker so‘rovi, HTTP so‘rovi uchun 10 ms CPU, isolate uchun 128 MB xotira va so‘rovga 50 ta subrequest. Amaldagi hujjatda Worker yuklovi uchun siqilmagan 64 MiB chegara berilgan. Uzoq davom etadigan tarmoq kutishi CPU hisobiga kirmaydi. SSR va sovuq start yukini joylangan Worker loglarida o‘lchang. [Workers limitlari](https://developers.cloudflare.com/workers/platform/limits/) · [Next.js qo‘llanmasi](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- **Supabase Free.** 500 MB ma’lumotlar bazasi, 1 GB Storage, 5 GB egress, 50 000 oylik aktiv Auth foydalanuvchisi. Bepul loyihalar faollik bo‘lmaganda pauzaga tushishi mumkin. Media uchun 3 MB fayl chegarasi va brauzerda optimallashtirish ishlatiladi. [Supabase tariflari](https://supabase.com/pricing)
- **SMTP va domen.** `workers.dev` manzili bilan alohida domen xarajatisiz boshlash mumkin. SMTP provayderining jo‘natish limiti va shaxsiy domen narxi tanlangan xizmatga bog‘liq.
- **Sinov uchun Node.js hosting.** Worker CPU chekloviga duch kelsangiz, ayni Next.js loyihasini `npm ci && npm run build` va `npm start` bilan Node.js serverida ham ishga tushirish mumkin. Render Free 15 daqiqa faollik bo‘lmaganda xizmatni uxlatadi va workspace’ga oyiga 750 soat beradi. Render ushbu tarifni production xizmatlari uchun tavsiya qilmaydi. [Render Free limitlari](https://render.com/docs/free)

## Tekshiruvlar

```powershell
npm run typecheck
npm run build
npm run cf:build
```

Izolyatsiyalangan sinov Supabase bazasiga migratsiyalarni qo‘llagach, SQL tekshiruvini PostgreSQL egasi sifatida ishga tushiring. Namuna yozuvlari tranzaksiya yakunida bekor qilinadi.

```powershell
psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -f supabase/tests/commerce.sql
psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -f supabase/tests/launch_trials.sql
psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -f supabase/tests/annual_and_enquiries.sql
```

Tekshiruv Start limitini, buyurtma summasining bazadan olinishi va qoldiqni, to‘lovning bir marta tasdiqlanishini, muddat tugashini, qayta faollashishni va do‘konlar ma’lumotlari ajratilishini qamraydi.

## Tuzilma

| Yo‘l | Vazifasi |
| --- | --- |
| `src/app` | Ommaviy sayt, sotuvchi dashboardi, admin paneli, do‘kon va HTTP endpointlar |
| `src/actions` | Zod bilan tekshiriladigan server amallari |
| `src/lib/i18n.ts` | O‘zbekcha, ruscha va inglizcha tarjima, sana va UZS formati |
| `src/lib/integrations.ts` | Qo‘lda to‘lov provayderi, Telegram va keyingi AI provayderi uchun interfeys |
| `supabase/migrations` | Sahifalar ishlatadigan RLS, tarif, checkout va bildirishnoma funksiyalari |
| `supabase/tests/commerce.sql` | SQL regressiya sinovi |

Buyurtma narxi va qoldig‘i do‘kon satri bloklangan tranzaksiyada qayta tekshiriladi. Bir xil checkout kaliti takror yuborilsa, avvalgi buyurtma qaytadi. Katalog limitlari, obuna ruxsatlari va admin rollari bazada nazorat qilinadi. To‘g‘ridan-to‘g‘ri jadvallarga yozish vakolati odatiy sessiyalarga berilmagan. Rasmlar autentifikatsiyalangan yuklash marshrutidan o‘tadi va ommaviy katalog uchun xizmat qiladigan Storage bucket’ga joylanadi.

`store_domains` jadvali keyinchalik tasdiqlangan domenlarni do‘konlarga bog‘lash uchun tayyor. Hozirgi routing `/shop/<slug>` orqali ishlaydi. Click, Payme va AI provayderi keyinchalik `integrations.ts` integratsiya interfeyslariga ulanadi. AI kaliti faqat server muhitida turadi. Shablon galereyasida ko‘rsatiladigan mahsulotlar uchun original rasmlar yaratilgan. Seller dashboardi bazadagi buyurtma va katalog qiymatlarini ko‘rsatadi.

Savdo sahifalaridagi fon fotosuratlari Pexels’dan olingan. [Onlayn xarid](https://www.pexels.com/photo/6214476/) · [Buyurtmalarni tayyorlash](https://www.pexels.com/photo/4481259/).


## Namuna va sozlamalar

`/templates` sahifasida uch do‘kon, Manzil Spaces bron tizimi, Kadr Studio reklama briflari, Chorsu Market va Orbit Campus o‘quv portali bor. Bron, sinov buyurtmasi, kurs natijasi va namuna tahlili ishlatilayotgan brauzerga saqlanadi. Bitta brauzerda ikki oynadan bir joyni ayni vaqtga bron qilish ikkinchi yozuv yaratmaydi. Namuna sinovi namunaning asosiy ma’lumotlaridan alohida yuritiladi.

Birinchi tashrif so‘rovnomasini keyinroq `/settings` orqali davom ettirish mumkin. Rang, rejim, til, murojaat uslubi va harakat sozlamalari shu sahifada boshqariladi. To‘lov xizmati ulanmagan muhitda xaridor o‘z tanlovini narx va loyiha tafsilotlari bilan matn fayli sifatida yuklab oladi.

Yangi namuna fotosuratlari. [Manzil Spaces](https://images.unsplash.com/photo-1497366754035-f200968a6e72) · [Kadr Studio](https://images.unsplash.com/photo-1492619375914-88005aa9e8fb) · [Orbit Campus](https://www.pexels.com/photo/3184291/).
