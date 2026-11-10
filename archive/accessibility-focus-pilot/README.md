# Keyboard focus and a sticky footer

An original HTML fixture that reproduces a focus visibility problem and demonstrates the spacing fix. The sticky footer is 64 pixels high. The toggle applies `scroll-padding-block-end: 72px` to the scroll container.

- [Runnable HTML fixture](focus-demo.html)
- [Focus hidden behind the footer](focus-obscured.png)
- [The same focus target visible with scroll padding](focus-fixed.png)
- [Repeatable Playwright CLI check](browser-check.js)

Serve this folder over local HTTP and open `focus-demo.html`. With the checkbox clear, focus **Start here** and press Tab once. Return the scroll container to the top, select the checkbox, and repeat. The control with keyboard focus is **Next action** in both runs.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

In a second terminal in this folder, with Playwright CLI installed, run the browser check.

```powershell
playwright-cli -s=focus-demo open http://127.0.0.1:8000/focus-demo.html
playwright-cli -s=focus-demo run-code --filename browser-check.js
playwright-cli -s=focus-demo close
```

## Observed in Chromium on November 10

| Viewport width | Spacing | Next action focused | Button position | Scroll offset |
| --- | --- | --- | --- | --- |
| 390 px | Off | Yes | Fully behind footer | 0 px |
| 390 px | On | Yes | Fully above footer | 135 px |
| 1280 px | Off | Yes | Fully behind footer | 0 px |
| 1280 px | On | Yes | Fully above footer | 135 px |

The test checked focus, the relative rectangles, and whether the painted element at the button center was the button. The captured comparison used a 760 × 630 viewport. This is a controlled example for one focus scenario. [W3C WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) · [W3C technique C43](https://www.w3.org/WAI/WCAG22/Techniques/css/C43)
