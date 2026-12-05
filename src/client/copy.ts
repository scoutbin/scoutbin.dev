export function initCopy() {
  document.addEventListener("click", async (event) => {
    const button = (event.target as Element).closest<HTMLElement>(
      "[data-copy]",
    );
    if (!button) return;
    const row = button.closest(".install-command")!;
    const code = row.querySelector("code")!;
    const status = row.querySelector("[data-copy-status]")!;
    try {
      await navigator.clipboard.writeText(code.textContent ?? "");
    } catch {
      getSelection()?.selectAllChildren(code);
      return;
    }
    button.dataset.copied = "";
    status.textContent = "Copied";
    setTimeout(() => {
      delete button.dataset.copied;
      status.textContent = "";
    }, 2000);
  });
}
