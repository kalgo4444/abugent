# Abugent

Abugent — bu bitta foydalanuvchi uchun mo'ljallangan, o'zingizning serveringizda ishlaydigan shaxsiy AI agent. U veb-chat, fayl yuklash, tashqi vositalar (MCP), Telegram bot va rejali (cron) vazifalarni bitta tizimga birlashtiradi.

## Qanday muammoni hal qiladi

Odatda AI bilan ishlash uchun bir nechta alohida xizmat va interfeysdan foydalanasiz: bitta chat, boshqa joyda avtomatlashtirish, yana alohida bildirishnomalar. Abugent bularning barchasini o'zingiz boshqaradigan bitta joyga yig'adi:

- **Ma'lumotlaringiz o'zingizda qoladi.** Hizmat bulutda emas, sizning serveringizda ishlaydi, shuning uchun suhbatlar, kalitlar va fayllar tashqariga chiqmaydi.
- **Bitta agent, hamma kanalda bir xil ishlaydi.** Veb-chat, Telegram va rejali vazifalar bitta agent mantiqi orqali o'tadi — hamma joyda bir xil xulq-atvor.
- **Agentni asboblar bilan kengaytirish.** Agent faqat matn emas, tashqi tizimlar bilan ham ishlay oladi (MCP serverlar orqali), internetda qidiruv qila oladi va fayllarni o'qiy oladi.
- **Avtomatik ishlash.** Qo'lda yozmasdan, belgilangan vaqtda o'z-o'zidan ishlaydigan vazifalar tuzib, natijani Telegramga keltirish mumkin.

## Asosiy imkoniyatlar

### Interfeys (UI)

- Interfeys tili — ingliz tili.
- Light va dark rejimni almashtiruvchi tugma bo'ladi; tanlov brauzerda saqlanadi.
- Har bir kutish holatida loading ko'rsatiladi: sahifa va suhbatlar ro'yxati (skeleton), xabar yuborish, agent javobini kutish, qidiruv, fayl yuklash, sozlamalarni saqlash. Jarayon davomida tugma qayta bosilmaydi.

### Veb-chat

- Suhbatni boshlang, yozing va agent javobini oqimli (stream) ko'rinishda oling.
- Har bir suhbat avtomatik ravishda birinchi xabardan sarlavha oladi.
- Agent oxirgi 30 ta xabarni kontekst sifatida eslab turadi.
- Yuborilgan xabarni tahrirlash yoki javobni qayta yaratish mumkin.
- Javobni to'xtatish mumkin; tugallanmagan holati saqlanib qoladi.

- Ovozli kiritish: mikrofon tugmasi bosiladi, nutq matnga aylanadi va yuborishdan oldin tahrirlash mumkin.
- Minimalistik dizayn: xabarlar ustuni va yozish maydoni keng. Yozish maydoni matn ko'paygan sari kattalashadi, maksimal balandlikka yetgach ichida scroll bo'ladi.
- Suhbat oynasida uzun matnni scroll qilib o'qish mumkin.
- Deep search tugmasi (toggle): yoqilganda agent bir nechta qidiruv so'rovi yuboradi, manbalarni solishtiradi va javobda havolalarni ko'rsatadi (standart: o'chirilgan).

### Fayl yuklash va o'qish

- Bir xabarga 20 tadan, har biri 10 MB gacha fayl biriktiriladi.
- Qo'llab-quvvatlanadi: rasmlar (PNG, JPEG, GIF, WebP), PDF va matnli fayllar (TXT, MD, CSV).
- Yuklangan faylni agent kontekst sifatida oladi va tahlil qiladi.

### Internetdan qidiruv

- Har bir xabarda yoqilishi/o'chirilishi mumkin (standart: yoqilgan).
- Faqat o'rnatilgan qidiruv funksiyasi bor AI provayderlarida ishlaydi.

- Agent internetdan o'zi qidira oladi: veb-chat, Telegram va rejali vazifalarda (masalan, ob-havo yoki yangiliklar xulosasi uchun).
### Tashqi vositalar (MCP)

- Agentga tashqi vositalarni ulash mumkin: HTTP orqali yoki mahalliy buyruq (stdio) orqali.
- Bu orqali agent faqat suhbat emas, boshqa dasturlar va xizmatlar bilan ham amal bajaradi.
- Agent barcha ulangan vositalarga to'liq ruxsat bilan, qo'shimcha tasdiq so'ramay ishlaydi.
- Vositalarning maxfiy ma'lumotlari (kalitlar, headerlar) shifrlangan holda saqlanadi va faqat server tomonida ochiladi.
- Ishlamayotgan vosita xatolikka sabab bo'lmasdan o'tkazib yuboriladi.

### Telegram bot

- Shaxsiy Telegram botingizni ulab, agent bilan telefon orqali gaplashish mumkin.
- Faqat bitta ruxsat etilgan Telegram foydalanuvchi ID raqamiga javob beradi — begonalar ishlata olmaydi.
- Matn, rasm va hujjat qabul qiladi; olingan fayl ham agentga uzatiladi.
- Uzun javoblar Telegram chegarasiga mos qilib bo'lib yuboriladi.
- Sozlamalar har 10 soniyada qayta tekshiriladi — botni qayta ishga tushirmay yangilanadi.

### Rejali vazifalar (cron)

- Belgilangan vaqtda avtomatik ishlaydigan vazifa tuziladi (cron ifodasi yoki tayyor jadval).
- Masalan: "har kuni ertalab ob-havo xulosasini yoz" yoki haftalik hisobot tayyorlash.
- Interfeysda vaqt 12 soatlik formatda (AM/PM) kiritiladi va ko'rsatiladi, masalan `9:00 AM`, `6:30 PM`. Cron ifodasining o'zi standart (24 soatlik) ko'rinishda qoladi.
- Vazifaning natijasi suhbat sifatida saqlanadi va, xohlasangiz, Telegramga yuboriladi.
- Bir vaqtning o'zida bitta vazifa ikki marta ishga tushmaydi (overlap himoyasi).
- Jadval serverning vaqt mintaqasida ishlaydi; vazifalar har daqiqada qayta yuklanadi.

### Sozlamalar

- **AI provayderi:** faqat bitta provayder faol bo'ladi maxshur ai provider lar bo'ladi va modelni tanlash mumkin. Veb-chat, Telegram va rejali vazifalar shu provayderdan foydalanadi.
- **Agent ko'rsatmalari:** agentning tizim xabariga qo'shiladigan maxsus qoidalar — hamma kanalda bir xil amal qiladi.
- **Telegram sozlamalari:** bot tokeni va ruxsat etilgan foydalanuvchi ID raqami.
- Barcha kalitlar va maxfiy ma'lumotlar shifrlangan saqlanadi va brauzerga faqat oxirgi 4 belgisi ko'rsatiladi.

## Qanday ishlaydi

### Umumiy oqim
Barcha kanallar (veb-chat, Telegram, cron) bitta agent ishlatish nuqtasiga kelib ulanadi. Foydalanuvchi xabari qaysi kanaldan kelishidan qat'i nazar, quyidagicha ishlov beriladi:

1. Xabar va unga biriktirilgan fayllar suhbatga saqlanadi.
2. Agent oxirgi 30 ta xabarni o'qib, kontekst yaratadi.
3. Faol provayderning modeli chaqiriladi; agent ko'rsatmalari va mavjud MCP vositalari tizim xabariga qo'shiladi.
4. Agar yoqilgan bo'lsa, internet qidiruv vositasi ham qo'shiladi.
5. Javob bosqichma-bosqich (stream) qaytariladi va yakunida saqlanadi.
6. Vosita chaqirishlari maksimal 10 qadam bilan cheklanadi, so'ng agent to'xtaydi.

### Xavfsizlik va autentifikatsiya

- Dastur faqat tizimga kirgan foydalanuvchi uchun ochiq; kirish sahifasidan boshqa hamma sahifa va so'rovlar himoyalangan.
- Kirish parolga asoslangan, sessiya cookie orqali saqlanadi.
- O'zgartiruvchi so'rovlar (POST/PATCH/DELETE) bir xil manbadan kelgani tekshiriladi.
- Kirishda shubhali ko'p urinishlarga qarshi tezlik cheklovi ishlatiladi.

### Ma'lumotlar

- Suhbatlar, xabarlar, vazifalar va sozlamalar serverdagi ma'lumotlar bazasida saqlanadi.
- Yuklangan fayllar alohida papkada, tasodifiy nom bilan saqlanadi va xabarlarga bog'lanadi.
- Telegram tokeni, provayder kalitlari va MCP maxfiy ma'lumotlari shifrlangan holda yoziladi.

Xulosa qilib aytganda, Abugent — bu sizning shaxsiy, faqat o'zingizga tegishli AI agentingiz boshqaruv paneli: u bilan veb-brauzerda gaplashasiz, Telegramda davom ettirasiz, fayl yuklaysiz, tashqi vositalarni ulaysiz va belgilangan vaqtda o'zi ishlaydigan vazifalar qilasiz.