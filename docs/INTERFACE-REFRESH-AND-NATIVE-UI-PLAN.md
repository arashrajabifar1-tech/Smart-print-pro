# Smart Print Pro — interface refresh and native UI plan

## Implemented in this branch

- Reframed the home screen around printer management, document selection, print settings, and the print queue.
- Removed AI-first marketing language and made the local print-optimization feature secondary.
- Replaced neon gradients, oversized rounded cards, and decorative purple treatments with a restrained slate/teal print-utility visual system.
- Reduced visual depth and motion, improved mobile spacing, and kept the existing light/dark preference support.
- Added Persian, English, Arabic, and Turkish strings for the refreshed labels.
- Kept the existing print engine, file preparation, queue, and device discovery flows intact.

## Architecture status

The current app is still a Capacitor Android application whose presentation is rendered in a WebView. Kotlin provides native Android USB, Bluetooth, and network bridge functionality. The CSS refresh makes the current interface more product-like, but it does **not** convert the app to Jetpack Compose.

## Recommended native UI migration

A full native Android UI should be introduced incrementally, not by replacing the working print engine in one pass:

1. Add Jetpack Compose and Material 3 to the generated Android project with pinned, compatible dependency versions.
2. Build a native shell with bottom navigation: Home, Print, Queue, Printers, Settings.
3. Expose a typed Kotlin repository over the existing PrintBridge methods; keep USB permissions and transport lifecycle native.
4. Move one screen at a time, beginning with printer discovery/status, then print queue and document selection.
5. Keep the current WebView print-preparation engine available behind a defined bridge until equivalent native document rendering is proven.
6. Add UI tests and accessibility checks; compare APK size, startup time, memory use, and behaviour on the Galaxy A53 before removing any WebView screen.

## Explicit non-goals for this UI pass

- No claim that Samsung ML-1610 can print yet; its SPL2 driver is not integrated.
- No removal of working print engine modules.
- No full native rewrite or unverified Compose dependency upgrade.
- No change to the main branch; this work remains in the draft PR.
