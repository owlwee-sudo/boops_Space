/* Keyboard and screen reader support for the generated screens.
 *
 * Their clickable parts are plain <div>, <p> and <a> without href, handled by delegated click listeners
 * (ui/src/app/App.ts), so a keyboard can't reach them, Emergency included. This gives each one a tab stop and a
 * role, and makes Enter and Space click it. The lasting fix is real <button> elements in ui/; delete this file then.
 */
(function () {
  "use strict";

  var NATIVE = "a[href],button,input,select,textarea,summary,label,[contenteditable]";
  // What App.ts listens for, by data-name.
  var NAMED = [
    "Toggle", "Share toggle", "Chip", "Checklist step", "Crew member", "Emergency tile", "Emergency button",
    "Risk card", "Score card", "Metric card", "Progress card", "Chart card", "Alert banner", "Link row", "Back",
    "Close", "icon/close", "icon/settings", "Profile", "Action", "Button", "Primary button", "Call mission control",
  ].map(function (n) { return '[data-name="' + n + '"]'; }).concat(
    '[data-name^="Nav row/"]', '[data-name^="Nav sub-row/"]', '[data-name="Section tabs"] > *', '[data-name="Options"] > div'
  ).join(",");
  var LABELS = { "Close": "Close", "icon/close": "Close", "icon/settings": "Settings", "Back": "Back" };

  function pointer(el) { return getComputedStyle(el).cursor === "pointer"; }

  // The cursor is inherited, so only the outermost element with a pointer is the thing to press.
  function looksClickable(el) {
    return pointer(el) && !(el.parentElement && pointer(el.parentElement));
  }

  function state(el) {
    var name = el.getAttribute("data-name") || "";
    var picked = String(el.getAttribute("class") || "").indexOf("var(--color-bg-strong") !== -1;
    if (el.getAttribute("role") === "switch") {
      var img = el.querySelector("img");
      el.setAttribute("aria-checked", String(!!img && /ToggleOn/.test(img.getAttribute("src") || "")));
    } else if (el.getAttribute("role") === "checkbox") {
      var box = el.querySelector('[data-name="Checkbox"]');
      el.setAttribute("aria-checked", String(!!box && !box.classList.contains("checklist-box-unchecked")));
    } else if (name === "Chip" || (el.parentElement && el.parentElement.getAttribute("data-name") === "Options")) {
      el.setAttribute("aria-pressed", String(picked));
    }
  }

  function enhance(el) {
    if (el.hasAttribute("data-boops-key")) return state(el);
    if (el.matches(NATIVE) || el.closest("button,a[href],label")) return;
    var name = el.getAttribute("data-name") || "";
    if (name === "Dim") return; // the backdrop: Close does the same
    if (el.hasAttribute("tabindex") && el.getAttribute("role") !== "button") return;
    if (!el.matches(NAMED) && !looksClickable(el)) return;
    // Part of something that already is one button.
    var outer = el.parentElement && el.parentElement.closest("[data-boops-key]");
    if (outer && outer.hasAttribute("role")) return;

    el.setAttribute("data-boops-key", "");
    el.setAttribute("tabindex", "0");
    // A button's content is read as plain text, so a card that holds its own controls gets no role.
    if (!el.querySelector(NATIVE + ",[tabindex],[data-name='Toggle']")) {
      el.setAttribute("role", /toggle/i.test(name) ? "switch" : name === "Checklist step" ? "checkbox" : "button");
    }
    if (!el.textContent.trim()) {
      var near = el.parentElement ? el.parentElement.textContent.trim().slice(0, 80) : "";
      var label = LABELS[name] || near || name;
      if (label) el.setAttribute("aria-label", label);
    }
    state(el);
  }

  var waiting = false;
  function run() {
    waiting = false;
    var all = document.querySelectorAll("#root *:not(svg):not(svg *)");
    for (var i = 0; i < all.length; i++) enhance(all[i]);
  }
  function later() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(run);
  }

  document.addEventListener("keydown", function (e) {
    var el = e.target;
    if ((e.key !== "Enter" && e.key !== " ") || !el || !el.hasAttribute || !el.hasAttribute("data-boops-key")) return;
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    el.click();
    later();
  });
  // Toggles and chips change without new elements.
  document.addEventListener("click", later, true);

  var root = document.getElementById("root");
  if (!root) return;
  new MutationObserver(later).observe(root, { childList: true, subtree: true });
  later();
})();
