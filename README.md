# SMART PRINT PRO 1.6.3

نسخهٔ اندرویدی اصلاح‌شدهٔ SMART PRINT PRO با مسیر چاپ مستقیم شبکه‌ای IPP.

## Android APK
- Capacitor 9.1 Android wrapper.
- Android launcher icon uses the supplied green printer artwork.
- Version name: 1.6.3; version code: 163.
- Build: GitHub Actions `assembleDebug`.
- Checks: inline JavaScript syntax, UI landmarks, native bridge contract, Node tests, and Android Gradle build.

## USB ESC/POS (new in 1.6.2 candidate)
- Adds explicit Android USB permission flow and bulk-OUT transport with bounded 8 MiB jobs and chunked transfers.
- Adds a test action only for USB printer-class interfaces; it sends ESC/POS bytes and does not claim support for vendor-specific laser languages.

## Bluetooth SPP (new in 1.6.2 candidate)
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


## USB printer identification safety
- Identifies USB vendor/product ID `04E8:3268` as Samsung ML-1610 / SPL2.
- Hides the generic ESC/POS test action for this model; the current build does not implement SPL2 printing.
- Other USB printer-class devices remain protocol-unverified until their command language is confirmed. USB detection is never treated as proof of print support.


## YHK Cat Thermal Printer — experimental Classic SPP path
- Recognizes paired Bluetooth names matching `YHK-XXXX` or `YHK XXXX` as SPP candidates; this is a heuristic and does not prove the firmware profile.
- For image files, the experimental renderer converts the image to a 384-dot monochrome raster, applies bounded dithering/blank-row cropping, then sends the YHK-specific start and raster commands over Bluetooth Classic RFCOMM/SPP. The native sender separates and paces the reset/start/raster/feed sequence to match the observed command timing.
- The device-list test action sends a thermal raster test pattern rather than a generic text-only ESC/POS snippet.
- BLE/GATT firmware variants, PDFs, and non-image direct jobs are not supported by this experimental driver. Use the Android system print route for other formats.
- Successful Bluetooth transport only confirms bytes were written to the socket; it does not confirm paper output. Validate the exact YHK 061F hardware before claiming compatibility.



## Local Print Intelligence and Printer Recognition
- The offline Print Intelligence engine parses Persian and English print instructions (paper, orientation, color, duplex, margins, quality, copies, and supported text layout), then explains its recommendations.
- Preflight reports include a conservative readiness score, confidence indicator, compatibility warnings, device-state checks, and sheet estimates only when page counts are known.
- The USB vendor table recognizes common manufacturer IDs (HP, Canon, Epson, Brother, Samsung) without inventing exact model support. Samsung ML-1610 is an exact SPL2 mapping; other unknown models remain unverified.
- IPP responses contribute model identity and actual advertised formats/capabilities. Bluetooth device names are treated as candidates only; no protocol is inferred from a generic name.
- The current assistant is an offline rules engine, not a generative LLM. It does not upload document contents or claim semantic PDF understanding. A true generative AI provider requires a secure server-side integration and a user-configured provider key.
- Added unit tests for localized command parsing, printer capability warnings, device identity, and conservative protocol classification.


## Advanced local preflight and paper-use advisor
- Detects contradictory instructions (for example, color and monochrome or simplex and duplex) and surfaces a warning instead of silently presenting the result as unambiguous.
- Offers action-oriented recommendations based on the selected file and reported printer capabilities.
- Estimates PDF page count only when plain /Type /Page markers can be read from the file. This is a heuristic; compressed object streams and unusual PDFs can produce no estimate or an incomplete estimate.
- Compares simplex paper use with configured duplex use. Savings are labelled confirmed only when the selected IPP printer explicitly reports automatic duplex capability; no savings claim is made for unknown USB/Bluetooth or system-print paths.
- The AI label refers to an offline deterministic rules engine, not a trained generative model. Document contents remain on-device in this path.
- The polish.css stylesheet adds a small responsive finishing layer for the app and recommendation panels and is included in the PWA offline cache.


## Multi-photo sheet PDF composer — v1.6.3 candidate
- Selects all image files already added to the current session and lays them out as 1, 2, 4, 6, or 9 images per paper sheet.
- Creates a multi-page PDF locally on the device; images overflow to additional pages without being dropped.
- Honors the selected paper size, orientation, margin, color mode, and draft/standard/high raster quality.
- Uses a bounded JPEG-in-PDF writer with byte-accurate cross-reference offsets, a maximum of 36 source images, a 60 MiB combined input cap, and a 30 MiB output cap.
- The PDF can use an IPP path when the printer advertises PDF support; otherwise use Android/system printing. This feature does not imply direct support for every USB or Bluetooth printer language.
- Automated tests cover pagination, ordering, PDF structure, xref offsets, invalid inputs, and safety limits. Physical print quality and paper output still require a printer test.
