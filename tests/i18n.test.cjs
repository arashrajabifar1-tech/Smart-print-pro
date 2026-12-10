const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../www/i18n.js'),'utf8');
const sandbox={};vm.runInNewContext(source,sandbox,{filename:'i18n.js'});
const i18n=sandbox.SPPi18n;

test('all supported locales and writing directions',()=>{
 assert.deepEqual(Array.from(i18n.locales),['fa','en','ar','tr']);
 assert.equal(i18n.direction,'rtl');
 assert.equal(i18n.t('خانه','en'),'Home');
 assert.equal(i18n.t('خانه','ar'),'الرئيسية');
 assert.equal(i18n.t('خانه','tr'),'Ana sayfa');
});

test('translation lookup is reversible across language changes',()=>{
 assert.equal(i18n.t('Home','ar'),'الرئيسية');
 assert.equal(i18n.t('الرئيسية','tr'),'Ana sayfa');
 assert.equal(i18n.t('custom-file.pdf','en'),'custom-file.pdf');
});

test('dynamic file counts and byte units are localized',()=>{
 assert.match(i18n.t('۳ فایل اضافه شد.','en'),/3 file/);
 assert.match(i18n.t('۱۲۴ بایت','en'),/124 bytes/);
 assert.match(i18n.t('۲ تصویر در ۱ صفحهٔ PDF آماده شد.','tr'),/2 görsel/);
});

test('locale formatting and print labels remain consistent',()=>{
 assert.equal(i18n.formatNumber(42,'en'),'42');
 assert.equal(i18n.t('صف چاپ','en'),'Print Queue');
 assert.equal(i18n.t('صف چاپ','tr'),'Yazdırma kuyruğu');
});

test('key screen content is translated in all supported languages',()=>{
 assert.equal(i18n.t('جهت صفحه','en'),'Page orientation');
 assert.equal(i18n.t('جهت صفحه','ar'),'اتجاه الصفحة');
 assert.equal(i18n.t('جهت صفحه','tr'),'Sayfa yönü');
 assert.equal(i18n.t('کشف mDNS (بومی)','en'),'Discover mDNS (native)');
 assert.equal(i18n.t('چاپگرهای شبکه','ar'),'طابعات الشبكة');
 assert.match(i18n.t('ظاهر، رفتار و اطلاعات موقت برنامه را مدیریت کن.','tr'),/uygulamanın görünümünü/i);
});
test('translations preserve original text as the source for language changes',()=>{
 assert.equal(i18n.t('حالت دو رو','en'),'Duplex mode');
 assert.equal(i18n.t('حالت دو رو','tr'),'Çift taraflı yazdırma');
 assert.equal(i18n.t('رنگ','fa'),'رنگ');
});
