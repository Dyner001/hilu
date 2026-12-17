const THEME_KEY = "voicelab:theme";
const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle");
const label = document.querySelector("[data-theme-label]");

function readTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme) {
  root.dataset.theme = theme;

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Trình duyệt chặn localStorage: theme vẫn đổi trong phiên hiện tại.
  }

  if (!toggle) return;
  toggle.setAttribute("aria-pressed", String(theme === "dark"));
  if (label) {
    label.textContent =
      theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối";
  }
}

applyTheme(readTheme());

toggle?.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});
