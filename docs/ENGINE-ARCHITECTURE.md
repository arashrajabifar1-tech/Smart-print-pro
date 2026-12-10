# SMART PRINT PRO — Print engine architecture

## Layer model

The project is not an HTML-only printer driver. It is a hybrid application with four cooperating layers:

1. **Presentation layer — HTML/CSS/JavaScript.** The WebView renders the interface, manages the local file list and queue, and prepares printable content. The page itself is not a universal USB, Bluetooth, or Wi-Fi driver.
2. **Print decision layer — JavaScript modules.** \`print-engine.js\` builds a route plan from the file type, document MIME, payload size, selected printer, reported capabilities, and currently available drivers. \`print-intelligence.js\` separately interprets Persian/English print instructions and produces preflight recommendations.
3. **Transport layer — Android/Kotlin.** The Capacitor plugin exposes bounded USB Host and Bluetooth Classic SPP operations. The small \`SPPNativeBridge\` handles local-network IPP requests and restricts destinations to private, link-local, or loopback addresses without following redirects.
4. **Operating-system fallback.** When no specific direct driver is both available and compatible, the app prepares the document and opens the browser/system print route. The system print service and manufacturer's installed driver remain responsible for the final device-specific interaction.

## Route planning

The engine evaluates available drivers before a print job is sent:

| Driver route | Eligibility |
|---|---|
| IPP/IPPS | A network printer selected as IPP/IPPS, supported direct MIME format, within the 40 MiB direct-document limit, and not reported stopped/non-accepting |
| YHK Bluetooth SPP | A recognized YHK candidate over Bluetooth Classic SPP, image input only, at most 20 MiB before raster conversion; final encoded payload remains limited by the native 1 MiB transport |
| Other vendor driver | Must declare an explicit \`canHandle({ file, printer, mime })\` contract or protocol/format support |
| Native/system integration | Only when the corresponding native driver method is actually available |
| System print fallback | Last route; lets Android/browser print services and installed vendor drivers handle compatible printers |

A discovered USB device or a Bluetooth name alone is not treated as proof of a printable protocol. Samsung ML-1610 remains a known SPL2 device without an included SPL2 driver; this engine does not send generic ESC/POS data to it.

## Adding a model-specific driver

A future driver should be a separate module and must:

- Identify the exact protocol and compatible model/firmware family.
- Declare a bounded input size and accepted document formats.
- Implement permission, connection, cancellation, timeout, and resource-cleanup behavior where relevant.
- Expose a deterministic compatibility contract to the route engine.
- Include unit tests for accepted/rejected models, formats, limits, and failure cases.
- Pass a physical print test before the exact model is described as supported.

A driver can participate in routing through a \`canHandle\` method returning \`true\` for supported jobs, \`false\` for a normal rejection, or a short reason string. It may instead declare \`protocols\` and \`formats\`. A driver with no explicit compatibility contract is rejected by default.

## Validation boundary

The automated suite validates routing decisions and code contracts; it cannot prove that a page physically exits a printer. A successful IPP response or successful USB/Bluetooth byte transfer is transport-level evidence only. Exact model support still requires a physical print, inspection of output, and confirmation of media/orientation/duplex behavior.

## Current scope

- Direct IPP/IPPS transport: implemented for compatible local-network printers; exact hardware verification is still required.
- USB bulk-OUT: limited raw transport, not a universal print language or model driver.
- Bluetooth Classic SPP: experimental YHK-style image route only; BLE/GATT and generic PDF printing are not implemented by this route.
- System print: fallback for compatible Android/browser print services and installed vendor drivers.
- Samsung ML-1610 direct USB/SPL2: not supported until a dedicated driver is implemented and tested.
