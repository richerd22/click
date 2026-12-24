# The Click - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    CLICK_REPORT=src/content CLICK_OUT=. STRICT=1 python3 src/build.py
    CLICK_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-signals.json`, `*-tempos.json`) become /signals/ and /tempos/, each also published as JSON.
The hub's click lives in `app.js` and `style.css` (`.ck`). Clicks are scheduled on the Web Audio clock; taps are compared with what was audible at that moment, with the output latency the browser reports taken off. Hide the click: four bars on, four bars silent.
