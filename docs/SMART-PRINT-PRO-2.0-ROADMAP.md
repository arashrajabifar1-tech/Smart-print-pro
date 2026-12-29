# SMART PRINT PRO 2.0 — Native Printing Roadmap

Status: active development branch; not a release.
Base: 1.7.1 (Capacitor 9.1.1 + Kotlin Android bridge).
Target branch: `feature/smart-print-pro-2.0-native-printing`.

## Product goals

1. Preserve the existing lightweight HTML/CSS/JavaScript interface and tested document/PDF workflows.
2. Use Kotlin for Android platform integration: USB Host enumeration and permissions, Android system print integration, Bluetooth permission/profile handling, and local-network discovery.
3. Add model-specific printer engines only when the device identity, command language, licensing, and physical output are verified.
4. Keep C/C++ confined to portable/native printer engines where it is technically necessary; do not rewrite the UI or stable application logic merely to change languages.
5. Keep Windows native printing as a separate C# host target after Android hardware support is proven.

## Current baseline findings

- Existing Kotlin bridge exposes Android system printing, USB enumeration/raw bulk transfer, paired Bluetooth Classic SPP, and network service discovery.
- Existing JavaScript route planner and compatibility classifier already prevent generic protocol guessing for several device families.
- Samsung ML-1610 is identified by USB VID/PID `04E8:3268` and classified as Samsung SPL2.
- The current app does **not** contain an SPL2 print engine. A successful USB transfer is not proof of a printed page.
- Existing CI and unit tests cover JavaScript contracts and Android APK compilation, but do not prove physical printer output.

## Work started on this branch

- USB inventory now reports interface class/subclass/protocol and endpoint direction/type/packet size, plus conservative bulk-IN/bulk-OUT capability hints.
- Samsung ML-1610 is tagged as `samsung-spl2` at the native inventory boundary.
- Generic USB raw jobs to VID/PID `04E8:3268` are explicitly blocked until the dedicated driver is integrated.
- No false claim of ML-1610 print support is made.

## Samsung ML-1610 / SpliX integration gates

SpliX is an upstream GPL-2.0 project. Before importing or linking it:

1. Pin an exact upstream commit or release and record the source URL and SHA-256.
2. Verify the exact license text and all notices for every imported file.
3. Preserve copyright notices and provide the corresponding complete source and modification notices as required by GPL-2.0 when distributing binaries.
4. Review the complete dependency/license closure; do not silently combine incompatible components.
5. Determine whether the upstream CUPS filter/raster pipeline can be built for Android as-is. Android does not ship a CUPS daemon or CUPS filter environment; a portable driver library or a carefully isolated compatibility layer may be required.
6. Do not copy a Linux binary or assume a CUPS filter is directly callable from Android.
7. Implement a native driver adapter with strict model matching, bounded raster input, cancellation, timeouts, and clear error propagation.
8. Keep raw USB transport unavailable to the ML-1610 until the engine is linked and tested.
9. Validate with the exact Samsung ML-1610 hardware and USB OTG on a real Android device. Record the phone model, Android version, cable/hub/power conditions, page format, test document hash, and observed output.

## Planned milestones

### 2.0-A — Platform discovery and safety
- [x] Isolated feature branch created from main.
- [x] Expand USB descriptor inventory.
- [x] Hard-block generic raw printing to ML-1610.
- [ ] Add automated tests for descriptor-to-driver routing and regression guards.
- [ ] Verify runtime permissions and detach/re-attach handling on a physical Android device.

### 2.0-B — SPL2 engine feasibility and legal packaging
- [ ] Pin and audit upstream SpliX source and license notices.
- [ ] Map the SpliX raster input/output pipeline and required CUPS dependencies.
- [ ] Produce a minimal Android NDK build proof without shipping a nonfunctional driver.
- [ ] Add GPL source-offer/source-bundle process for release artifacts.

### 2.0-C — ML-1610 print pipeline
- [ ] Implement a bounded Kotlin-to-native C/C++ adapter.
- [ ] Generate the exact raster/command stream required by the ML-1610.
- [ ] Add protocol-level fixtures and golden-output tests.
- [ ] Enable the model-specific USB route only after all automated checks pass.

### 2.0-D — Hardware validation
- [ ] Detect and grant USB permission on the target phone.
- [ ] Print a diagnostic page and a PDF-derived page using OTG.
- [ ] Verify page orientation, margins, scaling, grayscale, and repeated jobs.
- [ ] Test disconnect, cancellation, low-power, malformed input, and retry cases.
- [ ] Record physical test evidence before claiming compatibility.

### 2.0-E — Wider printer ecosystem
- [ ] Improve Android system PrintService integration and share-to-print intake.
- [ ] Validate IPP/IPPS discovery and capability probing against real network printers.
- [ ] Add Bluetooth profiles only with exact model/protocol evidence.
- [ ] Plan a separate C# Windows host using the shared job/document contract.

## Release policy

- Do not overwrite main or existing releases during this work.
- Do not publish a release APK until branch CI, licensing checks, and physical hardware gates are complete.
- Do not claim universal printer compatibility. Report discovery, transport, driver, and paper-output verification as separate states.
- Preserve the current app version until a releasable 2.0 candidate is actually built and validated.
