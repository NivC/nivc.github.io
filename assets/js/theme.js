/* Apply the saved theme before the stylesheet loads to avoid a bright flash. */
(function () {
  "use strict";

  var storageKey = "nivc-color-theme";
  var root = document.documentElement;
  var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  var preference = null;
  var toggle;

  function validPreference(value) {
    return value === "light" || value === "dark" ? value : null;
  }

  try {
    preference = validPreference(localStorage.getItem(storageKey));
  } catch (error) {
    // The toggle still works when browser storage is unavailable.
  }

  function applyTheme() {
    var theme = preference || (systemTheme.matches ? "dark" : "light");
    var dark = theme === "dark";
    root.setAttribute("data-theme", theme);

    var themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", dark ? "#171b20" : "#ffffff");
    }
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", function () {
    toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      preference = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch (error) {
        // Keep the preference for this page even if it cannot be saved.
      }
      applyTheme();
    });

    // Let the existing responsive navigation account for the visible toggle.
    window.dispatchEvent(new Event("resize"));
  });

  if (systemTheme.addEventListener) {
    systemTheme.addEventListener("change", applyTheme);
  } else {
    systemTheme.addListener(applyTheme);
  }

  window.addEventListener("storage", function (event) {
    if (event.key === storageKey || event.key === null) {
      preference = validPreference(event.newValue);
      applyTheme();
    }
  });
}());
