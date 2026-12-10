// Theme picker shared by the home page and every app. The choice is saved on the visitor's device.
(function () {
  var KEY = "skft-theme";
  // light accent, light soft, dark accent, dark soft. "default" keeps each page's own colours.
  var COLORS = {
    default: null,
    blue:   ["#1d63d8", "#e6effd", "#7fb0ff", "#1c2f52"],
    teal:   ["#0b7a75", "#e0f4f2", "#4fd1c9", "#12383a"],
    green:  ["#1d7a3c", "#e4f4e9", "#5fd388", "#173a26"],
    orange: ["#b4530f", "#fdeee2", "#ffa866", "#46281a"],
    rose:   ["#be2a5c", "#fde8ef", "#ff86ab", "#481f31"]
  };
  var root = document.documentElement;
  var original = root.getAttribute("data-theme");
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  // The manager's preview passes ?preview-color=name to try a colour without saving it.
  var trial = null;
  try {
    var asked = new URLSearchParams(location.search).get("preview-color");
    if (asked) sessionStorage.setItem(KEY + "-preview", asked);
    trial = sessionStorage.getItem(KEY + "-preview");
    if (!COLORS.hasOwnProperty(trial)) trial = null;
  } catch (e) {}
  var style = document.createElement("style");
  document.head.appendChild(style);

  function vars(c, i) {
    return "--accent:" + c[i] + ";--accent-soft:" + c[i + 1] + ";--accent-ink:" + (i ? "#14121f" : "#ffffff");
  }
  function apply() {
    var mode = saved.mode || "auto";
    var name = trial || saved.color || (window.SKFT_THEME || {}).color || "default";
    if (mode === "auto") {
      if (original) root.setAttribute("data-theme", original); else root.removeAttribute("data-theme");
    } else root.setAttribute("data-theme", mode);
    var c = COLORS[name];
    style.textContent = !c ? "" :
      ":root:root{" + vars(c, 0) + "}" +
      "@media (prefers-color-scheme:dark){:root:root:not([data-theme=light]){" + vars(c, 2) + "}}" +
      ":root:root[data-theme=dark]{" + vars(c, 2) + "}";
  }
  apply();

  function select(label, key, options, fallback) {
    var wrap = document.createElement("label");
    wrap.style.cssText = "display:inline-flex;gap:6px;align-items:center";
    var s = document.createElement("select");
    s.style.cssText = "font:inherit;padding:4px 6px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink)";
    options.forEach(function (o) {
      var el = document.createElement("option");
      el.value = o;
      el.textContent = o.charAt(0).toUpperCase() + o.slice(1);
      s.appendChild(el);
    });
    s.value = (key === "color" && trial) || saved[key] || fallback;
    s.addEventListener("change", function () {
      if (key === "color") { trial = null; try { sessionStorage.removeItem(KEY + "-preview"); } catch (e) {} }
      saved[key] = s.value;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      apply();
    });
    wrap.append(label, s);
    return wrap;
  }
  var bar = document.createElement("div");
  bar.setAttribute("data-theme-picker", "");
  bar.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;justify-content:flex-end;max-width:38rem;margin:0 auto;padding:10px 20px 0;font-size:13px;color:var(--ink-3)";
  bar.append(
    select("Theme", "mode", ["auto", "light", "dark"], "auto"),
    select("Colour", "color", Object.keys(COLORS), (window.SKFT_THEME || {}).color || "default"));
  document.body.insertBefore(bar, document.body.firstChild);
})();
