# hOCR Proofreader

A browser-based tool for reviewing and correcting OCR output in [hOCR](http://kba.github.io/hocr-spec/1.2/) format. It shows the scanned page next to the recognised text so you can find and fix OCR mistakes.

It's plain JavaScript, HTML and CSS with no dependencies or build step.

![hOCR Proofreader demo: linked hover between scan and text, fixing a low-confidence word, Image/Text toggle, zoom and save](docs/demo.gif)

> Based on [hOCR-Proofreader](https://github.com/not-implemented/hocr-proofreader) by Mark Plomer (MIT). Extended with a save/download option, updated highlighting logic, and demo data from Tesseract and Google Document AI.

## Features

- **Two linked panes:** the page layout (SVG) on the left and the editable hOCR text on the right. Hovering a word, line or paragraph highlights it on both sides and scrolls it into view.
- **Image/Text toggle:** switch the layout pane between the original scan and the hOCR text drawn at its bounding-box positions. This makes misread words easy to spot.
- **Zoom:** Full Page, Page Width or Original (1:1).
- **Inline editing:** the text pane is `contentEditable`, so you can correct words directly.
- **Save:** downloads the corrected document as `output.hocr`.
- **Embeddable:** `HocrProofreader` is a self-contained class you can mount into any two container elements.

## Getting started

Browsers block `XMLHttpRequest` on `file://`, so the app has to be served over HTTP:

```bash
cd hocr-proofreader
python3 -m http.server 8000
# then open http://localhost:8000
```

On startup, `index.html` loads `demo/demo.hocr` together with the page image it references (`demo/demo.png`).

### Loading your own document

1. Put your `.hocr` file and its page image in a folder (e.g. `demo/`). The image path comes from the `image "..."` property in the `ocr_page` title and is resolved relative to that folder.
2. Change `hocrBaseUrl` / `hocrUrl` at the bottom of `js/main.js`.

## Project structure

```
.
├── index.html                 # App shell: toolbar + layout/editor containers
├── js/
│   ├── hocr-proofreader.js    # Core library (HocrProofreader class + Util helpers)
│   └── main.js                # App wiring: toolbar handlers, loading, save/download
├── css/
│   ├── main.css               # App layout (toolbar, viewport, containers)
│   ├── hocr-proofreader.css   # Layout-pane styling (word boxes, hover states)
│   ├── editor.css             # Styling injected into the editor iframe
│   └── fonts.css              # Web font declarations
├── docs/
│   └── demo.gif               # Animated walkthrough used in this README
└── demo/
    ├── demo.png               # Sample receipt image
    ├── demo.pdf               # Same sample as PDF
    ├── demo.hocr              # Tesseract 5.3 hOCR output (loaded by default)
    ├── demo-docai.hocr        # Google Document AI OCR converted to hOCR
    └── demo.json              # Raw Google Document AI response
```

## Library API

```js
var proofreader = new HocrProofreader({
    layoutContainer: 'layout-container', // element id for the page/SVG view
    editorContainer: 'editor-container'  // element id for the editable text view
});

proofreader.setHocr(hocrString, baseUrl); // load hOCR; baseUrl resolves the page image
proofreader.getHocr();                    // serialise the (edited) document back to hOCR
proofreader.setZoom('page-full');         // 'page-full' | 'page-width' | 'original'
proofreader.toggleLayoutImage();          // switch between scan image and rendered text
proofreader.setPage('next');              // 'first' | 'next' | 'previous' | 'last'
```

Supported hOCR elements: `ocr_page`, `ocr_carea`, `ocr_par`, `ocr_line` and `ocrx_word`, with `bbox`, `image`, `x_wconf` and related title properties.

## Known limitations / TODO

- Editing is plain `contentEditable`. There are no structured editor features yet.
- Bounding boxes are not recalculated when words, lines or paragraphs are merged or split.
- Multi-page hOCR is supported by the library (`setPage('first' | 'next' | 'previous' | 'last')`), but the toolbar has no page-navigation buttons yet.
- Errors are reported with `alert()`.

## License

MIT. See [LICENSE](LICENSE). Original work © 2017 Mark Plomer.
