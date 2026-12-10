const test=require('node:test');
const assert=require('node:assert/strict');
require('../www/print-intelligence.js');
const ai=globalThis.SPPPrintIntelligence;

test('Persian numerals, Arabic variants and copied quantity are parsed',()=>{
  const r=ai.analyzeRequest('این فایل را روی آ۴ سیاه‌وسفید، دورو و ۳ نسخه چاپ کن',{paperSize:'A5',colorMode:'color',sides:'simplex',copies:'1'});
  assert.equal(r.settings.paperSize,'A4');
  assert.equal(r.settings.colorMode,'bw');
  assert.equal(r.settings.sides,'duplex');
  assert.equal(r.settings.copies,'3');
  assert.ok(r.confidence>=45);
});

test('economy intent suggests duplex and draft without overriding explicit color',()=>{
  const r=ai.analyzeRequest('برای صرفه جویی در کاغذ چاپ کن',{colorMode:'color',quality:'high'});
  assert.equal(r.settings.sides,'duplex');
  assert.equal(r.settings.quality,'draft');
  assert.equal(r.settings.colorMode,'color');
});

test('image intent suggests high quality and supports page layout parsing',()=>{
  const r=ai.analyzeRequest('عکس را با کیفیت بالا و متن را دوستونه چاپ کن',{quality:'standard',pagesPerSheet:'1'});
  assert.equal(r.settings.quality,'high');
  assert.equal(r.settings.pagesPerSheet,'2');
  assert.ok(r.reasons.some(x=>x.includes('فایل‌های متنی')));
});

test('unsafe unsupported page range and booklet claims are disclosed',()=>{
  const r=ai.analyzeRequest('جزوه و صفحات ۲ تا ۸ را چاپ کن',{},{file:{ext:'docx',size:1024}});
  assert.deepEqual(r.pageRange,{from:2,to:8});
  assert.ok(r.warnings.some(x=>x.includes('بازه')));
  assert.ok(r.warnings.some(x=>x.includes('جزوه')));
  assert.ok(r.warnings.some(x=>x.includes('PDF')));
});

test('preflight scores device state, format, color and duplex support',()=>{
  const r=ai.analyzeRequest('چاپ رنگی و دورو',{colorMode:'color',sides:'duplex'},{file:{ext:'pdf',size:1000,pageCount:10},printer:{protocol:'ipp',model:'Test Printer',ipp:{accepting:false,stateNum:5,color:false,duplex:false,formats:['image/jpeg']}}});
  assert.ok(r.score<70);
  assert.ok(r.warnings.some(x=>x.includes('توقف')));
  assert.ok(r.warnings.some(x=>x.includes('رنگی')));
  assert.ok(r.warnings.some(x=>x.includes('دورو')));
  assert.ok(r.warnings.some(x=>x.includes('PDF')));
  assert.equal(r.estimate.sheets,5);
});

test('text columns never reduce the calculated physical paper count',()=>{
  const r=ai.analyzeRequest('متن را دوستونه چاپ کن',{pagesPerSheet:'2',sides:'simplex'},{file:{ext:'txt',size:2000,pageCount:8,pageCountEstimated:true}});
  assert.equal(r.estimate.pages,8);
  assert.equal(r.estimate.sheets,8);
  assert.equal(r.estimate.textColumns,2);
  assert.equal(r.estimate.approximate,true);
});

test('page range parser rejects invalid ranges',()=>{
  assert.equal(ai.pageRange('صفحه ۸ تا ۲'),null);
  assert.equal(ai.pageRange('صفحات ۲ تا ۸').to.toString(),'8');
});

test('Samsung and YHK printer advice is precise and conservative',()=>{
  assert.equal(ai.printerAdvice({driverFamily:'samsung-spl2'}).level,'warning');
  assert.equal(ai.printerAdvice({driverFamily:'yhk-spp-candidate'}).level,'experimental');
});
