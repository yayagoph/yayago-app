// Runs before first paint so a pinned theme doesn't flash. Kept as a file because the CSP blocks inline scripts.
// Key and values must match src/lib/theme.ts.
try {
  var t = localStorage.getItem("yayago.theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch {
  // Storage blocked: fall back to the system setting.
}
