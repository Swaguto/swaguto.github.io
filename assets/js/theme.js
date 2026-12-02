const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "color-theme";
const root = document.documentElement;

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
} catch {
  // A blocked storage API still allows switching for this page.
}

function isDarkTheme() {
  return root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
}

document.addEventListener("DOMContentLoaded", () => {
  const themeSwitch = document.querySelector(".theme-switch");
  const syncSwitch = () => themeSwitch.setAttribute("aria-checked", String(isDarkTheme()));

  themeSwitch.addEventListener("click", () => {
    const theme = isDarkTheme() ? "light" : "dark";
    root.dataset.theme = theme;
    syncSwitch();

    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The preference stays active until the next page load.
    }
  });

  systemTheme.addEventListener("change", syncSwitch);
  syncSwitch();
  themeSwitch.hidden = false;
});
