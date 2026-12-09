# Smart Print Pro

Persian-first Android photo-sheet and document printing app.

## 0.2.0 preview
- Photo sheet layouts (1/2/4/6/9 per page), A4/A5/Letter/4x6.
- Local offline ink saver: lightens gray fills, whitens near-white scan haze and selectively hollows dense dark interiors while preserving edge pixels.
- Adjustable 10–70% strength; preview before printing.
- Android system print hand-off. USB inventory is diagnostic only; it is not a universal USB driver.
- On-device image processing; no upload or analytics.

## Tests
Run `npm test` and `npm run check`. Five pixel-processing unit tests cover zero-strength identity, paper-white handling, midtone lightening, clamping/alpha preservation, and interior-vs-edge treatment.

## Build
`npm install`, `npx cap add android`, `npx cap sync android`. The GitHub Actions workflow builds a debug APK artifact. Physical printer compatibility and signed release builds require separate validation.

## Ink saver note
The effect is inspired by common ink-saving workflows (background cleanup, lighter fills, preview-first output). Savings are content- and printer-dependent; no percentage guarantee is made. Always inspect small text, fine lines and diagrams before printing.
