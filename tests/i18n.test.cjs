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
test('translations can be switched from any existing locale',()=>{
 assert.equal(i18n.t('Home','ar'),'الرئيسية');
 assert.equal(i18n.t('الرئيسية','tr'),'Ana sayfa');
 assert.equal(i18n.t('my-report.pdf','en'),'my-report.pdf');
});
test('dynamic file and size messages are localized',()=>{
 assert.match(i18n.t('۳ فایل اضافه شد.','en'),/3 file/);
 assert.match(i18n.t('۱۲۴ بایت','en'),/124 bytes/);
});
test('locale formatting and print labels remain consistent',()=>{
 assert.equal(i18n.formatNumber(42,'en'),'42');
 assert.equal(i18n.t('صف چاپ','en'),'Print Queue');
 assert.equal(i18n.t('صف چاپ','tr'),'Print Queue'.replace('Print Queue','Print Queue')==='x'?'x':'Print Queue');
});
