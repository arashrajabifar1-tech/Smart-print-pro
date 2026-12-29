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
بهینه‌سازی چاپ|Print optimization|تحسين الطباعة|Yazdırmayı iyileştir
مرکز مدیریت چاپ|Print management center|مركز إدارة الطباعة|Yazdırma yönetim merkezi
چاپگر را انتخاب کن، سند را آماده کن و وضعیت کارها را مدیریت کن.|Select a printer, prepare documents and manage print jobs.|اختر طابعة وجهّز المستندات وأدر مهام الطباعة.|Yazıcı seçin, belgeleri hazırlayın ve yazdırma işlerini yönetin.
مدیریت چاپگرها|Manage printers|إدارة الطابعات|Yazıcıları yönet
انتخاب سند|Select document|اختيار مستند|Belge seç
افزودن سند|Add document|إضافة مستند|Belge ekle
یک یا چند فایل را برای چاپ انتخاب کن.|Choose one or more files to print.|اختر ملفًا واحدًا أو أكثر للطباعة.|Yazdırmak için bir veya daha fazla dosya seçin.
اندازه کاغذ، جهت و کیفیت را مشخص کن.|Set paper size, orientation and quality.|حدد حجم الورق والاتجاه والجودة.|Kâğıt boyutunu, yönü ve kaliteyi ayarlayın.
انتخاب چاپگر|Choose printer|اختيار الطابعة|Yazıcı seç
اتصال USB، شبکه یا Bluetooth را بررسی کن.|Check USB, network or Bluetooth connectivity.|تحقق من اتصال USB أو الشبكة أو Bluetooth.|USB, ağ veya Bluetooth bağlantısını kontrol edin.
میان‌برها|Shortcuts|اختصارات|Kısayollar
تنظیم سند|Configure document|إعداد المستند|Belgeyi ayarla
بررسی اتصال|Check connection|فحص الاتصال|Bağlantıyı kontrol et
بهینه‌سازی تنظیمات چاپ|Optimize print settings|تحسين إعدادات الطباعة|Yazdırma ayarlarını iyileştir
با چند دستور ساده، تنظیمات مناسب‌تر برای سند و مصرف کاغذ را پیشنهاد بگیر.|Get better document and paper-saving settings with simple instructions.|احصل على إعدادات أفضل للمستند وتوفير الورق بتعليمات بسيطة.|Basit komutlarla belge ve kâğıt tasarrufu için daha iyi ayarlar alın.
پردازش محلی|Local processing|معالجة محلية|Yerel işleme
نسخهٔ ۱.۷.۱ · چاپ شبکهٔ IPP · PDF چندعکس|Version 1.7.1 · IPP network printing · Multi-photo PDF|الإصدار 1.7.1 · طباعة شبكة IPP · PDF متعدد الصور|Sürüm 1.7.1 · IPP ağ yazdırma · Çoklu fotoğraf PDF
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
const EXTRA=String.raw`SMART PRINT PRO v1.7.1 — دستیار هوشمند چاپ|SMART PRINT PRO v1.7.1 — Smart Print Assistant|SMART PRINT PRO v1.7.1 — مساعد الطباعة الذكي|SMART PRINT PRO v1.7.1 — Akıllı Yazdırma Asistanı
✦ چاپ با فکر|Print thoughtfully|اطبع بذكاء|Akıllıca yazdır
فایل‌ها را آماده کن، تنظیمات را بررسی کن و از چاپ مستقیم IPP یا سرویس چاپ اندروید استفاده کن.|Prepare your files, review settings, and print through direct IPP or Android system printing.|جهّز ملفاتك وراجع الإعدادات واطبع عبر IPP المباشر أو خدمة الطباعة في Android.|Dosyalarını hazırla, ayarları gözden geçir ve doğrudan IPP ya da Android sistem yazdırmasını kullan.
✦ دستیار AI|✦ AI Assistant|✦ مساعد الذكاء الاصطناعي|✦ Yapay zekâ asistanı
فایل‌های قابل پیش‌نمایش: PDF، JPG، PNG، WebP، GIF، TXT، CSV، JSON، MD و SVG|Preview supported for: PDF, JPG, PNG, WebP, GIF, TXT, CSV, JSON, MD and SVG|ملفات المعاينة المدعومة: PDF وJPG وPNG وWebP وGIF وTXT وCSV وJSON وMD وSVG|Önizleme destekli dosyalar: PDF, JPG, PNG, WebP, GIF, TXT, CSV, JSON, MD ve SVG
✦ آماده‌سازی هوشمند|✦ Smart preparation|✦ التجهيز الذكي|✦ Akıllı hazırlık
فایل‌ها در همین صفحه پردازش می‌شوند و پس از بستن صفحه از فهرست حافظه حذف می‌شوند.|Files are processed on this page and removed from the session when you close it.|تُعالج الملفات في هذه الصفحة وتُزال من الجلسة عند إغلاقها.|Dosyalar bu sayfada işlenir ve sayfayı kapattığında oturumdan kaldırılır.
تنظیمات پیشنهادی را تعیین کن؛ تنظیم نهایی چاپگر در پنجرهٔ سیستم‌عامل انجام می‌شود.|Choose the suggested settings; finalize printer options in the operating system dialog.|اختر الإعدادات المقترحة؛ واضبط الخيارات النهائية للطابعة في نافذة نظام التشغيل.|Önerilen ayarları seç; yazıcının son seçeneklerini işletim sistemi penceresinde belirle.
＋ انتخاب فایل|＋ Choose files|＋ اختيار الملفات|＋ Dosya seç
جهت صفحه|Page orientation|اتجاه الصفحة|Sayfa yönü
رنگ چاپ|Print color|لون الطباعة|Yazdırma rengi
حالت دو رو|Duplex mode|وضع الطباعة على الوجهين|Çift taraflı yazdırma
دو رو (در پنجرهٔ چاپ)|Double-sided (in print dialog)|على الوجهين (في نافذة الطباعة)|Çift taraflı (yazdırma penceresinde)
مقیاس محتوا|Content scaling|تحجيم المحتوى|İçerik ölçekleme
کوچک‌سازی در صورت نیاز|Shrink if needed|تصغير عند الحاجة|Gerekirse küçült
بدون حاشیه (در صورت پشتیبانی)|Borderless (if supported)|بلا هوامش (إذا كانت مدعومة)|Kenarlıksız (destekleniyorsa)
تعداد نسخهٔ پیشنهادی|Suggested copy count|عدد النسخ المقترح|Önerilen kopya sayısı
چیدمان ستون متن|Text column layout|تخطيط أعمدة النص|Metin sütun düzeni
کیفیت پیشنهادی|Suggested quality|الجودة المقترحة|Önerilen kalite
صرفه‌جویی / پیش‌نویس|Economy / draft|اقتصادي / مسودة|Ekonomi / taslak
کیفیت بالا|High quality|جودة عالية|Yüksek kalite
حذف صفحه‌های خالی مشخص‌شده با Page Break در فایل متنی|Remove blank pages marked by Page Break in text files|إزالة الصفحات الفارغة المحددة بفاصل الصفحة في الملفات النصية|Metin dosyalarındaki Page Break ile işaretli boş sayfaları kaldır
حفظ خوانایی متن فارسی در خروجی متنی|Preserve Persian text readability in text output|الحفاظ على وضوح النص الفارسي في المخرجات النصية|Metin çıktısında Farsça metnin okunabilirliğini koru
این تنظیمات برای ساخت صفحهٔ چاپ متنی/تصویری کاربرد دارند؛ در PDF و چاپگر فیزیکی بعضی موارد، مثل دورو و تعداد نسخه، باید در پنجرهٔ چاپ سیستم یا درایور هم انتخاب شوند. چیدمان ستون‌ها فقط روی فایل متنی اعمال می‌شود.|These options apply when creating text or image print pages. For PDFs and physical printers, options such as duplex and copy count may also need to be set in the system print dialog or driver. Column layout applies to text files only.|تُستخدم هذه الخيارات عند إنشاء صفحات طباعة نصية أو صور. في ملفات PDF والطابعات الفعلية، قد يلزم ضبط خيارات مثل الطباعة على الوجهين وعدد النسخ في نافذة طباعة النظام أو برنامج التشغيل أيضًا. يطبق تخطيط الأعمدة على الملفات النصية فقط.|Bu seçenekler metin veya görsel baskı sayfaları oluştururken kullanılır. PDF ve fiziksel yazıcılarda çift taraflı baskı ve kopya sayısı gibi seçenekler sistem yazdırma penceresinde veya sürücüde de ayarlanmalıdır. Sütun düzeni yalnızca metin dosyalarına uygulanır.
افزودن به صف|Add to queue|إضافة إلى القائمة|Kuyruğa ekle
برای چاپ پایدار روی مدل‌های مختلف، فایل PDF را ترجیح بده؛ DOC/DOCX را ابتدا با نرم‌افزار مناسب به PDF تبدیل کن.|For reliable printing across different models, prefer PDF. Convert DOC/DOCX files to PDF using a suitable application first.|للطباعة الموثوقة على طرز مختلفة، يُفضّل استخدام PDF. حوّل ملفات DOC/DOCX إلى PDF باستخدام تطبيق مناسب أولاً.|Farklı modellerde güvenilir baskı için PDF tercih et. DOC/DOCX dosyalarını önce uygun bir uygulamayla PDF’ye dönüştür.
بدون فایل|No file|لا يوجد ملف|Dosya yok
هنوز فایلی برای نمایش انتخاب نشده است.|No file has been selected for display yet.|لم يتم تحديد ملف لعرضه بعد.|Henüz görüntülenecek bir dosya seçilmedi.
همهٔ تصاویر افزوده‌شده را به PDF چندصفحه‌ای و آمادهٔ چاپ تبدیل کن.|Turn all added images into a multi-page, print-ready PDF.|حوّل كل الصور المضافة إلى ملف PDF متعدد الصفحات وجاهز للطباعة.|Eklenen tüm görselleri çok sayfalı, yazdırmaya hazır PDF’ye dönüştür.
پردازش محلی|Local processing|معالجة محلية|Yerel işleme
۱ عکس · تمام‌صفحه|1 photo · full page|صورة واحدة · صفحة كاملة|1 fotoğraf · tam sayfa
۲ عکس|2 photos|صورتان|2 fotoğraf
۴ عکس|4 photos|4 صور|4 fotoğraf
۶ عکس|6 photos|6 صور|6 fotoğraf
۹ عکس|9 photos|9 صور|9 fotoğraf
چاپ چندتصویری|Multi-photo printing|طباعة صور متعددة|Çoklu fotoğraf yazdırma
ترتیب تصاویر بر اساس فهرست فایل‌ها حفظ می‌شود. عکس‌های اضافه به صفحهٔ بعد منتقل می‌شوند.|Image order follows the file list. Extra photos are moved to the next page.|يُحفظ ترتيب الصور وفق قائمة الملفات، وتُنقل الصور الإضافية إلى الصفحة التالية.|Görsel sırası dosya listesini izler. Fazla fotoğraflar sonraki sayfaya aktarılır.
برای جلوگیری از کندی گوشی، حداکثر ۳۶ تصویر، مجموعاً ۶۰ مگابایت ورودی و ۳۰ مگابایت PDF خروجی مجاز است. خروجی در کیفیت پیش‌نویس، استاندارد یا بالا طبق تنظیمات فعلی ساخته می‌شود.|To keep your device responsive, up to 36 images, 60 MB total input and a 30 MB output PDF are allowed. The output uses the current draft, standard or high-quality setting.|للحفاظ على سرعة الجهاز، يُسمح بما يصل إلى 36 صورة، و60 ميغابايت إجمالي إدخال، و30 ميغابايت لملف PDF الناتج. تُنشأ النتيجة وفق إعداد الجودة الحالي: مسودة أو قياسي أو عالٍ.|Cihazın yavaşlamasını önlemek için en fazla 36 görsel, toplam 60 MB giriş ve 30 MB çıktı PDF sınırı vardır. Çıktı mevcut taslak, standart veya yüksek kalite ayarıyla oluşturulur.
برای شروع دست‌کم دو تصویر اضافه کن.|Add at least two images to get started.|أضف صورتين على الأقل للبدء.|Başlamak için en az iki görsel ekle.
درخواست چاپ را بنویس؛ موتور هوشمندی محلی تنظیمات، ریسک‌ها و سازگاری چاپگر را بررسی می‌کند.|Describe your print job. The local smart engine checks settings, risks and printer compatibility.|اكتب طلب الطباعة؛ يتحقق المحرك الذكي المحلي من الإعدادات والمخاطر وتوافق الطابعة.|Yazdırma isteğini yaz; yerel akıllı motor ayarları, riskleri ve yazıcı uyumluluğunu denetler.
بدون مدل ابری|No cloud model|من دون نموذج سحابي|Bulut modeli yok
دستیار هوشمند چاپ|Smart print assistant|مساعد الطباعة الذكي|Akıllı yazdırma asistanı
مثلاً: «گزارش را روی A4، سیاه‌وسفید، دورو و در کمترین تعداد برگ چاپ کن»|Example: “Print the report on A4, black and white, double-sided, using as few sheets as possible.”|مثال: «اطبع التقرير على A4 بالأبيض والأسود وعلى الوجهين باستخدام أقل عدد ممكن من الأوراق».|Örnek: “Raporu A4, siyah-beyaz, çift taraflı ve mümkün olan en az sayfa ile yazdır.”
تنظیم A4|Set A4|ضبط A4|A4 ayarla
صرفه‌جویی در کاغذ|Save paper|توفير الورق|Kâğıt tasarrufu
صرفه‌جویی در تونر|Save toner|توفير الحبر|Toner tasarrufu
بررسی چاپ فارسی|Persian print check|فحص الطباعة بالفارسية|Farsça baskı denetimi
تحلیل درخواست و پیشنهاد تنظیمات|Analyze request and suggest settings|تحليل الطلب واقتراح الإعدادات|İsteği analiz et ve ayar öner
پیشنهادها بعد از تحلیل درخواست اینجا نمایش داده می‌شوند.|Suggestions appear here after the request is analyzed.|ستظهر الاقتراحات هنا بعد تحليل الطلب.|İstek analiz edildikten sonra öneriler burada görünür.
تفسیر دستور چاپ|Print instruction interpretation|تفسير تعليمات الطباعة|Yazdırma komutunu yorumla
تشخیص A4، دورو، سیاه‌وسفید، تعداد برگ و جهت|Detect A4, duplex, black and white, sheet count and orientation|اكتشاف A4 والطباعة على الوجهين والأبيض والأسود وعدد الأوراق والاتجاه|A4, çift taraflı, siyah-beyaz, sayfa sayısı ve yönü algıla
پیشنهاد کم‌هزینه‌تر|Lower-cost suggestion|اقتراح أقل تكلفة|Daha düşük maliyetli öneri
توصیهٔ چاپ چندصفحه‌ای و کیفیت پیش‌نویس|Suggest multi-page layouts and draft quality|اقتراح تخطيطات متعددة الصفحات وجودة المسودة|Çok sayfalı düzen ve taslak kalitesi öner
چک‌لیست قبل از چاپ|Pre-print checklist|قائمة تحقق قبل الطباعة|Baskı öncesi kontrol listesi
بررسی نوع فایل، سازگاری مسیر و گزینه‌های تنظیمات|Check file type, route compatibility and setting options|التحقق من نوع الملف وتوافق مسار الطباعة وخيارات الإعدادات|Dosya türünü, yazdırma yolu uyumluluğunu ve ayar seçeneklerini kontrol et
موتور فعلی بدون اینترنت، دستورهای فارسی/انگلیسی و قابلیت‌های چاپگر را تحلیل می‌کند، امتیاز آمادگی، هشدارهای ناسازگاری و پیشنهاد صرفه‌جویی می‌دهد. این موتور مدل زبانی مولد نیست و محتوای PDF را معنایی نمی‌خواند؛ اتصال به مدل مولد واقعی به سرویس امن و کلید سمت سرور نیاز دارد.|The current offline engine analyzes Persian and English instructions and printer capabilities. It provides a readiness score, compatibility warnings and savings suggestions. It is not a generative language model and does not semantically read PDF content; a real generative model requires a secure service and a server-side key.|يحلل المحرك الحالي دون اتصال تعليمات الفارسية والإنجليزية وإمكانات الطابعة، ويعرض درجة الجاهزية وتحذيرات التوافق واقتراحات التوفير. وهو ليس نموذجًا لغويًا توليديًا ولا يقرأ محتوى PDF دلاليًا؛ ويتطلب ربط نموذج توليدي فعلي خدمة آمنة ومفتاحًا على الخادم.|Mevcut çevrimdışı motor Farsça ve İngilizce komutları ve yazıcı özelliklerini analiz eder; hazır olma puanı, uyumluluk uyarıları ve tasarruf önerileri sunar. Üretken bir dil modeli değildir ve PDF içeriğini anlamsal olarak okumaz; gerçek bir üretken model güvenli bir hizmet ve sunucu tarafı anahtarı gerektirir.
فایل‌هایی را که برای چاپ انتخاب کرده‌ای مرور کن و پیش از ارسال بازبینی‌شان کن.|Review the files selected for printing before sending them.|راجع الملفات التي حددتها للطباعة قبل إرسالها.|Yazdırmak için seçtiğin dosyaları göndermeden önce gözden geçir.
＋ افزودن به صف|＋ Add to queue|＋ إضافة إلى القائمة|＋ Kuyruğa ekle
ارسال واقعی چاپ پس از تأیید پنجرهٔ سیستم‌عامل انجام می‌شود.|The print job is sent only after confirmation in the operating system dialog.|يُرسل أمر الطباعة الفعلي بعد التأكيد في نافذة نظام التشغيل.|Gerçek yazdırma işi, işletim sistemi penceresinde onaylandıktan sonra gönderilir.
پاک‌کردن صف|Clear queue|مسح القائمة|Kuyruğu temizle
هدف: بیشترین سازگاری ممکن با چاپگرهای خانگی و اداری، بدون ادعای پشتیبانی غیرواقعی.|Goal: broad compatibility with home and office printers without unsupported claims.|الهدف: تحقيق أوسع توافق ممكن مع الطابعات المنزلية والمكتبية دون ادعاءات دعم غير صحيحة.|Amaç: desteklenmeyen iddialar olmadan ev ve ofis yazıcılarıyla geniş uyumluluk.
کشف روی شبکهٔ محلی انجام می‌شود. هیچ داده‌ای به سرور ارسال نمی‌شود.|Discovery runs on the local network. No data is sent to a server.|يتم الاكتشاف على الشبكة المحلية. لا تُرسل أي بيانات إلى خادم.|Keşif yerel ağda yapılır. Sunucuya veri gönderilmez.
درگاه|Port|المنفذ|Bağlantı noktası
نشانی IP یا نام میزبان|IP address or hostname|عنوان IP أو اسم المضيف|IP adresi veya ana bilgisayar adı
افزودن چاپگر دستی|Add printer manually|إضافة طابعة يدويًا|Yazıcıyı elle ekle
کشف mDNS (بومی)|Discover mDNS (native)|اكتشاف mDNS (أصلي)|mDNS keşfi (yerel)
اسکن زیرشبکه (بومی)|Scan subnet (native)|فحص الشبكة الفرعية (أصلي)|Alt ağ taraması (yerel)
کشف mDNS و اسکن زیرشبکه فقط در برنامهٔ بومی (Capacitor) ممکن است؛ مرورگر به سوکت TCP دسترسی ندارد. چاپگر دستی فقط ثبت می‌شود و آمادگی آن بررسی نشده است.|mDNS discovery and subnet scanning are available only in the native Capacitor app; browsers cannot access TCP sockets. A manually added printer is only registered and its readiness is not checked.|يتوفر اكتشاف mDNS وفحص الشبكة الفرعية في تطبيق Capacitor الأصلي فقط؛ فالمتصفح لا يستطيع الوصول إلى مقابس TCP. تتم إضافة الطابعة اليدوية إلى القائمة دون التحقق من جاهزيتها.|mDNS keşfi ve alt ağ taraması yalnızca yerel Capacitor uygulamasında kullanılabilir; tarayıcılar TCP soketlerine erişemez. Elle eklenen yazıcı yalnızca kaydedilir, hazır olma durumu denetlenmez.
فقط دستگاه‌هایی که قبلاً مجاز شده‌اند خودکار فهرست می‌شوند. شناسایی دستگاه به‌تنهایی به معنی امکان چاپ نیست و به پروتکل یا درایور مناسب نیاز دارد.|Only previously authorized devices are listed automatically. Detecting a device does not prove that printing is possible; a compatible protocol or driver is required.|تُعرض تلقائيًا الأجهزة التي مُنحت الإذن مسبقًا فقط. لا يعني اكتشاف الجهاز وحده إمكانية الطباعة؛ إذ يلزم بروتوكول أو برنامج تشغيل متوافق.|Yalnızca daha önce izin verilen cihazlar otomatik listelenir. Cihazın algılanması yazdırmanın mümkün olduğunu kanıtlamaz; uyumlu protokol veya sürücü gerekir.
انتخاب دستگاه USB چاپگر|Select USB printer device|اختيار جهاز طابعة USB|USB yazıcı cihazını seç
کشف BLE به معنی پشتیبانی از چاپ نیست؛ بسیاری از چاپگرها از Bluetooth Classic یا پروفایل اختصاصی استفاده می‌کنند.|BLE discovery does not mean printing is supported; many printers use Bluetooth Classic or a proprietary profile.|لا يعني اكتشاف BLE دعم الطباعة؛ إذ تستخدم طابعات كثيرة Bluetooth Classic أو ملف تعريف خاصًا.|BLE keşfi yazdırma desteği anlamına gelmez; birçok yazıcı Bluetooth Classic veya özel bir profil kullanır.
جست‌وجوی دستگاه Bluetooth|Search for Bluetooth devices|البحث عن أجهزة Bluetooth|Bluetooth cihazlarını ara
همیشه در دسترس است؛ چاپگر و گزینه‌های نهایی در پنجرهٔ چاپ سیستم‌عامل انتخاب می‌شوند.|Always available; select the printer and final options in the operating system print dialog.|متاح دائمًا؛ اختر الطابعة والخيارات النهائية في نافذة طباعة نظام التشغيل.|Her zaman kullanılabilir; yazıcıyı ve son seçenekleri işletim sistemi yazdırma penceresinde seç.
استفاده از چاپ سیستم|Use system printing|استخدام طباعة النظام|Sistem yazdırmasını kullan
راهنمای Wi‑Fi|Wi‑Fi guide|دليل Wi‑Fi|Wi-Fi kılavuzu
شناسهٔ USB، نام سازنده، پاسخ IPP و پروفایل بلوتوث به‌صورت جداگانه ارزیابی می‌شوند.|USB ID, manufacturer name, IPP response and Bluetooth profile are evaluated separately.|يتم تقييم معرّف USB واسم الشركة المصنعة واستجابة IPP وملف Bluetooth كلٌّ على حدة.|USB kimliği, üretici adı, IPP yanıtı ve Bluetooth profili ayrı ayrı değerlendirilir.
آفلاین|Offline|دون اتصال|Çevrimdışı
تشخیص سازنده از VID؛ مدل دقیق فقط با شناسهٔ محصول یا پاسخ درایور معتبر می‌شود.|Manufacturer is inferred from VID; the exact model is confirmed only by the product ID or a driver response.|يُستدل على الشركة المصنعة من VID؛ ولا يتأكد الطراز الدقيق إلا بمعرّف المنتج أو استجابة برنامج التشغيل.|Üretici VID üzerinden belirlenir; kesin model yalnızca ürün kimliği veya sürücü yanıtıyla doğrulanır.
شناسهٔ 04E8:3268 · زبان SPL2 · آزمون ESC/POS مسدود است.|ID 04E8:3268 · SPL2 language · ESC/POS test blocked.|المعرّف 04E8:3268 · لغة SPL2 · اختبار ESC/POS محظور.|Kimlik 04E8:3268 · SPL2 dili · ESC/POS testi engellendi.
چاپگرهای شبکه|Network printers|طابعات الشبكة|Ağ yazıcıları
خواندن نام مدل، قالب‌های سند، رنگی‌بودن، دورو و وضعیت پذیرش از IPP.|Read the model name, document formats, color, duplex and acceptance status from IPP.|قراءة اسم الطراز وتنسيقات المستندات واللون والطباعة على الوجهين وحالة قبول المهام عبر IPP.|Model adını, belge biçimlerini, renkli baskıyı, çift taraflı baskıyı ve iş kabul durumunu IPP üzerinden oku.
این بانک از ادعای پشتیبانی بر اساس نام یا سازنده خودداری می‌کند؛ شناسایی سازنده با تأیید امکان چاپ یکسان نیست.|This database does not claim support based on a name or manufacturer; identifying a manufacturer is not the same as confirming print compatibility.|لا تدّعي قاعدة البيانات دعم الطباعة استنادًا إلى الاسم أو الشركة المصنعة؛ فالتعرف على الشركة لا يثبت توافق الطباعة.|Bu veritabanı yalnızca ad veya üreticiye göre destek iddiasında bulunmaz; üreticiyi tanımak yazdırma uyumluluğunu doğrulamak değildir.
مسیر عمومی برای استفاده با برندها و مدل‌های گوناگون|General route for different brands and models|مسار عام للاستخدام مع علامات تجارية وطرازات مختلفة|Farklı marka ve modeller için genel yöntem
چاپگر را روشن کن و با Wi‑Fi یا روش پشتیبانی‌شده به دستگاه متصل کن.|Turn on the printer and connect it to your device over Wi‑Fi or another supported method.|شغّل الطابعة وصِلها بجهازك عبر Wi‑Fi أو بطريقة مدعومة أخرى.|Yazıcıyı aç ve Wi-Fi veya desteklenen başka bir yöntemle cihazına bağla.
در اندروید، سرویس چاپ پیش‌فرض یا سرویس سازگار مثل Mopria را در تنظیمات چاپ فعال کن.|On Android, enable Default Print Service or a compatible service such as Mopria in print settings.|في Android، فعّل خدمة الطباعة الافتراضية أو خدمة متوافقة مثل Mopria في إعدادات الطباعة.|Android'de yazdırma ayarlarından Varsayılan Yazdırma Hizmeti veya Mopria gibi uyumlu bir hizmeti etkinleştir.
در کامپیوتر، درایور چاپگر و چاپگر را در تنظیمات سیستم‌عامل نصب/اضافه کن.|On your computer, install the printer driver and add the printer in operating system settings.|على الكمبيوتر، ثبّت برنامج تشغيل الطابعة وأضف الطابعة من إعدادات نظام التشغيل.|Bilgisayarında yazıcı sürücüsünü yükle ve yazıcıyı işletim sistemi ayarlarından ekle.
در SMART PRINT PRO فایل را انتخاب کن و «چاپ» را بزن؛ سپس چاپگر و گزینه‌های نهایی را در پنجرهٔ چاپ سیستم انتخاب کن.|In SMART PRINT PRO, select a file and tap “Print”; then choose the printer and final options in the system dialog.|في SMART PRINT PRO، حدد ملفًا واضغط «طباعة»؛ ثم اختر الطابعة والخيارات النهائية في نافذة النظام.|SMART PRINT PRO'da dosyayı seçip “Yazdır”a dokun; ardından sistem penceresinde yazıcıyı ve son seçenekleri belirle.
در SMART PRINT PRO فایل را انتخاب کن و «چاپ» را بزن؛ سپس چاپگر و گزینه‌های نهایی را در پنجرهٔ سیستم انتخاب کن.|In SMART PRINT PRO, select a file and tap “Print”; then choose the printer and final options in the system dialog.|في SMART PRINT PRO، حدد ملفًا واضغط «طباعة»؛ ثم اختر الطابعة والخيارات النهائية في نافذة النظام.|SMART PRINT PRO'da dosyayı seçip “Yazdır”a dokun; ardından sistem penceresinde yazıcıyı ve son seçenekleri belirle.
هیچ صفحهٔ HTML واحدی نمی‌تواند به‌طور قابل‌اعتماد همهٔ چاپگرها را از طریق USB، Bluetooth و Wi‑Fi مستقیماً کنترل کند. این نسخه از مسیر عمومی چاپ مرورگر/سیستم‌عامل استفاده می‌کند و برای اتصال مستقیم واقعی باید ماژول بومی و پشتیبانی پروتکل‌های مشخص به آن اضافه شود.|No single HTML page can reliably control every printer directly over USB, Bluetooth and Wi-Fi. This version uses browser/operating-system printing; true direct connectivity requires native modules and support for specific protocols.|لا يمكن لصفحة HTML واحدة التحكم بشكل موثوق في جميع الطابعات مباشرة عبر USB وBluetooth وWi‑Fi. يستخدم هذا الإصدار مسار الطباعة العام للمتصفح أو نظام التشغيل؛ ويتطلب الاتصال المباشر الحقيقي وحدات أصلية ودعم بروتوكولات محددة.|Tek bir HTML sayfası USB, Bluetooth ve Wi-Fi üzerinden tüm yazıcıları güvenilir biçimde doğrudan kontrol edemez. Bu sürüm tarayıcı/işletim sistemi yazdırma yolunu kullanır; gerçek doğrudan bağlantı yerel modüller ve belirli protokollerin desteğini gerektirir.
راهنمای چاپ اندروید|Android printing guide|دليل الطباعة في Android|Android yazdırma kılavuzu
بازگشت به استودیو|Back to studio|العودة إلى الاستوديو|Stüdyoya dön
میان‌بُرهای تنظیم چاپ برای کارهای پرتکرار.|Print-setting shortcuts for common tasks.|اختصارات إعداد الطباعة للمهام المتكررة.|Sık kullanılan işler için yazdırma ayarları.
A4، عمودی، حاشیهٔ استاندارد|A4, portrait, standard margins|A4، عمودي، هوامش قياسية|A4, dikey, standart kenar boşlukları
استفاده از قالب|Apply template|تطبيق القالب|Şablonu uygula
پیشنهاد چاپ دورو و چیدمان دوستونهٔ متن|Suggest duplex printing and two-column text layout|اقتراح الطباعة على الوجهين وتخطيط النص بعمودين|Çift taraflı baskı ve iki sütunlu metin düzeni öner
حاشیهٔ باریک، مقیاس متناسب|Narrow margins, fit to page|هوامش ضيقة، ملاءمة الصفحة|Dar kenar boşlukları, sayfaya sığdır
A4، دورو، چیدمان دوستونهٔ متن|A4, duplex, two-column text layout|A4، على الوجهين، تخطيط النص بعمودين|A4, çift taraflı, iki sütunlu metin düzeni
حفظ خوانایی جدول و متن فارسی|Preserve Persian table and text readability|الحفاظ على وضوح الجداول والنص الفارسي|Farsça tablo ve metin okunabilirliğini koru
گزینه‌ها را خودت تنظیم کن|Customize the options|خصص الخيارات بنفسك|Seçenekleri kendin ayarla
باز کردن تنظیمات|Open settings|فتح الإعدادات|Ayarları aç
قالب‌ها تنظیمات پیشنهادی‌اند؛ پشتیبانی نهایی دورو، حاشیه و رنگ به چاپگر و درایور وابسته است.|Templates provide suggested settings; actual duplex, margin and color support depends on the printer and its driver.|القوالب إعدادات مقترحة؛ ويعتمد الدعم الفعلي للطباعة على الوجهين والهوامش والألوان على الطابعة وبرنامج التشغيل.|Şablonlar önerilen ayarları sunar; gerçek çift taraflı baskı, kenar boşluğu ve renk desteği yazıcıya ve sürücüsüne bağlıdır.
ظاهر، رفتار و اطلاعات موقت برنامه را مدیریت کن.|Manage the app appearance, behavior and temporary data.|أدر مظهر التطبيق وسلوكه وبياناته المؤقتة.|Uygulamanın görünümünü, davranışını ve geçici verilerini yönet.
ذخیرهٔ تنظیمات غیرحساس روی همین دستگاه|Save non-sensitive settings on this device|حفظ الإعدادات غير الحساسة على هذا الجهاز|Hassas olmayan ayarları bu cihazda sakla
تأیید پیش از بازکردن مسیر چاپ|Confirm before opening the print flow|التأكيد قبل فتح مسار الطباعة|Yazdırma akışını açmadan önce onayla
این نسخه به سرور وصل نمی‌شود و فایل‌ها را آپلود نمی‌کند. فایل‌های انتخاب‌شده فقط تا زمانی که صفحه باز است در حافظهٔ این نشست نگهداری می‌شوند.|This version does not connect to a server or upload files. Selected files are stored in session memory only while the page is open.|لا يتصل هذا الإصدار بخادم ولا يرفع الملفات. تُحفظ الملفات المحددة في ذاكرة الجلسة ما دامت الصفحة مفتوحة فقط.|Bu sürüm sunucuya bağlanmaz ve dosya yüklemez. Seçilen dosyalar yalnızca sayfa açıkken oturum belleğinde tutulur.
در این فایل، دستیار هوشمند یک تحلیل‌گر محلی دستورهاست، نه مدل هوش مصنوعی ابری. هیچ داده یا نتیجه‌ای ساختگی دربارهٔ وضعیت چاپگر اعلام نمی‌شود.|In this app, the assistant is a local instruction analyzer, not a cloud AI model. No printer status or result is fabricated.|في هذا التطبيق، المساعد محلل محلي للتعليمات وليس نموذج ذكاء اصطناعي سحابيًا. ولا يتم اختلاق أي بيانات أو نتائج عن حالة الطابعة.|Bu uygulamadaki asistan bulut yapay zekâ modeli değil, yerel komut analiz aracıdır. Yazıcı durumu veya sonucu uydurulmaz.
برای تبدیل نسخه به APK بومی یا برنامهٔ دسکتاپ با پشتیبانی عمیق USB/شبکه، مرحلهٔ بعدی توسعهٔ یک پوستهٔ بومی Android/Desktop و ماژول‌های درایور/پروتکل است؛ فایل HTML به‌تنهایی این دسترسی‌ها را ندارد.|Deep USB/network support in a native APK or desktop app requires an Android/Desktop native shell and driver/protocol modules; HTML alone cannot provide these capabilities.|يتطلب الدعم المتقدم لـ USB والشبكة في APK أصلي أو تطبيق سطح مكتب تطوير غلاف Android/Desktop أصلي ووحدات تشغيل وبروتوكول؛ ولا يوفر ملف HTML وحده هذه الإمكانات.|Yerel APK veya masaüstü uygulamasında gelişmiş USB/ağ desteği Android/Desktop yerel kabuğu ile sürücü/protokol modülleri gerektirir; tek başına HTML bu erişimi sağlayamaz.
استودیو|Studio|الاستوديو|Stüdyo
دستیار|Assistant|المساعد|Asistan
این صفحه رابط برنامه است و چاپ مستقیم آن محتوایی ندارد. فایل را در SMART PRINT PRO انتخاب کن و دکمهٔ «چاپ» را بزن.|This page is the app interface and has no printable content of its own. Select a file in SMART PRINT PRO and tap “Print”.|هذه الصفحة هي واجهة التطبيق ولا تحتوي على محتوى للطباعة المباشرة. حدد ملفًا في SMART PRINT PRO واضغط «طباعة».|Bu sayfa uygulama arayüzüdür ve doğrudan yazdırılabilir içerik barındırmaz. SMART PRINT PRO'da bir dosya seçip “Yazdır”a dokun.
`;
const table=Object.create(null),reverse=Object.create(null);
(DATA+'\n'+EXTRA).split('\n').forEach(line=>{const parts=line.split('|');if(parts.length!==4)return;table[parts[0]]=parts.slice(1);parts.slice(1).forEach(v=>{if(v)reverse[v]=parts[0]})});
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
const ORIGINAL_TEXT=new WeakMap(),ORIGINAL_ATTRS=new WeakMap();let pageTitleSource='';
function translateText(node){if(!node||node.nodeType!==3)return;const p=node.parentElement;if(p&&(/^(SCRIPT|STYLE)$/i.test(p.tagName)||p.closest('textarea,input,script,style,pre,code,[contenteditable="true"],.file-name,.ltr,[data-no-translate]')))return;let raw=ORIGINAL_TEXT.get(node);if(raw===undefined){raw=node.nodeValue;ORIGINAL_TEXT.set(node,raw)}const trimmed=raw.trim(),leading=(raw.match(/^\s*/) || [''])[0],trailing=(raw.match(/\s*$/) || [''])[0],out=t(trimmed),next=leading+out+trailing;if(node.nodeValue!==next)node.nodeValue=next}
function translateAttrs(el){if(!el||el.nodeType!==1)return;let original=ORIGINAL_ATTRS.get(el);if(!original){original=Object.create(null);ORIGINAL_ATTRS.set(el,original)}['title','aria-label','placeholder','alt'].forEach(attr=>{if(el.hasAttribute(attr)){if(original[attr]===undefined)original[attr]=el.getAttribute(attr);const after=t(original[attr]);if(el.getAttribute(attr)!==after)el.setAttribute(attr,after)}})}
function translateTree(rootNode){if(!rootNode)return;const start=rootNode.nodeType===9?rootNode.documentElement:rootNode;if(!start)return;if(start.nodeType===3){translateText(start);return}if(start.nodeType!==1)return;translateAttrs(start);if(/^(SCRIPT|STYLE)$/i.test(start.tagName))return;const doc=start.ownerDocument||root.document;if(!doc||!doc.createTreeWalker)return;const walker=doc.createTreeWalker(start,root.NodeFilter?root.NodeFilter.SHOW_TEXT:4),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(translateText);const all=start.querySelectorAll?start.querySelectorAll('*'):[];Array.prototype.forEach.call(all,translateAttrs)}
function setLanguage(next,save){if(!META[next])next='fa';language=next;if(root.document){const doc=root.document;doc.documentElement.lang=next;doc.documentElement.dir=META[next].dir;['languageSelect','languageSelectSettings'].forEach(id=>{const el=doc.getElementById(id);if(el)el.value=next});if(doc.title)doc.title=t(pageTitleSource||doc.title,next);translateTree(doc.documentElement)}if(save!==false){try{if(root.localStorage)root.localStorage.setItem('spp_language',next)}catch(e){}}if(root.dispatchEvent&&typeof root.CustomEvent==='function')root.dispatchEvent(new root.CustomEvent('spp-language-change',{detail:{language:next,direction:META[next].dir}}));return next}
function init(){if(initialized||!root.document)return;initialized=true;pageTitleSource=root.document.title;let saved='fa';try{saved=root.localStorage&&root.localStorage.getItem('spp_language')||'fa'}catch(e){}if(root.MutationObserver){const observer=new root.MutationObserver(records=>records.forEach(r=>{if(r.type==='characterData')translateText(r.target);else if(r.type==='attributes')translateAttrs(r.target);else Array.prototype.forEach.call(r.addedNodes||[],n=>{if(n.nodeType===1)translateTree(n);else if(n.nodeType===3)translateText(n)})}));observer.observe(root.document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']})}['languageSelect','languageSelectSettings'].forEach(id=>{const el=root.document.getElementById(id);if(el)el.addEventListener('change',()=>setLanguage(el.value,true))});setLanguage(META[saved]?saved:'fa',false)}
root.SPPi18n={locales:codes,get language(){return language},get locale(){return META[language].locale},get direction(){return META[language].dir},t,setLanguage,formatNumber,translateTree,init};
})(typeof globalThis!=='undefined'?globalThis:this);