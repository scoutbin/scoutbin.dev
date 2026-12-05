export function ThemeToggle() {
  return (
    <button type="button" className="nav-link theme-toggle" data-theme-toggle>
      Theme:&nbsp;<span className="theme-system">System</span>
      <span className="theme-light">Light</span>
      <span className="theme-dark">Dark</span>
    </button>
  );
}
