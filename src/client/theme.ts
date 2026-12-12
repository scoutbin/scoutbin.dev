const modes = ["system", "light", "dark"] as const;
type Mode = (typeof modes)[number];

function stored(): Mode {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

function apply(mode: Mode) {
  const root = document.documentElement;
  if (mode === "system") delete root.dataset.theme;
  else root.dataset.theme = mode;
  try {
    if (mode === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", mode);
  } catch {
    // Storage can be blocked; the theme still applies for this page view.
  }
}

function syncThemeColor(mode: Mode) {
  for (const meta of document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )) {
    const scheme = meta.dataset.scheme!;
    meta.media =
      mode === "system"
        ? `(prefers-color-scheme: ${scheme})`
        : mode === scheme
          ? "all"
          : "not all";
  }
}

export function initTheme() {
  let mode = stored();
  syncThemeColor(mode);
  const status = document.querySelector("[data-theme-status]");
  for (const button of document.querySelectorAll<HTMLElement>(
    "[data-theme-toggle]",
  )) {
    button.hidden = false;
    button.addEventListener("click", () => {
      mode = modes[(modes.indexOf(mode) + 1) % modes.length];
      apply(mode);
      syncThemeColor(mode);
      if (status)
        status.textContent = `Theme: ${mode[0].toUpperCase()}${mode.slice(1)}`;
    });
  }
}
