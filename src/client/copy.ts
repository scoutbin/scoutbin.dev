const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

export function initCopy() {
  document.addEventListener("click", async (event) => {
    const button = (event.target as Element).closest<HTMLElement>(
      "[data-copy]",
    );
    if (!button) return;
    const code = button.parentElement!.querySelector("code")!;
    const status = document.querySelector("[data-copy-status]")!;
    clearTimeout(timers.get(button));
    delete button.dataset.copied;
    delete button.dataset.copyFailed;
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
    } catch {
      getSelection()?.selectAllChildren(code);
      button.dataset.copyFailed = "";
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
