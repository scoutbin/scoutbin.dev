const KEY = "install-channel";

function select(list: HTMLElement, channel: string): boolean {
  const tabs = [...list.querySelectorAll<HTMLElement>('[role="tab"]')];
  if (!tabs.some((tab) => tab.dataset.channel === channel)) return false;
  for (const tab of tabs) {
    const on = tab.dataset.channel === channel;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute("aria-controls")!);
    if (panel) panel.hidden = !on;
  }
  return true;
}

export function initTabs() {
  const lists = [
    ...document.querySelectorAll<HTMLElement>('[data-tabs] [role="tablist"]'),
  ];

  const selectAll = (channel: string) => {
    for (const list of lists) select(list, channel);
  };

  try {
    const saved = localStorage.getItem(KEY);
    if (saved) selectAll(saved);
  } catch {
    // Storage can be blocked; the first tab stays selected.
  }

  for (const list of lists) {
    const tabs = [...list.querySelectorAll<HTMLElement>('[role="tab"]')];
    const choose = (tab: HTMLElement) => {
      selectAll(tab.dataset.channel!);
      tab.focus();
      try {
        localStorage.setItem(KEY, tab.dataset.channel!);
      } catch {
        // Not remembered; the choice still applies on this page.
      }
    };
    list.addEventListener("click", (event) => {
      const tab = (event.target as Element).closest<HTMLElement>(
        '[role="tab"]',
      );
      if (tab) choose(tab);
    });
    list.addEventListener("keydown", (event) => {
      const current = tabs.indexOf(document.activeElement as HTMLElement);
      if (current < 0) return;
      const target = {
        ArrowRight: (current + 1) % tabs.length,
        ArrowLeft: (current - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      choose(tabs[target]);
    });
  }
}
