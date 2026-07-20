(function () {
  var storageKey = "bele-site-theme-mode";
  var themeModes = ["auto", "dark", "light"];
  var root = document.documentElement;

  function getAutoTheme() {
    var hour = new Date().getHours();
    return hour >= 6 && hour < 18 ? "light" : "dark";
  }

  function getStoredMode() {
    try {
      var storedMode = window.localStorage.getItem(storageKey);
      if (themeModes.indexOf(storedMode) !== -1) {
        return storedMode;
      }
    } catch (error) {
      return "auto";
    }

    return "auto";
  }

  function setStoredMode(mode) {
    try {
      window.localStorage.setItem(storageKey, mode);
    } catch (error) {
      return;
    }
  }

  function resolveTheme(mode) {
    return mode === "auto" ? getAutoTheme() : mode;
  }

  function getModeLabel(mode) {
    if (mode === "dark") {
      return "Dark";
    }

    if (mode === "light") {
      return "Light";
    }

    return "Auto";
  }

  function getToggleButtons() {
    return Array.prototype.slice.call(document.querySelectorAll("[data-theme-toggle]"));
  }

  function updateButtons(mode, theme) {
    getToggleButtons().forEach(function (button) {
      var value = button.querySelector("[data-theme-toggle-value]");
      button.dataset.themeMode = mode;
      button.dataset.theme = theme;
      button.setAttribute(
        "aria-label",
        "Theme mode: " + getModeLabel(mode) + ". Click to change theme."
      );

      if (value) {
        value.textContent = getModeLabel(mode);
      }
    });
  }

  function applyTheme(mode, persistMode) {
    var activeTheme = resolveTheme(mode);
    root.dataset.themeMode = mode;
    root.dataset.theme = activeTheme;

    if (persistMode) {
      setStoredMode(mode);
    }

    updateButtons(mode, activeTheme);
    window.dispatchEvent(new Event("bele-theme-ready"));
  }

  function cycleMode() {
    var currentMode = root.dataset.themeMode || getStoredMode();
    var currentIndex = themeModes.indexOf(currentMode);
    var nextIndex = (currentIndex + 1) % themeModes.length;
    applyTheme(themeModes[nextIndex], true);
  }

  function attachToggleHandlers() {
    getToggleButtons().forEach(function (button) {
      button.addEventListener("click", cycleMode);
    });
  }

  function syncAutoTheme() {
    if ((root.dataset.themeMode || getStoredMode()) === "auto") {
      applyTheme("auto", false);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getStoredMode(), false);
    attachToggleHandlers();
    syncAutoTheme();
  });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      syncAutoTheme();
    }
  });

  window.addEventListener("storage", function (event) {
    if (event.key === storageKey) {
      applyTheme(getStoredMode(), false);
    }
  });

  window.setInterval(syncAutoTheme, 60000);
})();
