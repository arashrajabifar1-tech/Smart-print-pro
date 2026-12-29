# SpliX upstream dependency record

SpliX is the candidate Samsung SPL2 engine for the Samsung ML-1610 USB printer.

- Upstream project: https://github.com/OpenPrinting/splix
- License family accepted for this project: GPL-2.0, subject to verification against the exact upstream revision.
- Import status: **not vendored or linked yet**.
- Android status: **not built or validated**.

Do not place modified/copied upstream source in this directory until an exact commit is pinned and its license/copyright notices are reviewed. At import time, add:
- the exact upstream commit ID and source archive SHA-256;
- the full upstream license text and all copyright notices;
- a list of local modifications;
- dependency and build provenance;
- the corresponding source distribution/offer procedure for every distributed APK containing the GPL component.

Important engineering constraint: SpliX is commonly delivered in a CUPS filter/raster environment. Android does not provide a CUPS daemon/filter stack by default. A native Android port must explicitly account for that boundary; a Linux executable or a CUPS package is not automatically an Android library.

Until the native engine is built and verified, the Android bridge intentionally blocks generic raw USB data to Samsung ML-1610 (VID/PID 04E8:3268).
