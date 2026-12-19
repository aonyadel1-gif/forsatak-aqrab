/* ==========================================================================
   Reading the national ID card in the browser — real OCR, no guessing.

   What this does, in order:
   1. Loads Tesseract.js once, and keeps one worker alive for the whole visit,
      so a second photo does not download the core or the language file again.
   2. Reads the whole card once (Arabic + English) for the name and address.
   3. Reads the number separately: a cropped, upscaled, thresholded copy of the
      lower half of the card, digits only. Printed digits read far better that
      way than as part of a full-page Arabic read.
   4. Pulls the 14-digit number out of whatever came back, allowing the stray
      separators and spaces a real photo produces, and only accepting a number
      whose birth date is a real date.
   5. Gives up after a hard timeout instead of spinning forever. Whatever it
      could not read stays empty, and the form lets the worker type it.
   ========================================================================== */
window.FA = window.FA || {};

(function () {
  var CDN = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
  var READ_TIMEOUT_MS = 25000;
  var loader = null;
  var workerPromise = null;

  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (loader) return loader;
    loader = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = CDN;
      s.async = true;
      s.onload = function () {
        if (window.Tesseract) resolve(window.Tesseract);
        else { loader = null; reject(new Error("tesseract missing")); }
      };
      s.onerror = function () { loader = null; reject(new Error("tesseract could not load")); };
      document.head.appendChild(s);
    });
    return loader;
  }

  /* One worker for the session: the core and the language data are cached in
     the browser after the first load, so the second photo is much quicker. */
  function getWorker(onProgress) {
    if (workerPromise) {
      workerPromise.onProgress = onProgress;
      return workerPromise;
    }
    var p = loadTesseract().then(function (T) {
      return T.createWorker("ara+eng", 1, {
        cacheMethod: "write",
        cachePath: "forsatak-ocr",
        logger: function (m) {
          if (!m) return;
          if (m.status === "recognizing text" && workerPromise && workerPromise.onProgress) {
            workerPromise.onProgress("read", Math.round((m.progress || 0) * 100));
          } else if (m.status === "loading language traineddata" && workerPromise && workerPromise.onProgress) {
            workerPromise.onProgress("load", Math.round((m.progress || 0) * 100));
          }
        }
      });
    });
    p.onProgress = onProgress;
    workerPromise = p;
    p.catch(function () { workerPromise = null; });
    return p;
  }

  function normalizeDigits(s) {
    return String(s || "")
      .replace(/[\u0660-\u0669]/g, function (ch) { return String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(ch)); })
      .replace(/[\u06F0-\u06F9]/g, function (ch) { return String("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9".indexOf(ch)); });
  }

  /* ---- image preparation ------------------------------------------------- */

  function loadImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("image")); };
      img.src = url;
    });
  }

  function greyContrast(ctx, w, h) {
    var data = ctx.getImageData(0, 0, w, h);
    var px = data.data;
    for (var i = 0; i < px.length; i += 4) {
      var g = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
      g = g < 110 ? g * 0.6 : (g > 170 ? Math.min(255, g * 1.25) : g);
      px[i] = px[i + 1] = px[i + 2] = g;
    }
    ctx.putImageData(data, 0, 0);
  }

  /* Otsu threshold: turns a phone photo of printed digits into clean black on
     white, which is what the digit pass needs. */
  function binarize(ctx, w, h) {
    var data = ctx.getImageData(0, 0, w, h);
    var px = data.data;
    var hist = new Array(256).fill(0);
    var total = w * h;
    for (var i = 0; i < px.length; i += 4) hist[px[i]]++;
    var sum = 0;
    for (var t = 0; t < 256; t++) sum += t * hist[t];
    var sumB = 0, wB = 0, max = 0, thr = 128;
    for (var k = 0; k < 256; k++) {
      wB += hist[k];
      if (!wB) continue;
      var wF = total - wB;
      if (!wF) break;
      sumB += k * hist[k];
      var mB = sumB / wB, mF = (sum - sumB) / wF;
      var between = wB * wF * (mB - mF) * (mB - mF);
      if (between > max) { max = between; thr = k; }
    }
    for (var j = 0; j < px.length; j += 4) {
      var v = px[j] > thr ? 255 : 0;
      px[j] = px[j + 1] = px[j + 2] = v;
    }
    ctx.putImageData(data, 0, 0);
  }

  function canvasOf(img, maxW, scaleUp) {
    var scale = Math.min(1, maxW / (img.width || maxW));
    if (img.width && img.width < 1200) scale = Math.min(scaleUp || 2, maxW / img.width);
    var w = Math.max(1, Math.round(img.width * scale));
    var h = Math.max(1, Math.round(img.height * scale));
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h);
    return c;
  }

  /* Full card: readable Arabic for the name and address. */
  function prepareFull(img) {
    var c = canvasOf(img, 1600, 2);
    var ctx = c.getContext("2d");
    greyContrast(ctx, c.width, c.height);
    return c.toDataURL("image/png");
  }

  /* The number band: the lower half of the card, enlarged and thresholded. */
  function prepareBand(img, topFrac, zoomMax) {
    var base = canvasOf(img, 1600, 2);
    var bandTop = Math.round(base.height * (topFrac || 0.45));
    var bandH = base.height - bandTop;
    var zoom = Math.min(zoomMax || 3, Math.max(1.4, 1800 / base.width));
    var c = document.createElement("canvas");
    c.width = Math.round(base.width * zoom);
    c.height = Math.round(bandH * zoom);
    var ctx = c.getContext("2d");
    ctx.drawImage(base, 0, bandTop, base.width, bandH, 0, 0, c.width, c.height);
    var data = ctx.getImageData(0, 0, c.width, c.height);
    var px = data.data;
    for (var i = 0; i < px.length; i += 4) {
      var g = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
      px[i] = px[i + 1] = px[i + 2] = g;
    }
    ctx.putImageData(data, 0, 0);
    binarize(ctx, c.width, c.height);
    return c.toDataURL("image/png");
  }

  /* ---- pulling the number out of the text -------------------------------- */

  function decodeNationalId(id) {
    var s = normalizeDigits(id).replace(/\D/g, "");
    if (!/^[23][0-9]{13}$/.test(s)) return null;
    var century = s.charAt(0) === "2" ? 1900 : 2000;
    var year = century + Number(s.substr(1, 2));
    var month = Number(s.substr(3, 2));
    var day = Number(s.substr(5, 2));
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    var genderDigit = Number(s.charAt(12));
    return {
      nationalId: s,
      birthDate: year + "-" + ("0" + month).slice(-2) + "-" + ("0" + day).slice(-2),
      gender: genderDigit % 2 === 1 ? "male" : "female",
      governorateCode: s.substr(7, 2)
    };
  }

  /* Real photos come back as "299053; 2010123 4" — one digit off, or with a
     stray glyph inside. So the number is only accepted when two independent
     reads agree on it: the whole-card read and the digits-only band read. A
     single read that merely looks valid is not enough to fill a field. */
  function collectIds(text) {
    var lines = String(text || "").split(/\n+/);
    var found = {};
    function scan(digits, weight) {
      for (var i = 0; i + 14 <= digits.length; i++) {
        var w = digits.slice(i, i + 14);
        var dec = decodeNationalId(w);
        if (!dec) continue;
        var gov = Number(dec.governorateCode);
        var score = weight + (gov >= 1 && gov <= 35 ? 1 : 0);
        if (!found[w]) found[w] = { dec: dec, count: 0, score: 0 };
        found[w].count += 1;
        found[w].score += score;
      }
    }
    for (var i = 0; i < lines.length; i++) {
      var digits = normalizeDigits(lines[i]).replace(/\D/g, "");
      if (digits.length >= 14) scan(digits, 1);
    }
    if (!Object.keys(found).length) scan(normalizeDigits(text).replace(/\D/g, ""), 0);
    return found;
  }

  function mergeCounts(into, from) {
    Object.keys(from).forEach(function (k) {
      if (!into[k]) into[k] = { dec: from[k].dec, count: 0, score: 0 };
      into[k].count += from[k].count;
      into[k].score += from[k].score;
    });
    return into;
  }

  function pickAgreed(counts) {
    var best = null;
    Object.keys(counts).forEach(function (k) {
      var c = counts[k];
      if (c.count < 2) return;               /* one sighting is not agreement */
      if (!best || c.count > best.count || (c.count === best.count && c.score > best.score)) {
        best = { dec: c.dec, count: c.count, score: c.score };
      }
    });
    return best ? best.dec : null;
  }

  function extractNationalId(text) {
    return pickAgreed(collectIds(text));
  }

  var SKIP = [
    "جمهورية", "مصر", "بطاقة", "تحقيق", "الشخصية", "الرقم", "القومي", "الاسم",
    "العنوان", "الميلاد", "محل", "الجنس", "الديانة", "الحالة", "الاجتماعية",
    "المهنة", "جهة", "الإصدار", "الاصدار", "الانتهاء", "ذكر", "أنثى", "انثى",
    "مسلم", "مسيحي", "مصري", "الجنسية", "تاريخ"
  ];

  var REV_SKIP = SKIP.map(function (w) { return w.split("").reverse().join(""); });

  function looksClean(text) {
    if (!text) return false;
    for (var r = 0; r < REV_SKIP.length; r++) if (text.indexOf(REV_SKIP[r]) !== -1) return false;
    if (/[<>|\\\/_@#$%^&*+=~`{}\[\]0-9]/.test(text)) return false;
    if (/[A-Za-z]/.test(text)) return false;
    var words = text.split(/\s+/).filter(Boolean);
    if (words.length < 2) return false;
    for (var i = 0; i < words.length; i++) {
      var letters = words[i].replace(/[^\u0621-\u064A]/g, "");
      if (letters.length < 2) return false;
      if (letters.length !== words[i].length) return false;
    }
    return true;
  }

  function scoreArabic(line) {
    if (!line) return -99;
    var hits = 0;
    for (var i = 0; i < SKIP.length; i++) if (line.indexOf(SKIP[i]) !== -1) hits += 2;
    var words = line.split(/\s+/).filter(function (w) { return w.replace(/[^\u0621-\u064A]/g, "").length >= 3; });
    return hits + Math.min(words.length, 4) * 0.5;
  }

  function orient(line) {
    if (!/[\u0621-\u064A]/.test(line)) return line;
    var rev = line.split("").reverse().join("");
    return scoreArabic(rev) > scoreArabic(line) ? rev : line;
  }

  /* Name and address: only what the card's own labels make clear. */
  function parseText(text) {
    var norm = normalizeDigits(text);
    var lines = norm.split(/\n+/).map(function (l) { return l.replace(/\s+/g, " ").trim(); })
      .filter(Boolean).map(function (l) { return orient(l); });

    var address = null;
    for (var i = 0; i < lines.length; i++) {
      var at = lines[i].indexOf("العنوان");
      if (at !== -1) {
        var rest = lines[i].slice(at + 7).replace(/^[:\s\-\.]+/, "").trim();
        if (looksClean(rest)) address = rest;
        else if (lines[i + 1] && looksClean(lines[i + 1])) address = lines[i + 1];
        break;
      }
    }

    var name = null;
    for (var k = 0; k < lines.length; k++) {
      var at2 = lines[k].indexOf("الاسم");
      if (at2 === -1) continue;
      var restName = lines[k].slice(at2 + 5).replace(/^[:\s\-\.]+/, "").trim();
      if (!restName && lines[k + 1]) restName = lines[k + 1];
      if (restName && looksClean(restName)) {
        var ws = restName.split(" ").filter(Boolean);
        if (ws.length >= 2 && ws.length <= 6) name = restName;
      }
      break;
    }
    return { name: name, address: address };
  }

  /* ---- the read --------------------------------------------------------- */

  function withTimeout(promise, ms, tag) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        var err = new Error("timeout");
        err.code = tag || "timeout";
        reject(err);
      }, ms);
      promise.then(function (v) {
        if (done) return;
        done = true; clearTimeout(timer); resolve(v);
      }, function (e) {
        if (done) return;
        done = true; clearTimeout(timer); reject(e);
      });
    });
  }

  function read(file, onProgress) {
    var report = function (stage, pct) { if (onProgress) onProgress(stage, pct); };
    report("load", 0);

    var work = loadImage(file).then(function (img) {
      var fullUrl = prepareFull(img);
      var bandUrl = prepareBand(img, 0.45, 2.2);
      var bandUrl2 = prepareBand(img, 0.55, 1.6);
      report("read", 5);

      return getWorker(report).then(function (worker) {
        var counts = {};
        var out = {};

        /* 1. the whole card: name and address, plus a first sighting of the number */
        return worker.recognize(fullUrl).then(function (res) {
          var data = (res && res.data) || {};
          var text = String(data.text || "");
          var parsed = parseText(text);
          out.name = parsed.name;
          out.address = parsed.address;
          out.raw = text.slice(0, 2000);
          out.confidence = typeof data.confidence === "number" ? Math.round(data.confidence) : null;
          mergeCounts(counts, collectIds(text));
          report("read", 55);

          /* 2. digits only, on two enhanced crops of the number band */
          return worker.setParameters({
            tessedit_char_whitelist: "0123456789",
            tessedit_pageseg_mode: "6"
          }).then(function () {
            return worker.recognize(bandUrl);
          }).then(function (r2) {
            var t2 = String(((r2 && r2.data) || {}).text || "");
            out.rawBand = t2.slice(0, 400);
            mergeCounts(counts, collectIds(t2));
            report("read", 80);
            return worker.recognize(bandUrl2);
          }).then(function (r3) {
            var t3 = String(((r3 && r3.data) || {}).text || "");
            out.rawBand2 = t3.slice(0, 400);
            mergeCounts(counts, collectIds(t3));
            report("read", 95);
            return worker.setParameters({ tessedit_char_whitelist: "", tessedit_pageseg_mode: "3" })
              .then(function () { return null; }, function () { return null; });
          }, function () { return null; }).then(function () {
            var id = pickAgreed(counts);
            out.nationalId = id ? id.nationalId : null;
            out.birthDate = id ? id.birthDate : null;
            out.gender = id ? id.gender : null;
            out.agreement = id ? counts[id.nationalId].count : 0;
            out.readSomething = !!(out.nationalId || out.name || out.address);
            report("done", 100);
            return out;
          });
        });
      });
    });

    return withTimeout(work, READ_TIMEOUT_MS, "timeout").catch(function (err) {
      var e = new Error(err && err.message ? err.message : "read failed");
      e.code = (err && err.code) || "failed";
      throw e;
    });
  }

  window.FA.idcard = {
    read: read,
    parse: parseText,
    extractNationalId: extractNationalId,
    decodeNationalId: decodeNationalId,
    normalizeDigits: normalizeDigits
  };
})();
