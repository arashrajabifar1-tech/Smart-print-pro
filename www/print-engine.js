(function(root){'use strict';
const VERSION='0.1.0';
const PAPERS=Object.freeze({A4:[210,297],A5:[148,210],A3:[297,420],LETTER:[216,279],LEGAL:[216,356],PHOTO_4X6:[102,152]});
const PROFILES=[
 {id:'samsung-ml1610',name:'Samsung ML-1610',vendorIds:[0x04e8],productIds:[],protocol:'SPL2/QPDL',driver:'SpliX 2.0.2',transport:['usb'],mono:true,maxDpi:600,confidence:'model-family',notes:'مدل در پایگاه OpenPrinting برای SpliX ثبت شده؛ تطبیق دقیق VID/PID و آزمون چاپ لازم است.'},
 {id:'ipp-everywhere',name:'IPP Everywhere printer',protocol:'IPP',driver:'Android/IPP transport',transport:['ipp','ipps'],mono:false,maxDpi:null},
 {id:'pcl',name:'PCL printer',protocol:'PCL',driver:'PCL raster pipeline',transport:['usb','ipp','network'],mono:false,maxDpi:null},
 {id:'postscript',name:'PostScript printer',protocol:'PostScript',driver:'PDF/PostScript pipeline',transport:['ipp','network','usb'],mono:false,maxDpi:null}
];
function hex(n){return Number.isFinite(Number(n))?'0x'+Number(n).toString(16).toUpperCase().padStart(4,'0'):''}
function assessDevice(d={}){
 const interfaces=Array.isArray(d.interfaces)?d.interfaces:[],ids=[d.vendorIdHex||hex(d.vendorId),d.productIdHex||hex(d.productId)];
 const exact=PROFILES.find(p=>p.id==='samsung-ml1610'&&ids[0]==='0x04E8'&&(/1610/i.test((d.productName||'')+' '+(d.manufacturerName||''))));
 const name=(d.productName||'')+' '+(d.manufacturerName||'');
 const samsung1610=/samsung/i.test(name)&&/ml\s*[- ]?1610/i.test(name);
 const printerClass=interfaces.some(x=>Number(x.class)===7)||d.printerInterface===true;
 const bulkOut=interfaces.some(x=>(x.endpoints||[]).some(e=>e.direction==='out'&&Number(e.type)===2));
 let profile=exact|| (samsung1610?PROFILES[0]:null);
 if(!profile&&d.transport==='ipp')profile=PROFILES[1];
 if(!profile&&/postscript|\bps\b/i.test(name))profile=PROFILES[3];
 if(!profile&&/pcl/i.test(name))profile=PROFILES[2];
 const warnings=[];
 if(!profile)warnings.push('زبان چاپگر از اطلاعات فعلی قطعی نیست؛ قبل از ارسال داده باید درایور تعیین شود.');
 if(d.deviceName&&!d.permissionGranted)warnings.push('برای ارتباط USB ابتدا مجوز سیستم لازم است.');
 if(d.deviceName&&!bulkOut)warnings.push('خروجی Bulk در توصیفگرها تأیید نشده؛ مسیر انتقال مستقیم هنوز قابل تأیید نیست.');
 if(printerClass===false&&d.deviceName)warnings.push('رابط USB از کلاس استاندارد Printer نیست؛ ممکن است دستگاه از رابط اختصاصی استفاده کند.');
 const confidence=profile?(exact?'high':'medium'):(printerClass?'low':'none');
 return Object.freeze({profileId:profile?.id||null,profileName:profile?.name||'چاپگر ناشناخته',protocol:profile?.protocol||'Unknown',driver:profile?.driver||'نیازمند شناسایی',confidence,confidenceLabel:{high:'زیاد',medium:'متوسط',low:'کم',none:'نامشخص'}[confidence],printerClass,bulkOut,permissionRequired:!!d.deviceName&&!d.permissionGranted,readyForDirectPrint:false,warnings,reason:profile?'پروفایل احتمالی از روی اطلاعات شناسایی انتخاب شد؛ سازگاری عملی هنوز آزموده نشده است.':'اطلاعات سخت‌افزاری برای انتخاب مطمئن درایور کافی نیست.'});
}
function validateJob(input={}){
 const j={paper:'A4',orientation:'portrait',copies:1,dpi:300,colorMode:'mono',duplex:'simplex',quality:'normal',scale:'fit',marginMm:5,...input};
 const errors=[],warnings=[];
 if(!PAPERS[j.paper])errors.push('paper');
 if(!['portrait','landscape'].includes(j.orientation))errors.push('orientation');
 if(!Number.isInteger(Number(j.copies))||j.copies<1||j.copies>99)errors.push('copies');
 if(![150,200,300,600,1200].includes(Number(j.dpi)))errors.push('dpi');
 if(!['mono','color','grayscale'].includes(j.colorMode))errors.push('colorMode');
 if(!['simplex','long-edge','short-edge','manual'].includes(j.duplex))errors.push('duplex');
 if(!['draft','normal','high'].includes(j.quality))errors.push('quality');
 if(!['fit','fill','actual'].includes(j.scale))errors.push('scale');
 if(!Number.isFinite(Number(j.marginMm))||j.marginMm<0||j.marginMm>25)errors.push('marginMm');
 if(j.duplex!=='simplex')warnings.push('قابلیت دورو باید توسط چاپگر و مسیر درایور پشتیبانی شود؛ در غیر این صورت چاپ دستی لازم است.');
 if(j.colorMode==='color')warnings.push('چاپ رنگی فقط در صورت پشتیبانی سخت‌افزاری چاپگر فعال خواهد بود.');
 return Object.freeze({valid:errors.length===0,job:Object.freeze(j),errors,warnings});
}
function estimateRasterBytes(widthMm,heightMm,dpi,channels=1){
 const values=[widthMm,heightMm,dpi,channels].map(Number);
 if(!values.every(Number.isFinite)||values[0]<=0||values[1]<=0||values[2]<=0||!Number.isInteger(values[3])||values[3]<1||values[3]>4)throw new RangeError('Invalid raster dimensions, DPI or channel count');
 const w=Math.ceil(values[0]/25.4*values[2]),h=Math.ceil(values[1]/25.4*values[2]),bytes=w*h*values[3];
 if(!Number.isSafeInteger(bytes))throw new RangeError('Raster estimate exceeds safe integer range');
 return Object.freeze({widthPx:w,heightPx:h,bytes,megabytes:bytes/1048576});
}
function planRasterBands(widthPx,heightPx,channels=1,budgetBytes=4*1024*1024){
 const [w,h,c,b]=[widthPx,heightPx,channels,budgetBytes].map(Number);
 if(![w,h,c,b].every(Number.isFinite)||w<=0||h<=0||!Number.isInteger(c)||c<1||c>4||b<=0)throw new RangeError('Invalid raster band parameters');
 const rowBytes=Math.ceil(w*c),rows=Math.max(1,Math.floor(b/rowBytes)),peakBytes=Math.min(h,rows)*rowBytes;
 return Object.freeze({rowBytes,rowsPerBand:rows,bandCount:Math.ceil(h/rows),peakBytes,budgetBytes:b,budgetExceeded:rowBytes>b});
}
const QUEUE_STATES=Object.freeze(['queued','handed-off','failed','cancelled']);
function createQueueEntry(input={}){
 const now=Number.isFinite(Number(input.createdAt))?Number(input.createdAt):Date.now();
 return Object.freeze({id:String(input.id||('job-'+now)),name:String(input.name||'Print job').slice(0,120),state:'queued',attempt:0,createdAt:now,updatedAt:now,error:null});
}
function transitionQueueEntry(entry,next,error=null,now=Date.now()){
 if(!entry||!QUEUE_STATES.includes(entry.state)||!QUEUE_STATES.includes(next))throw new TypeError('Invalid queue entry or state');
 const allowed={queued:['handed-off','failed','cancelled'],'handed-off':['failed'],failed:['queued','cancelled'],cancelled:[]};
 if(!allowed[entry.state].includes(next))throw new Error('Invalid print queue transition: '+entry.state+' -> '+next);
 return Object.freeze({...entry,state:next,attempt:entry.attempt+(next==='queued'&&entry.state==='failed'?1:0),updatedAt:now,error:next==='failed'?String(error||'Unknown error').slice(0,240):null});
}
function compatibleOptions(profile,requested={}){
 const p=profile||{},out={...requested},warnings=[];
 if(p.mono&&out.colorMode==='color'){out.colorMode='grayscale';warnings.push('چاپگر تک‌رنگ است؛ حالت رنگی به خاکستری تغییر کرد.');}
 if(p.maxDpi&&Number(out.dpi)>p.maxDpi){out.dpi=p.maxDpi;warnings.push('وضوح به حداکثر اعلام‌شده چاپگر کاهش یافت.');}
 if(out.duplex&&out.duplex!=='simplex'){warnings.push('پشتیبانی دورو برای این مدل تأیید نشده است.');}
 return Object.freeze({options:Object.freeze(out),warnings});
}
root.SPPPrintEngine=Object.freeze({VERSION,PAPERS,PROFILES,QUEUE_STATES,assessDevice,validateJob,estimateRasterBytes,planRasterBands,compatibleOptions,createQueueEntry,transitionQueueEntry});
})(globalThis);
