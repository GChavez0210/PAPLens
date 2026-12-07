/* global document */
// Apply the saved theme before the splash paints, while React is still loading.
(() => {
  let theme = "light";
  try {
    if (localStorage.getItem("paplens-theme") === "dark") theme = "dark";
  } catch {
    // Use the application's default theme when browser storage is unavailable.
  }
  document.documentElement.dataset.bootTheme = theme;
})();
