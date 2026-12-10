(function(root){
  'use strict';
  const SAMSUNG_VENDOR_ID=0x04e8, ML1610_PRODUCT_ID=0x3268;
  const USB_VENDORS=Object.freeze({0x03f0:'HP',0x040a:'Kodak',0x043d:'Lexmark',0x04a5:'BenQ',0x04a9:'Canon',0x04b8:'Epson',0x04c8:'Konica',0x04e8:'Samsung',0x04f9:'Brother',0x0482:'Kyocera',0x0550:'Fuji Xerox',0x05ca:'Ricoh'});
  const NETWORK_BRANDS=[
    [/\bhp\b|hewlett[ -]?packard/i,'HP'],[/canon/i,'Canon'],[/epson/i,'Epson'],
    [/brother/i,'Brother'],[/samsung/i,'Samsung'],[/xerox/i,'Xerox'],
    [/lexmark/i,'Lexmark'],[/kyocera/i,'Kyocera'],[/ricoh/i,'Ricoh'],
    [/fuji\s*film|fujifilm/i,'Fujifilm'],[/pantum/i,'Pantum'],[/zebra/i,'Zebra'],[/dymo/i,'DYMO']
  ];
  function classifyUsb(device){
    const vendorId=Number(device&&device.vendorId),productId=Number(device&&device.productId);
    const vendor=USB_VENDORS[vendorId]||String(device&&(device.manufacturerName||device.manufacturer)||'').trim()||'سازندهٔ ناشناخته';
    if(vendorId===SAMSUNG_VENDOR_ID&&productId===ML1610_PRODUCT_ID){
      return{manufacturer:'Samsung',manufacturerLabel:'سامسونگ',model:'Samsung ML-1610',driverFamily:'samsung-spl2',compatibility:'driver-required',protocolHint:'Samsung SPL2',escPosCompatible:false,directUsbSupported:false,confidence:100,compatibilityMessage:'این مدل به درایور اختصاصی Samsung SPL2 نیاز دارد؛ ارسال آزمایشی ESC/POS برای آن غیرفعال است.'};
    }
    if(device&&device.printerInterface===true){
      return{manufacturer:vendor,manufacturerLabel:vendor,model:'',driverFamily:'usb-printer-unverified',compatibility:'protocol-unverified',protocolHint:'unknown',escPosCompatible:null,directUsbSupported:false,confidence:vendorId in USB_VENDORS?72:35,compatibilityMessage:vendorId in USB_VENDORS?'سازندهٔ USB به‌عنوان '+vendor+' شناخته شد؛ مدل و زبان چاپ از شناسهٔ فعلی قابل تعیین نیست.':'رابط چاپگر USB شناسایی شد، اما سازنده/مدل و زبان چاپ هنوز تأیید نشده است.'};
    }
    return{manufacturer:vendor,manufacturerLabel:vendor,model:'',driverFamily:'usb-device-unknown',compatibility:'not-a-confirmed-printer',protocolHint:'unknown',escPosCompatible:null,directUsbSupported:false,confidence:vendorId in USB_VENDORS?60:20,compatibilityMessage:'شناسایی USB به‌تنهایی سازگاری چاپ را ثابت نمی‌کند.'};
  }
  function classifyBluetooth(device){
    const name=String(device&&(device.name||device.deviceName)||'').trim();
    if(/^YHK[-_\s][A-Z0-9]{3,6}$/i.test(name))return{manufacturer:'YHK',manufacturerLabel:'YHK',driverFamily:'yhk-spp-candidate',compatibility:'transport-candidate',protocolHint:'Classic Bluetooth SPP (candidate)',confidence:66,compatibilityMessage:'نام YHK شناسایی شد؛ نسخه‌های مختلف این خانواده ممکن است SPP یا BLE باشند. مسیر SPP هنوز نیازمند آزمون فیزیکی است.'};
    const brand=NETWORK_BRANDS.find(([re])=>re.test(name));
    if(brand)return{manufacturer:brand[1],manufacturerLabel:brand[1],driverFamily:'bluetooth-profile-unknown',compatibility:'transport-unverified',protocolHint:'unknown',confidence:55,compatibilityMessage:'نام سازندهٔ '+brand[1]+' دیده شد؛ پروفایل بلوتوث و زبان چاپ باید جداگانه بررسی شود.'};
    if(/printer|print|thermal|pos|label/i.test(name))return{manufacturer:'unknown',manufacturerLabel:'سازنده نامشخص',driverFamily:'bluetooth-profile-unknown',compatibility:'transport-unverified',protocolHint:'unknown',confidence:30,compatibilityMessage:'نام دستگاه به چاپگر یا چاپ حرارتی شباهت دارد؛ این موضوع پروتکل چاپ را اثبات نمی‌کند.'};
    return{manufacturer:'unknown',manufacturerLabel:'سازنده نامشخص',driverFamily:'bluetooth-profile-unknown',compatibility:'transport-unverified',protocolHint:'SPP not verified',confidence:15,compatibilityMessage:'دستگاه Bluetooth جفت‌شده است؛ پروفایل چاپ و زبان فرمان آن هنوز تأیید نشده است.'};
  }
  function classifyNetwork(model,formats){
    const value=String(model||'').trim(),brand=NETWORK_BRANDS.find(([re])=>re.test(value));
    const supported=(Array.isArray(formats)?formats:[]).map(x=>String(x).toLowerCase());
    const pdf=supported.includes('application/pdf'),jpeg=supported.includes('image/jpeg'),pwg=supported.includes('image/pwg-raster'),urf=supported.includes('image/urf');
    return{manufacturer:brand?brand[1]:'unknown',manufacturerLabel:brand?brand[1]:'سازندهٔ نامشخص',model:value,driverFamily:'ipp-generic',compatibility:'ipp-capability-probed',protocolHint:'IPP',confidence:value?92:75,formats:{pdf,jpeg,pwg,urf},compatibilityMessage:'مدل و قابلیت‌ها از پاسخ IPP چاپگر خوانده شده‌اند؛ پذیرش کار باید در لحظه بررسی شود.'};
  }
  root.SPPPrinterCompat=Object.freeze({classifyUsb,classifyBluetooth,classifyNetwork,samsungVendorId:SAMSUNG_VENDOR_ID,ml1610ProductId:ML1610_PRODUCT_ID,usbVendors:USB_VENDORS});
})(typeof globalThis!=='undefined'?globalThis:this);
