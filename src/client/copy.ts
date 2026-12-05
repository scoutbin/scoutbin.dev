const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

export function initCopy() {
  document.addEventListener("click", async (event) => {
    const button = (event.target as Element).closest<HTMLElement>(
      "[data-copy]",
    );
    if (!button) return;
    const row = button.closest(".install-command")!;
    const code = row.querySelector("code")!;
    const status = row.querySelector("[data-copy-status]")!;
    clearTimeout(timers.get(button));
    delete button.dataset.copied;
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
    } catch {
      getSelection()?.selectAllChildren(code);
      status.textContent = "Copy failed, command selected";
      return;
    }
    button.dataset.copied = "";
    status.textContent = "Copied";
    timers.set(
      button,
      setTimeout(() => {
        delete button.dataset.copied;
        status.textContent = "";
      }, 2000),
    );
  });
}
