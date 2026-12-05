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

function show(button: HTMLElement, mode: Mode) {
  button.textContent = mode;
  button.setAttribute("aria-label", `Theme: ${mode}`);
}

export function initTheme() {
  for (const button of document.querySelectorAll<HTMLElement>(
    "[data-theme-toggle]",
  )) {
    let mode = stored();
    show(button, mode);
    button.addEventListener("click", () => {
      mode = modes[(modes.indexOf(mode) + 1) % modes.length];
      apply(mode);
      show(button, mode);
    });
  }
}
