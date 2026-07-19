document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-password-toggle]").forEach((toggleButton) => {
    const inputId = toggleButton.getAttribute("aria-controls");
    const input = inputId ? document.getElementById(inputId) : toggleButton.closest("[data-password-field]")?.querySelector("input");

    if (!input) {
      return;
    }

    toggleButton.addEventListener("click", () => {
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      toggleButton.textContent = isPassword ? "Hide" : "Show";
      toggleButton.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    });
  });
});