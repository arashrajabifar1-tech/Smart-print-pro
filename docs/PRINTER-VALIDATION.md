# Printer validation — SMART PRINT PRO 1.7.1

This checklist distinguishes code/transport implementation from verified physical output. A successful Android build or a successful byte transfer is not proof that a printer produced a page.

## Automated checks

- [x] JavaScript syntax, UI anchors, native bridge contracts, printer classification, and offline-cache checks run in `npm run check`.
- [x] Unit tests cover photo-sheet pagination/order/PDF offsets, print-intelligence rules, thermal raster encoding, conservative USB/Bluetooth compatibility, and 11 capability-aware print-engine routing scenarios.
- [x] CI builds the Android debug APK and verifies package ID, versionName/versionCode, and APK signing structure.
- [ ] Automated checks do not replace device-level paper-output tests.

## Capability-aware route engine

- [x] Verify IPP is selected only for IPP/IPPS printers and supported direct MIME types.
- [x] Verify stopped/non-accepting printers, rejected formats, and oversized jobs fall back without raw-protocol guessing.
- [x] Verify the YHK path accepts only identified YHK SPP image jobs and respects its 20 MiB input ceiling.
- [x] Verify custom brand/model drivers require an explicit `canHandle` or protocol/format contract.
- [ ] Add model-specific drivers only after protocol documentation and physical device tests are available.

## Android USB discovery and chooser

- [x] Android USB host feature is declared as optional, preserving installation on devices without USB host.
- [x] Android USB_DEVICE_ATTACHED is registered on MainActivity with a printer-class filter and the Samsung ML-1610 VID/PID (04E8:3268).
- [x] MainActivity forwards USB attach intents to the WebView; the app performs a quiet USB inventory scan on startup.
- [ ] Verify Smart Print Pro appears in Android's USB app chooser on a physical phone.
- [ ] Confirm the attached printer's VID/PID, interface descriptors, endpoint layout, and permission state on the target device.
- [ ] Validate protocol-specific printing and physical paper output. USB visibility alone is not proof of print support.

## Network IPP / IPPS

- [ ] Confirm the phone and printer are on the same local network.
- [ ] Confirm the printer advertises IPP/IPPS and the intended resource path.
- [ ] Discover the printer through Android NSD or enter host, port, and resource path manually.
- [ ] Probe printer attributes and confirm accepted jobs and supported document formats.
- [ ] Print a one-page PDF and compare the output with the Android/system-print route.
- [ ] Test an unavailable printer, rejected job, unsupported format, and stopped printer response.

The native transport rejects non-local destinations and does not follow redirects. Direct printing depends on a real IPP-capable printer and its advertised formats.

## USB / OTG

- [ ] Confirm Android USB Host support and OTG connection on the target phone.
- [ ] Confirm Android permission is granted and the device/interface is enumerated.
- [ ] Verify the printer's actual command language before sending raw data.
- [ ] Test only a known protocol-compatible printer-class device with safe test content.

USB bulk-OUT supports bounded raw transfer (maximum 8 MiB per job) for devices that accept the supplied language. It is not a universal USB printer driver.

**Samsung ML-1610 (USB ID `04E8:3268`):** identified as Samsung SPL2. The current build has no SPL2 driver; direct USB printing for this model is unsupported. Do not send generic ESC/POS data to it.

## Bluetooth Classic SPP

- [ ] Confirm the exact model uses Bluetooth Classic RFCOMM/SPP, not BLE/GATT or a vendor-only profile.
- [ ] Pair the printer in Android settings and grant Nearby Devices/Bluetooth permission when requested.
- [ ] Confirm that the exact model accepts the generated command language.
- [ ] Verify an actual printed page, not just a successful socket write.

The YHK-style thermal path is experimental and uses a 384-dot monochrome image raster for candidate devices. Name matching is heuristic. The raw Bluetooth transport is limited to 1 MiB per job. A successful transfer reports bytes written only; it does not confirm paper output.

## Multi-photo PDF composer

- [x] Unit tests cover layout pagination for 1/2/4/6/9 images per page.
- [x] Unit tests cover image ordering, PDF structure, cross-reference offsets, invalid inputs, and safety limits.
- [ ] Confirm the PDF preview on a physical Android device.
- [ ] Print sample sheets at each layout density and inspect clipping, rotation, margins, and legibility.

Limits: up to 36 images, 60 MiB total input, 20 MiB per image, 50 megapixels per image, and 30 MiB output PDF.

## Android system printing

- [ ] Confirm the Android print UI opens and a compatible system print service is installed.
- [ ] Verify media, orientation, copies, color, and duplex settings on the selected printer.
- [ ] Compare system print output against the app preview.

## Release gates

Do not claim model-level hardware support until the exact model and transport have been physically tested. Do not label the APK as update-compatible with an existing installation until both APK signing certificates have been compared and match.
