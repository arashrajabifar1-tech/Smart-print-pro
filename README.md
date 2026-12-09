# SMART PRINT PRO 1.6.1

نسخهٔ اندرویدی اصلاح‌شدهٔ SMART PRINT PRO با مسیر چاپ مستقیم شبکه‌ای IPP.

## Android APK
- Capacitor 9.1 Android wrapper.
- Android launcher icon uses the supplied green printer artwork.
- Version name: 1.6.1; version code: 161.
- Build: GitHub Actions `assembleDebug`.
- Checks: inline JavaScript syntax, UI landmarks, native bridge contract, Node tests, and Android Gradle build.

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
