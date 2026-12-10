(function(root){
  'use strict';
  const DIGITS='۰۱۲۳۴۵۶۷۸۹';
  const RULES=[
    ['paperSize','A4',/(?:\ba4\b|آ\s*4|ای\s*4|قطع\s*آ4)/],
    ['paperSize','A5',/(?:\ba5\b|آ\s*5|ای\s*5)/],
    ['paperSize','Letter',/(?:\bletter\b|لتر)/],
    ['paperSize','Legal',/(?:\blegal\b|لگال)/],
    ['orientation','landscape',/(?:افقی|landscape|چشم\s*انداز)/],
    ['orientation','portrait',/(?:عمودی|portrait)/],
    ['colorMode','bw',/(?:سیاه\s*و\s*سفید|سیاه\s*سفید|تک\s*رنگ|monochrome|grayscale|black\s*(?:and|&)\s*white|\bb\s*\/\s*w\b)/],
    ['colorMode','color',/(?:رنگی|تمام\s*رنگ|colour|color)/],
    ['sides','duplex',/(?:دورو|دو\s*طرفه|دو\s*رو|duplex|double\s*sided|two\s*sided)/],
    ['sides','simplex',/(?:یک\s*رو|یک\s*طرفه|simplex|single\s*sided)/],
    ['scaleMode','fit',/(?:متناسب\s*با\s*صفحه|جا\s*بگیر|fit\s*(?:to\s*)?page)/],
    ['scaleMode','actual',/(?:اندازه\s*اصلی|اندازه\s*واقعی|actual\s*size)/],
    ['scaleMode','shrink',/(?:کوچک\s*سازی|کوچک\s*کن|shrink)/],
    ['marginSize','none',/(?:بدون\s*حاشیه|بی\s*حاشیه|borderless)/],
    ['marginSize','narrow',/(?:حاشیه\s*(?:کم|باریک|کوچک)|narrow\s*margin)/],
    ['marginSize','wide',/(?:حاشیه\s*(?:زیاد|پهن|بزرگ)|wide\s*margin)/],
    ['marginSize','normal',/(?:حاشیه\s*(?:استاندارد|معمولی|عادی)|normal\s*margin)/],
    ['quality','draft',/(?:پیش\s*نویس|کیفیت\s*پایین|تونر\s*کمتر|جوهر\s*کمتر|draft|eco\s*mode)/],
    ['quality','high',/(?:کیفیت\s*(?:بالا|عالی)|عکس\s*با\s*کیفیت|high\s*quality|photo\s*quality)/],
    ['quality','standard',/(?:کیفیت\s*استاندارد|standard\s*quality)/],
    ['fitPersian',true,/(?:فارسی|متن\s*فارسی|persian|arabic\s*text)/],
    ['removeBlank',true,/(?:حذف\s*صفحه\s*خالی|صفحه\s*های\s*خالی\s*را\s*حذف|remove\s*blank)/]
  ];
  function normalize(value){
    return String(value==null?'':value).toLowerCase()
      .replace(/[۰-۹]/g,c=>String(DIGITS.indexOf(c)))
      .replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)))
      .replace(/ي/g,'ی').replace(/ك/g,'ک')
      .replace(/[\u064b-\u065f\u0640]/g,'')
      .replace(/[\u200c\u200e\u200f]/g,' ')
      .replace(/[،؛]/g,' ').replace(/\s+/g,' ').trim();
  }
  function parseCopies(text){
    const t=normalize(text);
    const patterns=[/(?:تعداد\s*نسخه|نسخه|کپی|copies|copy)\s*[:：]?\s*(\d{1,3})/,/(\d{1,3})\s*(?:نسخه|کپی|copies|copy)/];
    for(const re of patterns){const m=t.match(re);if(m)return Math.max(1,Math.min(99,Number(m[1])))}
    return null;
  }
  function pageRange(text){
    const t=normalize(text);
    const m=t.match(/(?:صفحه(?:ها|ات)?|صفحات|pages?)\s*[:：]?\s*(\d{1,4})\s*(?:تا|ال[یي]|-|to)\s*(\d{1,4})/);
    if(!m)return null;
    const a=Number(m[1]),b=Number(m[2]);
    if(a<1||b<a||b>9999)return null;
    return {from:a,to:b};
  }
  function detectIntentConflicts(text){
    const t=normalize(text),conflicts=[];
    const pairs=[
      ['colorMode',/(?:سیاه\s*و\s*سفید|سیاه\s*سفید|تک\s*رنگ|monochrome|grayscale|\bb\s*\/\s*w\b)/,/(?:رنگی|تمام\s*رنگ|\bcolou?r\b)/,'درخواست هم‌زمان چاپ رنگی و سیاه‌وسفید'],
      ['sides',/(?:دورو|دو\s*طرفه|دو\s*رو|duplex|double\s*sided|two\s*sided)/,/(?:یک\s*رو|یک\s*طرفه|simplex|single\s*sided)/,'درخواست هم‌زمان چاپ یک‌رو و دورو'],
      ['orientation',/(?:افقی|landscape|چشم\s*انداز)/,/(?:عمودی|portrait)/,'درخواست هم‌زمان جهت افقی و عمودی'],
      ['paperSize',/(?:\ba4\b|آ\s*4|ای\s*4)/,/(?:\ba5\b|آ\s*5|ای\s*5)/,'درخواست هم‌زمان کاغذ A4 و A5'],
      ['paperSize',/(?:\bletter\b|لتر)/,/(?:\blegal\b|لگال)/,'درخواست هم‌زمان کاغذ Letter و Legal']
    ];
    for(const [key,a,b,label] of pairs)if(a.test(t)&&b.test(t))conflicts.push({key,label});
    return conflicts;
  }
  function estimatePdfPagesFromText(source){
    const text=String(source==null?'':source);
    if(!text||text.length>24*1024*1024)return null;
    const matches=text.match(/\/Type\s*\/Page\b/g);
    const count=matches?matches.length:0;
    return count>0&&count<=10000?count:null;
  }
  function analyzeRequest(prompt,current,context){
    const t=normalize(prompt),base={...(current||{})},patch={},reasons=[],warnings=[],matched=[];
    const conflicts=detectIntentConflicts(prompt);
    for(const [key,value,re] of RULES){
      if(re.test(t)&&!(key in patch)){patch[key]=value;matched.push(key);}
    }
    const requestedCopies=parseCopies(t);if(requestedCopies!==null){patch.copies=String(requestedCopies);matched.push('copies')}
    const columnMatch=t.match(/(?:متن\s*(?:را\s*)?)?(تک|دو|چهار|1|2|4)\s*(?:ستونه|ستون|column)/);
    const columnWords={تک:'1',دو:'2',چهار:'4'};
    const columnValue=columnMatch?(columnWords[columnMatch[1]]||columnMatch[1]):null;
    if(columnValue){patch.pagesPerSheet=columnValue;matched.push('pagesPerSheet');reasons.push('چیدمان ستون‌ها فقط روی فایل‌های متنی اعمال می‌شود و به معنی چند صفحه در یک برگ نیست.')}
    if(/صرفه\s*جویی|کمترین\s*کاغذ|کاغذ\s*کمتر|eco|save\s*paper/.test(t)){
      if(!('sides'in patch)){patch.sides='duplex';matched.push('sides')}
      if(!('quality'in patch)){patch.quality='draft';matched.push('quality')}
      reasons.push('برای کاهش مصرف کاغذ، چاپ دورو پیشنهاد شد؛ اجرای آن فقط با پشتیبانی چاپگر ممکن است.');
    }
    if(/عکس|تصویر|photo|photograph/.test(t)&&!('quality'in patch)){
      patch.quality='high';matched.push('quality');reasons.push('برای حفظ جزئیات تصویر، کیفیت بالاتر پیشنهاد شد.');
    }
    if(/فقط\s*صفحات?\s*فرد|صفحات?\s*فرد|odd\s*pages/.test(t))warnings.push('انتخاب صفحات فرد در این نسخه هنوز به‌صورت خودکار به درایور ارسال نمی‌شود.');
    if(/فقط\s*صفحات?\s*زوج|صفحات?\s*زوج|even\s*pages/.test(t))warnings.push('انتخاب صفحات زوج در این نسخه هنوز به‌صورت خودکار به درایور ارسال نمی‌شود.');
    if(/جزوه|booklet/.test(t))warnings.push('چاپ جزوهٔ واقعی نیازمند مرتب‌سازی و پشت‌وروکردن صفحات در موتور چاپ است؛ فقط تنظیمات پایه پیشنهاد شد.');
    if(/بدون\s*حاشیه|borderless/.test(t))warnings.push('چاپ بدون حاشیه فقط زمانی انجام می‌شود که خود چاپگر و اندازهٔ کاغذ آن را پشتیبانی کنند.');
    const range=pageRange(t);if(range)warnings.push('محدودهٔ صفحات '+range.from+' تا '+range.to+' تشخیص داده شد؛ انتخاب خودکار این بازه هنوز در درایور فعال نیست.');
    conflicts.forEach(c=>warnings.push('تعارض در دستور چاپ: '+c.label+'؛ اولویت با اولین گزینهٔ تشخیص‌داده‌شده است. قبل از چاپ آن را اصلاح کن.'));
    const merged={...base,...patch};
    const ctx=context||{},file=ctx.file||null,printer=ctx.printer||null;
    const fileExt=String(file&&file.ext||'').toLowerCase(),fileBytes=Number(file&&file.size||0);
    let score=100;
    if(!file){score-=22;warnings.push('هنوز فایلی برای ارزیابی انتخاب نشده است.');}
    else {
      const supported=['pdf','png','jpg','jpeg','webp','gif','bmp','svg','txt','md','csv','json','log','html','htm'];
      if(!supported.includes(fileExt)){score-=28;warnings.push('این قالب در مسیر پیش‌نمایش/چاپ مستقیم برنامه پشتیبانی نمی‌شود؛ تبدیل به PDF پیشنهاد می‌شود.');}
      if(fileBytes>40*1024*1024){score-=18;warnings.push('فایل از سقف ۴۰ مگابایت مسیر مستقیم IPP بزرگ‌تر است؛ کوچک‌سازی یا چاپ از سیستم را بررسی کن.');}
      else if(fileBytes>15*1024*1024){score-=8;warnings.push('حجم فایل نسبتاً زیاد است؛ برای جلوگیری از فشار حافظه، فایل را فشرده یا بخش‌بندی کن.');}
      if(['doc','docx','xls','xlsx','ppt','pptx','odt','rtf'].includes(fileExt)){score-=12;warnings.push('سند آفیس در برنامه به موتور تبدیل داخلی متصل نیست؛ بهتر است از برنامهٔ اصلی به PDF صادر شود.');}
    }
    if(!printer){score-=5;warnings.push('چاپگر مشخصی انتخاب نشده؛ مسیر عمومی چاپ سیستم‌عامل قابل استفاده است.');}
    else {
      if(printer.ipp){
        if(printer.ipp.accepting===false||printer.ipp.stateNum===5){score-=25;warnings.push('چاپگر اکنون کار جدید نمی‌پذیرد یا در وضعیت توقف است.');}
        if(merged.colorMode==='color'&&printer.ipp.color===false){score-=8;warnings.push('چاپگر انتخاب‌شده قابلیت رنگی گزارش نکرده است.');}
        if(merged.sides==='duplex'&&printer.ipp.duplex!==true){
          score-=8;
          warnings.push(printer.ipp.duplex===false?'چاپگر دوروی خودکار را پشتیبانی نمی‌کند.':'پشتیبانی دوروی خودکار هنوز از چاپگر تأیید نشده است.');
        }
        if(fileExt==='pdf'&&Array.isArray(printer.ipp.formats)&&printer.ipp.formats.length&&!printer.ipp.formats.includes('application/pdf')){score-=18;warnings.push('چاپگر انتخاب‌شده PDF را در قالب‌های اعلام‌شده نپذیرفته است.');}
      } else if(printer.protocol==='usb'||printer.protocol==='bluetooth'){
        if(printer.compatibility!=='transport-candidate'&&printer.compatibility!=='driver-required')score-=12;
        warnings.push('اتصال فیزیکی پیدا شده، اما زبان چاپ/درایور آن باید با آزمون اختصاصی تأیید شود.');
      }
    }
    if(!matched.length)reasons.push('درخواست شامل دستور شناخته‌شده‌ای برای تغییر تنظیمات نبود؛ تنظیمات فعلی دست‌نخورده ماند.');
    if(patch.sides==='duplex')reasons.push('چاپ دورو به‌عنوان تنظیم پیشنهادی ثبت شد؛ قبل از چاپ، پشتیبانی چاپگر را تأیید کن.');
    if(patch.colorMode==='bw')reasons.push('حالت سیاه‌وسفید برای کاهش مصرف رنگ انتخاب شد.');
    const pageCount=Number(file&&file.pageCount||0);
    const copies=Math.max(1,Math.min(99,Number(merged.copies||1)||1));
    const sides=merged.sides==='duplex'?2:1,columns=Math.max(1,Number(merged.pagesPerSheet||1));
    const sheets=pageCount>0?Math.ceil(pageCount/sides)*copies:null;
    const estimatedPages=pageCount>0?pageCount*copies:null;
    const duplexSupported=!!(printer&&printer.ipp&&printer.ipp.duplex===true);
    const baselineSimplexSheets=pageCount>0?pageCount*copies:null;
    const configuredSheets=pageCount>0?Math.ceil(pageCount/sides)*copies:null;
    const confirmedSheets=pageCount>0?(duplexSupported&&merged.sides==='duplex'?configuredSheets:baselineSimplexSheets):null;
    const confirmedSavedSheets=pageCount>0&&duplexSupported&&merged.sides==='duplex'?Math.max(0,baselineSimplexSheets-configuredSheets):0;
    const recommendations=[];
    if(conflicts.length)recommendations.push({level:'warning',title:'تعارض در دستور چاپ',detail:'چند گزینهٔ ناسازگار نوشته‌ای. قبل از ارسال، یک حالت نهایی برای هر گزینه انتخاب کن.'});
    if(file&&['doc','docx','xls','xlsx','ppt','pptx','odt','rtf'].includes(fileExt))recommendations.push({level:'action',title:'تبدیل سند به PDF',detail:'برای حفظ چیدمان بین چاپگرهای مختلف، فایل را با برنامهٔ اصلی به PDF تبدیل کن.'});
    if(!printer)recommendations.push({level:'info',title:'انتخاب چاپگر',detail:'چاپگر را شناسایی یا به‌صورت دستی انتخاب کن تا بررسی قابلیت‌ها دقیق‌تر شود.'});
    if(pageCount>1&&printer&&printer.ipp&&printer.ipp.duplex===true&&merged.sides!=='duplex')recommendations.push({level:'save',title:'کاهش مصرف کاغذ',detail:'این چاپگر قابلیت دوروی خودکار را اعلام کرده است؛ چاپ دورو می‌تواند تعداد برگ‌ها را کاهش دهد.'});
    if(merged.sides==='duplex'&&!duplexSupported)recommendations.push({level:'warning',title:'دورو هنوز تأیید نشده',detail:'تنظیم دورو انتخاب شده، اما چاپگر یا درایور پشتیبانی آن را تأیید نکرده است.'});
    if(printer&&printer.driverFamily==='samsung-spl2')recommendations.push({level:'warning',title:'درایور اختصاصی لازم است',detail:'Samsung ML-1610 به مسیر SPL2 نیاز دارد؛ از ارسال ESC/POS خودداری کن و فعلاً مسیر چاپ سیستم را بررسی کن.'});
    if(printer&&printer.driverFamily==='yhk-spp-candidate'&&file&&!['png','jpg','jpeg','webp','gif','bmp'].includes(fileExt))recommendations.push({level:'action',title:'قالب مناسب چاپ حرارتی',detail:'مسیر آزمایشی YHK در این شاخه برای تصویر است؛ PDF و سند را از مسیر چاپ سیستم ارسال کن.'});
    if(pageCount>0&&copies>1)recommendations.push({level:'info',title:'بررسی تعداد نسخه',detail:'تعداد برگ‌ها در برآورد با تعداد نسخه ضرب شده است؛ گزینهٔ تعداد نسخه را در پنجرهٔ چاپ نیز کنترل کن.'});
    if(!recommendations.length)recommendations.push({level:'success',title:'آمادهٔ بازبینی',detail:'تعارض شناخته‌شده‌ای یافت نشد؛ پیش‌نمایش و گزینه‌های نهایی چاپگر را پیش از ارسال بررسی کن.'});
    const coverage=Math.min(98,Math.max(35,45+matched.length*8+(file?8:0)+(printer?8:0)));
    return {
      settings:merged,patch,matched:[...new Set(matched)],reasons,warnings,conflicts,recommendations,
      score:Math.max(0,Math.min(100,score-conflicts.length*8)),confidence:coverage,coverage,
      pageRange:range,
      estimate:{pages:estimatedPages,sheets,known:pageCount>0,approximate:!!(file&&file.pageCountEstimated),copies,sidesPerSheet:sides,textColumns:columns},
      paperUse:{known:pageCount>0,baselineSimplexSheets,configuredSheets,confirmedSheets,confirmedSavedSheets,duplexSupported},
      engine:'local-rules-v3'
    };
  }
  function printerAdvice(printer){
    if(!printer)return {level:'info',title:'چاپگر انتخاب نشده',detail:'از چاپ سیستم‌عامل استفاده کن یا یک چاپگر IPP را شناسایی و بررسی کن.'};
    if(printer.driverFamily==='samsung-spl2')return {level:'warning',title:'نیازمند درایور Samsung SPL2',detail:'USB شناسایی شده؛ چاپ مستقیم تا آماده‌شدن درایور SPL2 غیرفعال است.'};
    if(printer.driverFamily==='yhk-spp-candidate')return {level:'experimental',title:'پروفایل YHK / SPP آزمایشی',detail:'فقط مسیر تصویری حرارتی در این شاخه آزمایش می‌شود؛ خروج کاغذ باید کنترل شود.'};
    if(printer.ipp)return {level:printer.ipp.accepting&&printer.ipp.stateNum!==5?'success':'warning',title:printer.ipp.accepting&&printer.ipp.stateNum!==5?'IPP آمادهٔ پذیرش کار':'IPP نیازمند بررسی',detail:(printer.model||printer.name||'چاپگر شبکه')+' · '+(printer.ipp.formats||[]).slice(0,4).join(', ')};
    return {level:'warning',title:'درایور تأیید نشده',detail:'نام/شناسهٔ دستگاه ثبت شده، اما پروتکل چاپ و سازگاری واقعی هنوز اثبات نشده است.'};
  }
  root.SPPPrintIntelligence=Object.freeze({normalize,parseCopies,pageRange,detectIntentConflicts,estimatePdfPagesFromText,analyzeRequest,printerAdvice});
})(typeof globalThis!=='undefined'?globalThis:this);
