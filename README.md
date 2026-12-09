# SMART PRINT PRO 1.6.0

نسخهٔ اندرویدی بسته‌بندی‌شده از رابط فارسی SMART PRINT PRO v1.6.0.

## Android APK
- Capacitor 9.1 Android wrapper.
- Android launcher icon rebuilt as a vector from the supplied green printer artwork.
- Version name: 1.6.0; version code: 160.
- Build: GitHub Actions `assembleDebug`.
- Build checks: inline JavaScript syntax, required UI landmarks, existing Node checks and unit tests.

## Printing notes
The app prepares files and hands printing to Android's system print flow where supported. Direct USB/Bluetooth/IPPs support depends on the printer, Android services, permissions, and protocol; device discovery is not itself proof that a printer can print. Physical printer validation is still required before claiming universal compatibility.

## Build locally
```bash
npm install
npm run check
npm test
bash scripts/prepare-android.sh
cd android && ./gradlew assembleDebug
```
