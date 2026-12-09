# SMART PRINT PRO 1.6.2

نسخهٔ اندرویدی اصلاح‌شدهٔ SMART PRINT PRO با مسیر چاپ مستقیم شبکه‌ای IPP.

## Android APK
- Capacitor 9.1 Android wrapper.
- Android launcher icon uses the supplied green printer artwork.
- Version name: 1.6.2; version code: 162.
- Build: GitHub Actions `assembleDebug`.
- Checks: inline JavaScript syntax, UI landmarks, native bridge contract, Node tests, and Android Gradle build.

## USB ESC/POS (new in 1.6.2 candidate)\n- Adds explicit Android USB permission flow and bulk-OUT transport with bounded 8 MiB jobs and chunked transfers.\n- Adds a test action only for USB printer-class interfaces; it sends ESC/POS bytes and does not claim support for vendor-specific laser languages.\n\n## Bluetooth SPP (new in 1.6.2 candidate)
- Lists Android-paired Bluetooth Classic devices.
- Adds a bounded (1 MiB) RFCOMM SPP transport for paired devices.
- Adds an explicit ESC/POS test action in the device list; it is only for SPP-compatible ESC/POS printers. A successful transfer confirms bytes were sent, not that paper physically printed.
- Bluetooth LE devices and vendor-specific Bluetooth profiles are not treated as generic printers.

## 1.6.2 candidate validation
- Aligns the Capacitor plugin method names with the web discovery adapter for USB, paired Bluetooth, and Android NSD IPP discovery.
- USB/Bluetooth enumeration is discovery only; no generic USB or Bluetooth print transport is claimed.
- The generic Android PrintManager fallback remains the supported path for system-compatible printers. Direct Samsung ML-1610 USB printing is not implemented in this candidate.

## Direct printing
- Adds a native Android WebView bridge for IPP Print-Job and printer capability requests.
- The native transport accepts only private, link-local, or loopback printer addresses and does not follow redirects.
- Android network discovery resolves advertised IPP resource paths; manual IPP host/port entry remains available.
- Direct IPP requires an IPP-capable printer on the same local network. USB and Bluetooth device detection alone does not guarantee a usable print protocol; unsupported printers continue to use Android system printing.

A successful build verifies packaging and compilation, not physical paper output. A real printer on the same network is required for end-to-end validation.

## Build locally
```bash
npm install
npm run check
npm test
bash scripts/prepare-android.sh
cd android && ./gradlew assembleDebug
```
