(function(root){
'use strict';
const META={fa:{locale:'fa-IR',dir:'rtl'},en:{locale:'en-US',dir:'ltr'},ar:{locale:'ar',dir:'rtl'},tr:{locale:'tr-TR',dir:'ltr'}};
const DATA=String.raw`خانه|Home|الرئيسية|Ana sayfa
فضای کاری|Workspace|مساحة العمل|Çalışma alanı
دستگاه‌ها و ابزارها|Devices & tools|الأجهزة والأدوات|Cihazlar ve araçlar
استودیوی چاپ|Print Studio|استوديو الطباعة|Yazdırma stüdyosu
دستیار هوشمند|Smart Assistant|المساعد الذكي|Akıllı asistan
صف چاپ|Print Queue|قائمة الطباعة|Yazdırma kuyruğu
اتصال چاپگر|Printer connection|اتصال الطابعة|Yazıcı bağlantısı
چاپگرها|Printers|الطابعات|Yazıcılar
قالب‌های آماده|Templates|القوالب الجاهزة|Hazır şablonlar
تنظیمات|Settings|الإعدادات|Ayarlar
تنظیمات برنامه|App settings|إعدادات التطبيق|Uygulama ayarları
ترجیحات|Preferences|التفضيلات|Tercihler
حریم خصوصی و سازگاری|Privacy & compatibility|الخصوصية والتوافق|Gizlilik ve uyumluluk
زبان برنامه|App language|لغة التطبيق|Uygulama dili
ظاهر|Appearance|المظهر|Görünüm
تیره (پیشنهادی)|Dark (recommended)|داكن (موصى به)|Koyu (önerilen)
روشن|Light|فاتح|Açık
هم‌رنگ سیستم|Follow system|مطابقة النظام|Sistemle aynı
کاغذ پیش‌فرض|Default paper|الورق الافتراضي|Varsayılan kâğıt
ذخیرهٔ ترجیحات|Save preferences|حفظ التفضيلات|Tercihleri kaydet
خروجی تنظیمات|Export settings|تصدير الإعدادات|Ayarları dışa aktar
بازگشت به پیش‌فرض|Reset to defaults|استعادة الافتراضي|Varsayılana sıfırla
پاک‌کردن همهٔ فایل‌های این نشست|Clear all session files|مسح كل ملفات الجلسة|Oturumdaki tüm dosyaları temizle
چاپ، دقیقاً به روش تو.|Print, your way.|اطبع بطريقتك.|Tam istediğin gibi yazdır.
فایل را اضافه کن، هوشمندانه آماده‌اش کن و با روش سازگار چاپ کن.|Add files, prepare them intelligently, and print using a compatible method.|أضف الملفات وجهّزها بذكاء واطبع بطريقة متوافقة.|Dosyaları ekle, akıllıca hazırla ve uyumlu yöntemle yazdır.
تنظیم دستی|Manual setup|إعداد يدوي|Elle ayarla
درگ و رها کن|Drag & drop|اسحب وأفلت|Sürükle ve bırak
فایل یا چند فایل را همین‌جا اضافه کن.|Drop one or more files here.|أفلت ملفًا أو عدة ملفات هنا.|Bir veya daha fazla dosyayı buraya bırak.
چاپ دستی|Manual print|طباعة يدوية|Elle yazdır
کاغذ، جهت، حاشیه و تنظیمات را انتخاب کن.|Choose paper, orientation, margins and options.|اختر الورق والاتجاه والهوامش والإعدادات.|Kâğıt, yön, kenar boşluğu ve seçenekleri belirle.
با هوش مصنوعی|With AI|بالذكاء الاصطناعي|Yapay zekâ ile
درخواستت را بنویس تا پیشنهاد بگیری.|Describe your request to get suggestions.|اكتب طلبك للحصول على اقتراحات.|Öneri almak için isteğini yaz.
افزودن فایل|Add files|إضافة ملفات|Dosya ekle
PDF، تصویر، متن و فایل‌های متنی جدولی|PDF, images, text and tabular files|ملفات PDF والصور والنصوص والملفات الجدولية|PDF, görsel, metin ve tablo dosyaları
چندفایلی|Multiple files|ملفات متعددة|Çoklu dosya
فایل‌ها را اینجا رها کن|Drop files here|أفلت الملفات هنا|Dosyaları buraya bırak
یا از حافظهٔ گوشی و کامپیوتر انتخاب کن|Or choose from your phone or computer|أو اختر من ذاكرة الهاتف أو الكمبيوتر|Ya da telefonundan veya bilgisayarından seç
انتخاب فایل از دستگاه|Choose files|اختيار ملفات من الجهاز|Cihazdan dosya seç
نمای کلی|Overview|نظرة عامة|Genel bakış
وضعیت این نشست|This session|حالة هذه الجلسة|Bu oturum
محلی|Local|محلي|Yerel
فایل افزوده|Files added|ملفات مضافة|Eklenen dosya
کار در صف|Jobs in queue|مهام في القائمة|Kuyruktaki işler
آمادهٔ بررسی|Ready to review|جاهز للمراجعة|İncelemeye hazır
شروع سریع|Quick start|بدء سريع|Hızlı başlangıç
آماده‌سازی هوشمند|Smart preparation|التهيئة الذكية|Akıllı hazırlık
بررسی روش اتصال|Check connection|تحقق من الاتصال|Bağlantıyı kontrol et
تنظیمات چاپ|Print settings|إعدادات الطباعة|Yazdırma ayarları
فایل‌های انتخاب‌شده|Selected files|الملفات المحددة|Seçilen dosyalar
برای بازبینی، تنظیم یا چاپ یک فایل را انتخاب کن.|Select a file to review, configure or print.|اختر ملفًا لمراجعته أو ضبطه أو طباعته.|İncelemek, ayarlamak veya yazdırmak için dosya seç.
＋ فایل جدید|＋ New file|＋ ملف جديد|＋ Yeni dosya
استودیوی آماده‌سازی چاپ|Print preparation studio|استوديو تجهيز الطباعة|Yazdırma hazırlık stüdyosu
تنظیمات صفحه|Page settings|إعدادات الصفحة|Sayfa ayarları
برای پیش‌نمایش و خروجی قابل چاپ|For preview and printable output|للمعاينة والإخراج القابل للطباعة|Önizleme ve yazdırılabilir çıktı için
قابل ویرایش|Editable|قابل للتعديل|Düzenlenebilir
اندازه کاغذ|Paper size|حجم الورق|Kâğıt boyutu
جهت|Orientation|الاتجاه|Yön
عمودی|Portrait|عمودي|Dikey
افقی|Landscape|أفقي|Yatay
رنگ|Color|اللون|Renk
رنگی|Color|ملون|Renkli
سیاه‌وسفید|Black & white|أبيض وأسود|Siyah-beyaz
چاپ دورو|Double-sided|الطباعة على الوجهين|Çift taraflı
یک‌رو|Single-sided|وجه واحد|Tek taraflı
دورو|Double-sided|على الوجهين|Çift taraflı
مقیاس|Scaling|التحجيم|Ölçekleme
متناسب با صفحه|Fit to page|ملاءمة الصفحة|Sayfaya sığdır
اندازهٔ اصلی|Actual size|الحجم الأصلي|Gerçek boyut
کوچک‌سازی|Shrink|تصغير|Küçült
حاشیه|Margins|الهوامش|Kenar boşlukları
استاندارد|Standard|قياسي|Standart
باریک|Narrow|ضيقة|Dar
پهن|Wide|واسعة|Geniş
بدون حاشیه|Borderless|بلا هوامش|Kenarlıksız
نسخه|Copies|النسخ|Kopya
ستون متن|Text columns|أعمدة النص|Metin sütunları
تک‌ستونه|One column|عمود واحد|Tek sütun
دوستونه|Two columns|عمودان|İki sütun
چهارستونه|Four columns|أربعة أعمدة|Dört sütun
کیفیت|Quality|الجودة|Kalite
پیش‌نویس|Draft|مسودة|Taslak
بالا|High|عالٍ|Yüksek
به‌روزرسانی پیش‌نمایش|Refresh preview|تحديث المعاينة|Önizlemeyi yenile
چاپ فایل انتخاب‌شده|Print selected file|طباعة الملف المحدد|Seçili dosyayı yazdır
فایل انتخاب‌شده|Selected file|الملف المحدد|Seçilen dosya
هنوز فایلی انتخاب نشده|No file selected yet|لم يتم تحديد ملف بعد|Henüz dosya seçilmedi
پیش‌نمایش چاپ|Print preview|معاينة الطباعة|Yazdırma önizlemesi
یک فایل انتخاب کن تا پیش‌نمایش اینجا ظاهر شود.|Select a file to see its preview here.|اختر ملفًا لتظهر معاينته هنا.|Önizlemesini görmek için dosya seç.
چیدمان چند عکس در یک برگ|Multiple photos on one page|ترتيب صور متعددة في صفحة|Tek sayfada birden çok fotoğraf
تعداد عکس در هر برگ|Photos per page|عدد الصور في الصفحة|Sayfa başına fotoğraf
ساخت PDF چندعکسی|Create multi-photo PDF|إنشاء PDF متعدد الصور|Çoklu fotoğraflı PDF oluştur
از خواسته‌ات تا تنظیمات چاپ.|From request to print settings.|من طلبك إلى إعدادات الطباعة.|İsteğinden yazdırma ayarlarına.
درخواست چاپ|Print request|طلب الطباعة|Yazdırma isteği
چه چیزی می‌خواهی چاپ کنی؟ دستور چاپ را اینجا بنویس…|What would you like to print? Describe it here…|ماذا تريد أن تطبع؟ اكتب تعليمات الطباعة هنا…|Ne yazdırmak istiyorsun? İsteğini buraya yaz…
درخواست‌های آماده|Quick prompts|طلبات جاهزة|Hazır istekler
تحلیل و پیشنهاد|Analyze & suggest|تحليل واقتراح|Analiz et ve öner
چه کارهایی انجام می‌دهد؟|What can it do?|ماذا يمكنه أن يفعل؟|Neler yapabilir?
موتور تصمیم‌یار آفلاین|Offline decision engine|محرك قرارات دون اتصال|Çevrimdışı karar motoru
کارهای این نشست|Jobs in this session|مهام هذه الجلسة|Bu oturumdaki işler
کشف چاپگر|Find printers|اكتشاف الطابعات|Yazıcıları bul
کشف و انتخاب چاپگر|Discover and select a printer|اكتشاف الطابعة واختيارها|Yazıcıyı bul ve seç
شبکه (mDNS / IP دستی)|Network (mDNS / manual IP)|الشبكة (mDNS / IP يدوي)|Ağ (mDNS / elle IP)
پروتکل|Protocol|البروتوكول|Protokol
شمارهٔ درگاه|Port number|رقم المنفذ|Bağlantı noktası
چاپ سیستم|System printing|طباعة النظام|Sistem yazdırma
بانک شناسایی و سازگاری|Identification & compatibility|قاعدة التعرف والتوافق|Tanımlama ve uyumluluk
دستگاه‌های پیداشده|Discovered devices|الأجهزة المكتشفة|Bulunan cihazlar
چاپ از طریق سیستم‌عامل|Print through the operating system|الطباعة عبر نظام التشغيل|İşletim sistemi üzerinden yazdır
سند اداری|Office document|مستند مكتبي|Ofis belgesi
صرفه‌جویی|Save paper|توفير|Tasarruf
چاپ تصویر|Photo printing|طباعة الصور|Fotoğraf yazdırma
جزوه|Booklet|كتيّب|Kitapçık
فاکتور|Invoice|فاتورة|Fatura
سفارشی|Custom|مخصص|Özel
نسخهٔ ۱.۷.۰ · چاپ شبکهٔ IPP · PDF چندعکس|Version 1.7.0 · IPP network printing · Multi-photo PDF|الإصدار 1.7.0 · طباعة شبكة IPP · PDF متعدد الصور|Sürüm 1.7.0 · IPP ağ yazdırma · Çoklu fotoğraf PDF
پیش‌نمایش PDF در مرورگر · چاپ از نمایشگر PDF|PDF preview in browser · print from PDF viewer|معاينة PDF في المتصفح · الطباعة من عارض PDF|Tarayıcıda PDF önizleme · PDF görüntüleyicisinden yazdır
پیش‌نمایش تصویر و چاپ|Image preview and printing|معاينة الصور والطباعة|Görsel önizleme ve yazdırma
نمایش متن و چاپ|Text preview and printing|معاينة النص والطباعة|Metin önizleme ve yazdırma
برای پیش‌نمایش، ابتدا به PDF تبدیل کن|Convert to PDF for preview|حوّله إلى PDF أولًا للمعاينة|Önizleme için önce PDF’ye dönüştür
فایل از این نشست حذف شد.|File removed from this session.|تمت إزالة الملف من هذه الجلسة.|Dosya bu oturumdan kaldırıldı.
انتخاب و پیش‌نمایش|Select and preview|تحديد ومعاينة|Seç ve önizle
حذف فایل|Remove file|إزالة الملف|Dosyayı kaldır
حذف از صف|Remove from queue|إزالة من القائمة|Kuyruktan kaldır
در صف|Queued|في القائمة|Kuyrukta
در حال ارسال|Sending|جارٍ الإرسال|Gönderiliyor
پنجرهٔ چاپ باز شد|Print dialog opened|تم فتح نافذة الطباعة|Yazdırma penceresi açıldı
ارسال شد|Sent|تم الإرسال|Gönderildi
ناموفق|Failed|فشل|Başarısız
چاپ|Print|طباعة|Yazdır
چاپ دوباره|Print again|إعادة الطباعة|Yeniden yazdır
فایل به صف اضافه شد.|File added to the queue.|تمت إضافة الملف إلى القائمة.|Dosya kuyruğa eklendi.
این فایل از قبل در صف است.|This file is already in the queue.|هذا الملف موجود بالفعل في القائمة.|Bu dosya zaten kuyrukta.
ابتدا یک فایل انتخاب کن.|Select a file first.|حدد ملفًا أولاً.|Önce bir dosya seç.
پیش‌نمایش به‌روز شد.|Preview updated.|تم تحديث المعاينة.|Önizleme güncellendi.
صف چاپ پاک شد.|Print queue cleared.|تم مسح قائمة الطباعة.|Yazdırma kuyruğu temizlendi.
گزارش هوشمند پیش از چاپ|Smart pre-print report|التقرير الذكي قبل الطباعة|Akıllı yazdırma öncesi rapor
تغییرات تنظیمات|Setting changes|تغييرات الإعدادات|Ayar değişiklikleri
پیشنهادهای قابل‌اقدام|Actionable suggestions|اقتراحات قابلة للتنفيذ|Uygulanabilir öneriler
بازبینی پیش‌نمایش|Review preview|مراجعة المعاينة|Önizlemeyi incele
افزودن فایل به صف|Add file to queue|إضافة الملف إلى القائمة|Dosyayı kuyruğa ekle
گزارش محلی پیش از چاپ آماده شد؛ هشدارها را بررسی کن.|Local pre-print report is ready; review the warnings.|أصبح التقرير المحلي قبل الطباعة جاهزًا؛ راجع التحذيرات.|Yerel baskı öncesi rapor hazır; uyarıları incele.
فایل بدون پیش‌نمایش مستقیم|File without direct preview|ملف بلا معاينة مباشرة|Doğrudan önizlemesi olmayan dosya
فایلی انتخاب نشد.|No file selected.|لم يتم اختيار ملف.|Dosya seçilmedi.
این فایل‌ها قبلاً اضافه شده‌اند.|These files have already been added.|تمت إضافة هذه الملفات من قبل.|Bu dosyalar zaten eklendi.
فهرست فایل‌های این نشست پاک شد.|Session file list cleared.|تم مسح قائمة ملفات الجلسة.|Oturum dosya listesi temizlendi.
ترجیحات روی همین دستگاه ذخیره شد.|Preferences saved on this device.|تم حفظ التفضيلات على هذا الجهاز.|Tercihler bu cihaza kaydedildi.
مرورگر اجازهٔ ذخیره‌سازی نداد.|The browser did not allow storage.|لم يسمح المتصفح بالتخزين.|Tarayıcı depolamaya izin vermedi.
تنظیمات به پیش‌فرض بازگشت.|Settings restored to defaults.|تمت استعادة الإعدادات الافتراضية.|Ayarlar varsayılana döndürüldü.
فایل تنظیمات ساخته شد.|Settings file created.|تم إنشاء ملف الإعدادات.|Ayar dosyası oluşturuldu.
چاپگر انتخاب نشده · چاپ سیستم آماده|No printer selected · system printing ready|لم يتم تحديد طابعة · طباعة النظام جاهزة|Yazıcı seçilmedi · sistem yazdırma hazır
چاپگر انتخاب شد؛ چاپ از مسیر سیستم در دسترس است.|Printer selected; system printing is available.|تم تحديد الطابعة؛ الطباعة عبر النظام متاحة.|Yazıcı seçildi; sistem yazdırma kullanılabilir.
چاپ سیستم انتخاب شد.|System printing selected.|تم اختيار طباعة النظام.|Sistem yazdırma seçildi.
دستگاه USB|USB device|جهاز USB|USB cihazı
نامشخص|Unknown|غير معروف|Bilinmiyor
هنوز دستگاهی پیدا یا ثبت نشده است.|No devices found or added yet.|لم يتم العثور على أجهزة أو إضافتها بعد.|Henüz cihaz bulunmadı veya eklenmedi.
رنگی|Color|ملون|Renkli
حرارتی|Thermal|حراري|Termal
کلاس چاپگر|Printer class|فئة الطابعة|Yazıcı sınıfı
نامزد؛ نیاز به تأیید|Candidate; needs verification|مرشح؛ يحتاج إلى تحقق|Aday; doğrulama gerekli
ثبت دستی|Added manually|إضافة يدوية|Elle eklendi
YHK · SPP آزمایشی|YHK · Experimental SPP|YHK · SPP تجريبي|YHK · Deneysel SPP
درایور SPL2 لازم است|SPL2 driver required|يلزم برنامج تشغيل SPL2|SPL2 sürücüsü gerekli
زبان چاپ تأیید نشده|Print language unverified|لغة الطباعة غير مؤكدة|Yazdırma dili doğrulanmadı
IPP پاسخ داد|IPP responded|استجاب IPP|IPP yanıt verdi
بیکار|Idle|خامل|Boşta
در حال چاپ|Printing|قيد الطباعة|Yazdırılıyor
متوقف|Stopped|متوقف|Durduruldu
وضعیت نامشخص|Status unknown|الحالة غير معروفة|Durum bilinmiyor
آمادهٔ پذیرش کار|Ready to accept jobs|جاهزة لاستقبال المهام|İş kabul etmeye hazır
پذیرای کار نیست|Not accepting jobs|لا تستقبل المهام|İş kabul etmiyor
آمادگی تأیید نشده|Readiness not confirmed|لم يتم تأكيد الجاهزية|Hazır olduğu doğrulanmadı
انتخاب‌شده|Selected|محدد|Seçildi
استفاده از این چاپگر|Use this printer|استخدام هذه الطابعة|Bu yazıcıyı kullan
حذف از فهرست|Remove from list|إزالة من القائمة|Listeden kaldır
بررسی IPP|Check IPP|فحص IPP|IPP kontrolü
صفحهٔ آزمایشی|Test page|صفحة اختبار|Test sayfası
آزمون تصویر حرارتی YHK|YHK thermal image test|اختبار صورة حرارية YHK|YHK termal görsel testi
آزمون USB حرارتی|USB thermal test|اختبار USB الحراري|USB termal testi
این قابلیت در نسخهٔ اندروید در دسترس نیست.|This feature is available in the Android app.|هذه الميزة متاحة في تطبيق Android.|Bu özellik Android uygulamasında kullanılabilir.
سرویس چاپ شبکه‌ای پیدا نشد. می‌توانی IP چاپگر را دستی وارد کنی.|No network print service found. You can enter the printer IP manually.|لم يتم العثور على خدمة طباعة عبر الشبكة. يمكنك إدخال عنوان IP للطابعة يدويًا.|Ağ yazdırma hizmeti bulunamadı. Yazıcının IP adresini elle girebilirsin.
اسکن شبکه ناموفق بود.|Network scan failed.|فشل فحص الشبكة.|Ağ taraması başarısız oldu.
دستگاه USB جدیدی پیدا نشد.|No new USB device found.|لم يتم العثور على جهاز USB جديد.|Yeni USB cihazı bulunamadı.
خواندن فهرست USB ناموفق بود.|Could not read the USB device list.|تعذرت قراءة قائمة أجهزة USB.|USB cihaz listesi okunamadı.
دستگاه USB متصل شد.|USB device connected.|تم توصيل جهاز USB.|USB cihazı bağlandı.
دستگاه USB جدا شد.|USB device disconnected.|تم فصل جهاز USB.|USB cihazı çıkarıldı.
دستگاه Bluetooth شناسایی شد؛ این به معنی پشتیبانی از چاپ نیست.|Bluetooth device detected; this does not confirm print support.|تم اكتشاف جهاز Bluetooth؛ وهذا لا يؤكد دعم الطباعة.|Bluetooth cihazı algılandı; yazdırma desteğini doğrulamaz.
درخواست Bluetooth ناموفق بود.|Bluetooth request failed.|فشل طلب Bluetooth.|Bluetooth isteği başarısız oldu.
راهنمای اتصال Wi‑Fi|Wi‑Fi connection guide|دليل اتصال Wi‑Fi|Wi‑Fi bağlantı kılavuzu
موتور چاپ و مسیرهای اتصال|Print engine and connection routes|محرك الطباعة ومسارات الاتصال|Yazdırma motoru ve bağlantı yolları
حذف فایل‌های این نشست|Remove session files|إزالة ملفات الجلسة|Oturum dosyalarını kaldır
انصراف|Cancel|إلغاء|İptal
پاک‌کردن همه|Clear all|مسح الكل|Tümünü temizle
متوجه شدم|Got it|فهمت|Anladım
باشه|OK|حسنًا|Tamam
اطلاعیه|Notice|إشعار|Bildirim
بستن|Close|إغلاق|Kapat
چاپگر به IPP پاسخ داد و کار می‌پذیرد.|The printer responded to IPP and is accepting jobs.|استجابت الطابعة لـ IPP وتقبل المهام.|Yazıcı IPP yanıtı verdi ve işleri kabul ediyor.
چاپگر به IPP پاسخ داد، اما کار نمی‌پذیرد یا متوقف است.|The printer responded to IPP but is not accepting jobs or is stopped.|استجابت الطابعة لـ IPP لكنها لا تقبل المهام أو أنها متوقفة.|Yazıcı IPP yanıtı verdi ancak işleri kabul etmiyor veya durdurulmuş.
صفحهٔ آزمایشی به چاپگر تحویل شد|Test page handed to the printer|تم تسليم صفحة الاختبار إلى الطابعة|Test sayfası yazıcıya iletildi
بررسی IPP ناموفق: |IPP check failed: |فشل فحص IPP: |IPP kontrolü başarısız: 
ارسال صفحهٔ آزمایشی ناموفق: |Test page submission failed: |فشل إرسال صفحة الاختبار: |Test sayfası gönderilemedi: 
مرورگر پنجره را مسدود کرد|The browser blocked the window|حظر المتصفح النافذة|Tarayıcı pencereyi engelledi
هیچ مسیر چاپ فعالی در دسترس نیست.|No active print route is available.|لا يوجد مسار طباعة نشط متاح.|Kullanılabilir etkin yazdırma yolu yok.
هیچ مسیر چاپی موفق نشد. جزئیات را در صف چاپ بررسی کن.|No print route succeeded. Check the print queue details.|لم ينجح أي مسار للطباعة. تحقق من التفاصيل في قائمة الطباعة.|Hiçbir yazdırma yolu başarılı olmadı. Ayrıntıları yazdırma kuyruğunda kontrol et.
`;
const table=Object.create(null),reverse=Object.create(null);
DATA.split('\n').forEach(line=>{const parts=line.split('|');if(parts.length!==4)return;table[parts[0]]=parts.slice(1);parts.slice(1).forEach(v=>{if(v)reverse[v]=parts[0]})});
const codes=Object.freeze(Object.keys(META));let language='fa',initialized=false;
function ascii(value){const fa='۰۱۲۳۴۵۶۷۸۹',ar='٠١٢٣٤٥٦٧٨٩';return String(value).replace(/[۰-۹٠-٩]/g,c=>String(c>='۰'&&c<='۹'?fa.indexOf(c):ar.indexOf(c)))}
function formatNumber(value,locale){const code=META[locale]?locale:language;try{return new Intl.NumberFormat(META[code].locale).format(Number(value))}catch(e){return String(value)}}
function dynamic(value,lang){
 const s=ascii(value),n=v=>new Intl.NumberFormat(META[lang].locale).format(Number(v));let m;
 if((m=s.match(/^(\d+)\s+فایل اضافه شد\.$/)))return lang==='en'?n(m[1])+' file(s) added.':lang==='ar'?'تمت إضافة '+n(m[1])+' ملف.':n(m[1])+' dosya eklendi.';
 if((m=s.match(/^(\d+)\s+دستگاه USB شناسایی شد؛/)))return lang==='en'?n(m[1])+' USB device(s) detected; printer compatibility must still be verified.':lang==='ar'?'تم اكتشاف '+n(m[1])+' من أجهزة USB؛ يجب التحقق من توافق الطابعة.':n(m[1])+' USB cihazı algılandı; yazıcı uyumluluğu doğrulanmalıdır.';
 if((m=s.match(/^(\d+)\s+تصویر در (\d+)\s+صفحهٔ PDF آماده شد\.$/)))return lang==='en'?n(m[1])+' images prepared in a '+n(m[2])+'-page PDF.':lang==='ar'?'تم تجهيز '+n(m[1])+' صورة في ملف PDF من '+n(m[2])+' صفحات.':n(m[1])+' görsel '+n(m[2])+' sayfalık PDF içinde hazırlandı.';
 if((m=s.match(/^(\d+)\s+بایت$/)))return n(m[1])+(lang==='en'?' bytes':lang==='ar'?' بايت':' bayt');
 if((m=s.match(/^(\d+(?:\.\d+)?)\s+کیلوبایت$/)))return n(m[1])+(lang==='en'?' KB':lang==='ar'?' كيلوبايت':' KB');
 if((m=s.match(/^(\d+(?:\.\d+)?)\s+مگابایت$/)))return n(m[1])+(lang==='en'?' MB':lang==='ar'?' ميغابايت':' MB');
 return value;
}
function t(value,locale){const lang=META[locale]?locale:language,s=String(value==null?'':value);if(!s)return s;const key=Object.prototype.hasOwnProperty.call(table,s)?s:(reverse[s]||s);if(table[key])return lang==='fa'?key:table[key][codes.indexOf(lang)-1]||key;return lang==='fa'?key:dynamic(key,lang)}
function translateText(node){if(!node||node.nodeType!==3)return;const p=node.parentElement;if(p&&(/^(SCRIPT|STYLE)$/i.test(p.tagName)||p.closest('textarea,input,script,style,pre,code,[contenteditable="true"],.file-name,.ltr,[data-no-translate]')))return;const raw=node.nodeValue,trimmed=raw.trim(),leading=(raw.match(/^\s*/) || [''])[0],trailing=(raw.match(/\s*$/) || [''])[0],out=t(trimmed),next=leading+out+trailing;if(next!==raw)node.nodeValue=next}
function translateAttrs(el){if(!el||el.nodeType!==1)return;['title','aria-label','placeholder','alt'].forEach(attr=>{if(el.hasAttribute(attr)){const before=el.getAttribute(attr),after=t(before);if(before!==after)el.setAttribute(attr,after)}})}
function translateTree(rootNode){if(!rootNode)return;const start=rootNode.nodeType===9?rootNode.documentElement:rootNode;if(!start)return;if(start.nodeType===3){translateText(start);return}if(start.nodeType!==1)return;translateAttrs(start);if(/^(SCRIPT|STYLE)$/i.test(start.tagName))return;const doc=start.ownerDocument||root.document;if(!doc||!doc.createTreeWalker)return;const walker=doc.createTreeWalker(start,root.NodeFilter?root.NodeFilter.SHOW_TEXT:4),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(translateText);const all=start.querySelectorAll?start.querySelectorAll('*'):[];Array.prototype.forEach.call(all,translateAttrs)}
function setLanguage(next,save){if(!META[next])next='fa';language=next;if(root.document){const doc=root.document;doc.documentElement.lang=next;doc.documentElement.dir=META[next].dir;['languageSelect','languageSelectSettings'].forEach(id=>{const el=doc.getElementById(id);if(el)el.value=next});if(doc.title)doc.title=t(doc.title,next);translateTree(doc.documentElement)}if(save!==false){try{if(root.localStorage)root.localStorage.setItem('spp_language',next)}catch(e){}}if(root.dispatchEvent&&typeof root.CustomEvent==='function')root.dispatchEvent(new root.CustomEvent('spp-language-change',{detail:{language:next,direction:META[next].dir}}));return next}
function init(){if(initialized||!root.document)return;initialized=true;let saved='fa';try{saved=root.localStorage&&root.localStorage.getItem('spp_language')||'fa'}catch(e){}if(root.MutationObserver){const observer=new root.MutationObserver(records=>records.forEach(r=>{if(r.type==='characterData')translateText(r.target);else if(r.type==='attributes')translateAttrs(r.target);else Array.prototype.forEach.call(r.addedNodes||[],n=>{if(n.nodeType===1)translateTree(n);else if(n.nodeType===3)translateText(n)})}));observer.observe(root.document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']})}['languageSelect','languageSelectSettings'].forEach(id=>{const el=root.document.getElementById(id);if(el)el.addEventListener('change',()=>setLanguage(el.value,true))});setLanguage(META[saved]?saved:'fa',false)}
root.SPPi18n={locales:codes,get language(){return language},get locale(){return META[language].locale},get direction(){return META[language].dir},t,setLanguage,formatNumber,translateTree,init};
})(typeof globalThis!=='undefined'?globalThis:this);