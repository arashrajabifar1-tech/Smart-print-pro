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

  function classifyBluetooth(device) {
    const name = String(device && (device.name || device.deviceName) || '').trim();
    if (/^YHK[-_\\s][A-Z0-9]{3,6}$/i.test(name)) {
      return {
        driverFamily: 'yhk-spp-candidate',
        compatibility: 'transport-candidate',
        protocolHint: 'Classic Bluetooth SPP (candidate)',
        compatibilityMessage: 'نام YHK شناسایی شد؛ نسخه‌های مختلف این خانواده ممکن است SPP یا BLE باشند. این نسخه فقط مسیر SPP را آزمایش می‌کند.'
      };
    }
    return {
      driverFamily: 'bluetooth-spp-unverified',
      compatibility: 'transport-unverified',
      protocolHint: 'SPP not verified',
      compatibilityMessage: 'دستگاه Bluetooth جفت‌شده است؛ پروفایل چاپ و زبان فرمان آن هنوز تأیید نشده است.'
    };
  }

  root.SPPPrinterCompat = Object.freeze({
    classifyUsb,
    classifyBluetooth,
    samsungVendorId: SAMSUNG_VENDOR_ID,
    ml1610ProductId: ML1610_PRODUCT_ID
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
