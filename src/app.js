(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "Paper" : "Screen"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("click-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["si", "#signals"], ["te", "#tempos"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* two inks: blue is the click, red is you. Land together and they print black. Everything is timed on the audio clock. */
  var ck = $("ck");
  if (ck) {
    var go = $("ck-go"), pad = $("ck-pad"), dial = $("ck-bpm"), num = $("ck-n"), word = $("ck-w"), hide = $("ck-hide"), title = $("ck-title"), cv = $("ck-c"), cx = cv.getContext("2d"), marks = $("ck-m");
    /* the numbers on a wind-up metronome: steps of 2, 3, 4, 6, then 8 */
    var STEPS = []; [[40, 60, 2], [60, 72, 3], [72, 120, 4], [120, 144, 6], [144, 209, 8]].forEach(function (r) { for (var b = r[0]; b < r[1]; b += r[2]) STEPS.push(b); });
    var ac = null, bus = null, bpm = 100, on = false, t0 = 0, nextN = 0, timer = 0, taps = [], errs = [], raf = 0, W = 0, H = 0, D = 1, quiet = false, lastTap = 0, calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    dial.max = STEPS.length - 1; dial.value = STEPS.indexOf(100);
    function gap() { return 60 / bpm; }
    function lag() { return ac ? (ac.outputLatency || ac.baseLatency || 0) : 0; }
    /* what the listener is hearing right now, on the audio clock */
    function clock(ms) { return ac.currentTime - lag() - (performance.now() - (ms || performance.now())) / 1000; }
    function tick(t, hi) {
      var o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = "square"; o.frequency.setValueAtTime(hi ? 2400 : 1700, t); o.frequency.exponentialRampToValueAtTime(hi ? 1500 : 1050, t + .012);
      f.type = "bandpass"; f.frequency.value = hi ? 2300 : 1700; f.Q.value = 1.4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(hi ? .95 : .7, t + .001); g.gain.exponentialRampToValueAtTime(.001, t + .045); o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + .06);
    }
    /* with the click hidden you get four bars of it, then four bars alone */
    function silent(n) { return quiet && n >= 0 && Math.floor(n / 16) % 2 === 1; }
    function feed() { while (t0 + nextN * gap() < ac.currentTime + .12) { if (!silent(nextN)) tick(Math.max(ac.currentTime, t0 + nextN * gap()), nextN % 4 === 0); nextN++; } }
    function start() {
      if (!ac) { var K = window.AudioContext || window.webkitAudioContext; if (!K) return; ac = new K({latencyHint: "interactive"}); bus = ac.createGain(); bus.gain.value = .8; bus.connect(ac.destination); }
      ac.resume(); on = true; t0 = ac.currentTime + .15; nextN = 0; taps = []; errs = []; feed(); timer = setInterval(feed, 25); show(); loop();
    }
    function stop() { on = false; clearInterval(timer); show(); }
    function tap(ms) {
      if (!on) { start(); return; } var t = clock(ms); if (t - lastTap < .09) return; lastTap = t; var n = Math.round((t - t0) / gap()), e = t - (t0 + n * gap()); if (n < 0) return;
      taps.push({t: t, e: e}); if (taps.length > 64) taps.shift(); errs.push(e); if (errs.length > 8) errs.shift(); show();
    }
    function mean() { return errs.reduce(function (a, b) { return a + b; }, 0) / (errs.length || 1); }
    function show() {
      go.textContent = on ? "Stop" : "Start"; go.setAttribute("aria-pressed", on); num.textContent = bpm; dial.setAttribute("aria-valuetext", bpm + " beats per minute");
      var m = mean(), ms = Math.round(m * 1000), last = errs.length ? Math.round(errs[errs.length - 1] * 1000) : 0;
      word.innerHTML = !on ? "Tap along" : !errs.length ? "Now tap" : Math.abs(last) < 10 ? "<b class=\"ok\">On it</b>" : "<b class=\"" + (last < 0 ? "red" : "blue") + "\">" + Math.abs(last) + " ms</b> " + (last < 0 ? "early" : "late");
      /* the title is printed the same way: red slides by your average error */
      title.style.setProperty("--off", (errs.length ? Math.max(-60, Math.min(60, ms)) / 60 * .16 : -.045).toFixed(3) + "em");
    }
    function draw() {
      var c = cx, k = getComputedStyle(ck), blue = k.getPropertyValue("--ink-b"), red = k.getPropertyValue("--ink-r"), mix = k.getPropertyValue("--mix").trim() || "multiply"; c.setTransform(D, 0, 0, D, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H); c.globalCompositeOperation = mix;
      var t = on ? clock() : 0, g = gap(), px = Math.max(74, Math.min(150, W / 7)) / g, me = W * .72, bw = Math.min(26, px * g * .2);
      if (!on) t = t0 = 0;
      for (var n = Math.floor((t - me / px) / g) - 1, z = Math.ceil((t + (W - me) / px) / g) + 1; n <= z; n++) {
        if (on && n < 0) continue; if (silent(n) && t0 + n * g > t0 - 1) { c.globalAlpha = .12; } else c.globalAlpha = 1; var x = me + (t0 + n * g - t) * px, big = ((n % 4) + 4) % 4 === 0; c.fillStyle = blue; c.fillRect(x - bw / 2, big ? 0 : H * .22, bw, big ? H : H * .78);
      }
      c.globalAlpha = 1; c.fillStyle = red; if (!on) for (n = -6; n < 4; n++) { var w = [0, .05, -.06, .02, 0, .09, -.03][(n + 7) % 7]; c.fillRect(me + (n * g + w) * px - bw / 2, n % 4 === 0 ? 0 : H * .22, bw, n % 4 === 0 ? H : H * .78); }
      taps.forEach(function (p) { var x = me + (p.t - t) * px; if (x > -bw && x < W + bw) { var b = Math.round((p.t - t0) / g) % 4 === 0; c.fillRect(x - bw / 2, b ? 0 : H * .22, bw, b ? H : H * .78); } });
      c.globalCompositeOperation = "source-over"; c.fillStyle = k.getPropertyValue("--ink"); c.fillRect(me - 1, 0, 2, H);
    }
    function loop() { cancelAnimationFrame(raf); (function f() { draw(); if (on && document.hidden) stop(); if (on) raf = requestAnimationFrame(f); })(); }
    function size() { var b = cv.getBoundingClientRect(); W = b.width; H = b.height; D = Math.min(2, window.devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; draw(); }
    go.addEventListener("click", function () { if (on) { stop(); draw(); } else start(); });
    pad.addEventListener("pointerdown", function (e) { e.preventDefault(); tap(e.timeStamp); pad.classList.add("hit"); setTimeout(function () { pad.classList.remove("hit"); }, 70); });
    pad.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) tap(e.timeStamp); } });
    dial.addEventListener("input", function () { bpm = STEPS[+dial.value]; if (on) { t0 = ac.currentTime + .12; nextN = 0; taps = []; errs = []; } show(); draw(); });
    hide.addEventListener("click", function () { quiet = !quiet; hide.setAttribute("aria-pressed", quiet); if (on) { t0 = ac.currentTime + .15; nextN = 0; taps = []; errs = []; } show(); draw(); });
    ck.probe = function () { return {errs: errs.slice(), t0: t0, gap: gap(), now: ac ? clock() : 0, lag: lag()}; }; /* for the test */
    if (window.ResizeObserver) new ResizeObserver(size).observe(cv); else window.addEventListener("resize", size);
    var tw = new MutationObserver(draw); tw.observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});
    show(); size();
  }

  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
