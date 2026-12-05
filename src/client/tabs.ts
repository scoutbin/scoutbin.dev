const tabsOf = (list: HTMLElement) => [
  ...list.querySelectorAll<HTMLElement>('[role="tab"]'),
];

function mark(list: HTMLElement, selected: HTMLElement) {
  for (const tab of tabsOf(list)) {
    tab.setAttribute("aria-selected", String(tab === selected));
    tab.tabIndex = tab === selected ? 0 : -1;
  }
}

export function initTabs() {
  const lists = [
    ...document.querySelectorAll<HTMLElement>('[role="tablist"][data-field]'),
  ];
  const panels = document.querySelectorAll<HTMLElement>('[role="tabpanel"]');
  const keyOf = (list: HTMLElement) => `install-${list.dataset.field}`;

  const showPanel = () => {
    const chosen = lists.map((list) => [
      list.dataset.field!,
      list.querySelector<HTMLElement>('[aria-selected="true"]')!.dataset.value,
    ]);
    for (const panel of panels)
      panel.hidden = !chosen.every(
        ([field, value]) => panel.dataset[field!] === value,
      );
  };

  for (const list of lists) {
    try {
      const saved = localStorage.getItem(keyOf(list));
      const tab = tabsOf(list).find((t) => t.dataset.value === saved);
      if (tab) mark(list, tab);
    } catch {
      // Storage can be blocked; the first tab stays selected.
    }

    const choose = (tab: HTMLElement) => {
      mark(list, tab);
      showPanel();
      tab.focus();
      try {
        localStorage.setItem(keyOf(list), tab.dataset.value!);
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
      const tabs = tabsOf(list);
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
  showPanel();
}
