---
'@droppy-ui/design-system': patch
---

`Carousel` now shows exactly `itemsPerView` items in apps without a global `box-sizing: border-box` reset. Each slide's gutter was added on top of its width, so the last slide overflowed and the "Next" arrow appeared even when everything should fit.
