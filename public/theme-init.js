// Apply the explicit saved choice before CSS paints. New visitors start dark.
try {
  document.documentElement.dataset.theme = localStorage.getItem("strange-codes-theme") === "light" ? "light" : "dark";
} catch {
  document.documentElement.dataset.theme = "dark";
}
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", document.documentElement.dataset.theme === "light" ? "#E9E3D8" : "#2B3431");
