# Smart Print Pro 2.0 hardware validation record

This file is the evidence log for physical printer support. Keep claims conservative.

## Required evidence per printer

- Exact make/model and hardware revision:
- Transport: USB OTG / USB hub / Wi-Fi IPP / IPPS / Bluetooth Classic SPP / BLE / Android system print service:
- Android phone model and Android version:
- USB VID/PID or network service/IPP resource:
- Permission flow result:
- Driver/protocol selected and reason:
- Test file name and SHA-256:
- Paper size, orientation, scale, margins, color mode:
- Transfer result (bytes/status):
- Physical paper output observed (yes/no):
- Output inspection (clipping, rotation, contrast, alignment):
- Disconnect/cancel/retry results:
- Tester/date:

## Samsung ML-1610

- USB identity expected: VID `04E8`, PID `3268`.
- Protocol family: Samsung SPL2.
- Driver: SpliX candidate; not yet ported or linked in this branch.
- Current behavior: detect and classify; block generic raw USB printing.
- Physical output: **not tested / not supported by this development snapshot**.

## Evidence terminology

- **Detected**: Android enumerated the device and reported its descriptors.
- **Permission granted**: Android granted this app access to the selected USB device.
- **Transport tested**: bytes were accepted by the USB/network/Bluetooth transport.
- **Driver tested**: the model-specific engine produced a protocol stream validated against fixtures.
- **Paper output verified**: the exact physical printer produced and passed inspection of a page.

Never use one of these states as a substitute for another.
