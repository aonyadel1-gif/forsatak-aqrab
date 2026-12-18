/* ==========================================================================
   Reading the national ID card in the browser — real OCR, no guessing.

   - Tesseract.js (Arabic + English) is loaded from a CDN the first time a
     worker asks to read a card. Nothing is uploaded to any server: the image
     stays in the browser.
   - Whatever the OCR actually finds is returned, with its confidence.
   - Nothing is invented: a field the OCR did not read stays empty, and the
     national ID number is decoded (birth date, gender) only when its 14 digits
     are actually present and valid.
   ========================================================================== */
window.FA = window.FA || {};

(function () {
  var CDN = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
  var loader = null;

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

  function normalizeDigits(s) {
    return String(s || "")
      .replace(/[\u0660-\u0669]/g, function (ch) { return String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(ch)); })
      .replace(/[\u06F0-\u06F9]/g, function (ch) { return String("\u06F0\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9".indexOf(ch)); });
  }

  /* Greyscale + a light contrast stretch makes a phone photo of a card easier
     to read, and keeps the payload small. */
  function prepare(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var maxW = 1600;
          var scale = Math.min(1, maxW / (img.width || maxW));
          if (img.width && img.width < 1200) scale = Math.min(2, maxW / img.width);
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          var ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          var data = ctx.getImageData(0, 0, w, h);
          var px = data.data;
          for (var i = 0; i < px.length; i += 4) {
            var g = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
            g = g < 110 ? g * 0.65 : (g > 170 ? Math.min(255, g * 1.22) : g);
            px[i] = px[i + 1] = px[i + 2] = g;
          }
          ctx.putImageData(data, 0, 0);
          URL.revokeObjectURL(url);
          resolve(c.toDataURL("image/png"));
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("image could not be read")); };
      img.src = url;
    });
  }

  /* The 14 digits carry the birth date and the gender. Decoding them is
     arithmetic, not a guess — so it is only done on a valid number. */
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

  var SKIP = [
    "جمهورية", "مصر", "بطاقة", "تحقيق", "الشخصية", "الرقم", "القومي", "الاسم",
    "العنوان", "الميلاد", "محل", "الجنس", "الديانة", "الحالة", "الاجتماعية",
    "المهنة", "جهة", "الإصدار", "الاصدار", "الانتهاء", "ذكر", "أنثى", "انثى",
    "مسلم", "مسيحي", "مصري", "الجنسية", "تاريخ"
  ];

  function hasSkip(line) {
    for (var i = 0; i < SKIP.length; i++) if (line.indexOf(SKIP[i]) !== -1) return true;
    return false;
  }

  /* A reading we can show without embarrassing the worker: only Arabic
     letters and spaces, every word a real-looking word, nothing broken. */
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

  function isArabicLine(line) {
    var letters = line.replace(/[^\u0621-\u064A\s]/g, "");
    return letters.replace(/\s/g, "").length >= 4;
  }

  /* Tesseract often hands Arabic back in visual order (letters reversed).
     Score both directions against the words that are actually printed on a
     card, and keep the one that looks like real Arabic. */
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

  /* Pull out only what is really there. Everything else stays empty. */
  function parse(text) {
    var raw = String(text || "");
    var norm = normalizeDigits(raw);
    var flat = norm.replace(/[\u200f\u200e]/g, "").replace(/[\s\-–—_]+/g, " ");

    var idMatch = flat.match(/(?:^|[^0-9])([23][0-9]{13})(?:[^0-9]|$)/);
    var nationalId = idMatch ? idMatch[1] : null;

    var lines = norm.split(/\n+/).map(function (l) { return l.replace(/\s+/g, " ").trim(); }).filter(Boolean)
      .map(function (l) { return orient(l); });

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
    /* a line that labels the name: take what comes after the label */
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
    /* No guessing: the name is only taken when the card's own "الاسم" label
       is readable and what follows it is clean Arabic. */
    var decoded = nationalId ? decodeNationalId(nationalId) : null;

    return {
      nationalId: nationalId,
      name: name,
      address: address,
      birthDate: decoded ? decoded.birthDate : null,
      gender: decoded ? decoded.gender : null
    };
  }

  function read(file, onProgress) {
    return loadTesseract().then(function (T) {
      return prepare(file).then(function (dataUrl) {
        return T.createWorker("ara+eng", 1, {
          logger: function (m) {
            if (onProgress && m && m.status === "recognizing text") onProgress(Math.round((m.progress || 0) * 100));
          }
        }).then(function (worker) {
          return worker.recognize(dataUrl).then(function (res) {
            var data = (res && res.data) || {};
            var out = parse(data.text || "");
            out.confidence = typeof data.confidence === "number" ? Math.round(data.confidence) : null;
            out.raw = String(data.text || "").slice(0, 3000);
            /* Second pass, digits only: the national ID number is the one thing
               worth a dedicated read, because it is 14 printed digits. */
            return worker.setParameters({ tessedit_char_whitelist: "0123456789" }).then(function () {
              return worker.recognize(dataUrl);
            }).then(function (res2) {
              var digits = normalizeDigits(((res2 && res2.data) || {}).text || "").replace(/[^0-9\n]/g, " ");
              var hits = digits.match(/[23][0-9]{13}/g) || [];
              if (!out.nationalId && hits.length) {
                var decoded = decodeNationalId(hits[0]);
                if (decoded) {
                  out.nationalId = decoded.nationalId;
                  out.birthDate = out.birthDate || decoded.birthDate;
                  out.gender = out.gender || decoded.gender;
                }
              }
              out.readSomething = !!(out.nationalId || out.name || out.address);
              return out;
            }).then(function (o) {
              return worker.terminate().then(function () { return o; }, function () { return o; });
            }, function () {
              return worker.terminate().then(function () { return out; }, function () { return out; });
            });
          }, function (err) {
            return worker.terminate().then(function () { throw err; }, function () { throw err; });
          });
        });
      });
    });
  }

  window.FA.idcard = {
    read: read,
    parse: parse,
    decodeNationalId: decodeNationalId,
    normalizeDigits: normalizeDigits
  };
})();
