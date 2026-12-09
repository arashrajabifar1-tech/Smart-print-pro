(function(root){
  'use strict';
  const SAMSUNG_VENDOR_ID = 0x04e8;
  const ML1610_PRODUCT_ID = 0x3268;

  function classifyUsb(device) {
    const vendorId = Number(device && device.vendorId);
    const productId = Number(device && device.productId);

    // Samsung ML-1610 speaks Samsung SPL2, not ESC/POS.
    if (vendorId === SAMSUNG_VENDOR_ID && productId === ML1610_PRODUCT_ID) {
      return {
        driverFamily: 'samsung-spl2',
        compatibility: 'driver-required',
        model: 'Samsung ML-1610',
        protocolHint: 'SPL2',
        escPosCompatible: false,
        directUsbSupported: false,
        compatibilityMessage: 'این مدل به درایور اختصاصی Samsung SPL2 نیاز دارد؛ ارسال آزمایشی ESC/POS برای آن غیرفعال است.'
      };
    }

    if (device && device.printerInterface === true) {
      return {
        driverFamily: 'usb-printer-unverified',
        compatibility: 'protocol-unverified',
        model: '',
        protocolHint: 'unknown',
        escPosCompatible: null,
        directUsbSupported: false,
        compatibilityMessage: 'رابط چاپگر USB شناسایی شد، اما زبان چاپ آن هنوز تأیید نشده است.'
      };
    }

    return {
      driverFamily: 'usb-device-unknown',
      compatibility: 'not-a-confirmed-printer',
      model: '',
      protocolHint: 'unknown',
      escPosCompatible: null,
      directUsbSupported: false,
      compatibilityMessage: 'شناسایی USB به‌تنهایی سازگاری چاپ را ثابت نمی‌کند.'
    };
  }

  root.SPPPrinterCompat = Object.freeze({
    classifyUsb,
    samsungVendorId: SAMSUNG_VENDOR_ID,
    ml1610ProductId: ML1610_PRODUCT_ID
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
