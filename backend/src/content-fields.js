function initializeContentBlocks(root) {
  const blocks = root.querySelector("[data-content-blocks]");
  const template = root.querySelector("[data-content-template]");
  const add = root.querySelector("[data-add-block]");

  if (!blocks || !template || !add) return;
  const update = () => { add.disabled = blocks.children.length >= 16; };
  add.addEventListener("click", () => {
    const block = template.content.cloneNode(true);
    const heading = block.querySelector("input");
    blocks.append(block);
    heading.focus();
    update();
  });
  blocks.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-block]");
    if (button) {
      button.closest("fieldset").remove();
      add.focus();
      update();
    }
  });
  update();
}
initializeContentBlocks(document);

const messageToast = document.querySelector("[data-message-toast]");
if (messageToast) {
  const messageText = messageToast.querySelector("[data-message-toast-text]");
  const badges = document.querySelectorAll("[data-message-count]");
  let latestId;
  let hideToast;

  async function checkMessages() {
    try {
      const response = await fetch("/admin/enquiries/notifications?after=" + (latestId ?? "0"), { cache: "no-store" });
      if (response.redirected) return;
      if (!response.ok) throw new Error("Messages unavailable");
      const { unread, received, latestId: nextId } = await response.json();
      for (const badge of badges) {
        badge.textContent = unread > 99 ? "99+" : String(unread);
        badge.setAttribute("aria-label", `${unread} new messages`);
        badge.hidden = unread === 0;
      }
      if (latestId !== undefined && received > 0) {
        messageToast.hidden = false;
        messageText.textContent = received === 1 ? "New contact message" : `${received} new contact messages`;
        window.clearTimeout(hideToast);
        hideToast = window.setTimeout(() => { messageToast.hidden = true; }, 8000);
      }
      latestId = nextId;
    } catch {
      // Retry on the next check if the backend is temporarily unavailable.
    }
    window.setTimeout(checkMessages, 10000);
  }

  checkMessages();
}

const menuToggle = document.querySelector("[data-admin-menu-toggle]");
const adminNav = document.querySelector("#admin-navigation");

if (menuToggle && adminNav) {
  menuToggle.dataset.ready = "";
  menuToggle.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", String(menuToggle.getAttribute("aria-expanded") !== "true"));
  });
  adminNav.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      if (menuToggle.offsetParent) menuToggle.focus();
    }
  });
}

const progress = document.querySelector("[data-save-progress]");
if (progress) {
  let pendingForm;
  let pendingButton;
  let originalLabel;
  document.querySelector("main")?.addEventListener("submit", (event) => {
      const form = event.target;
      if (event.defaultPrevented || !(form instanceof HTMLFormElement) || form.method !== "post") return;
      if (pendingForm) {
        event.preventDefault();
        return;
      }
      pendingForm = form;
      pendingButton = event.submitter;
      form.setAttribute("aria-busy", "true");
      if (pendingButton) {
        originalLabel = pendingButton.textContent;
        pendingButton.textContent = form.closest("[data-delete-dialog]") ? "Deleting…" : "Saving…";
        pendingButton.setAttribute("aria-disabled", "true");
      }
      progress.hidden = false;
      const dialog = form.closest("dialog");
      if (dialog) dialog.append(progress);
  });
  window.addEventListener("pageshow", () => {
    pendingForm?.removeAttribute("aria-busy");
    if (pendingButton) {
      pendingButton.textContent = originalLabel;
      pendingButton.removeAttribute("aria-disabled");
    }
    pendingForm = pendingButton = null;
    progress.hidden = true;
    document.body.append(progress);
  });
}

const editorDialog = document.querySelector("[data-editor-dialog]");
const deleteDialog = document.querySelector("[data-delete-dialog]");
if (deleteDialog && typeof deleteDialog.showModal === "function") {
  const form = deleteDialog.querySelector("form");
  const message = deleteDialog.querySelector("[data-delete-message]");
  const cancel = deleteDialog.querySelector("[data-cancel-delete]");
  cancel.addEventListener("click", () => {
    if (form.getAttribute("aria-busy") !== "true") deleteDialog.close();
  });
  deleteDialog.addEventListener("cancel", (event) => {
    if (form.getAttribute("aria-busy") === "true") event.preventDefault();
  });
  document.querySelectorAll("[data-confirm-delete]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      form.action = link.href;
      message.textContent = `Delete “${link.dataset.confirmDelete}”? This action cannot be undone.`;
      deleteDialog.showModal();
      cancel.focus();
    });
  });
}

if (editorDialog && typeof editorDialog.showModal === "function") {
  const dialogBody = editorDialog.querySelector("[data-editor-body]");
  const dialogTitle = editorDialog.querySelector("#admin-dialog-title");
  const close = editorDialog.querySelector("[data-close-editor]");
  const template = document.querySelector("[data-editor-template]");
  let opener;
  close.addEventListener("click", () => { if (!editorDialog.querySelector('[aria-busy="true"]')) editorDialog.close(); });
  editorDialog.addEventListener("cancel", (event) => {
    if (editorDialog.querySelector('[aria-busy="true"]')) event.preventDefault();
  });
  editorDialog.addEventListener("close", () => {
    dialogBody.replaceChildren();
    opener?.focus();
  });

  document.querySelectorAll("[data-open-editor]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const form = template?.content.querySelector("form")?.cloneNode(true);
      if (!form) return;
      event.preventDefault();
      opener = link;
      dialogTitle.textContent = link.textContent;
      form.action = link.href;
      const cancel = form.querySelector(".editor-actions a");
      if (cancel) cancel.addEventListener("click", (event) => {
        event.preventDefault();
        if (form.getAttribute("aria-busy") !== "true") editorDialog.close();
      });
      dialogBody.replaceChildren(form);
      initializeContentBlocks(form);
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (form.getAttribute("aria-busy") === "true") return;
        const fields = new FormData(form);
        const body = form.enctype === "multipart/form-data" ? fields : new URLSearchParams(fields);
        const button = event.submitter;
        const label = button?.textContent;
        const error = document.createElement("p");
        error.className = "notice";
        error.setAttribute("role", "alert");
        error.tabIndex = -1;
        form.querySelector("[data-modal-error]")?.remove();
        form.setAttribute("aria-busy", "true");
        if (button) {
          button.disabled = true;
          button.textContent = "Saving…";
        }
        const saving = document.createElement("p");
        saving.className = "modal-progress";
        saving.setAttribute("role", "status");
        const spinner = document.createElement("span");
        spinner.className = "admin-spinner";
        spinner.setAttribute("aria-hidden", "true");
        saving.append(spinner, "Saving changes…");
        dialogBody.prepend(saving);
        try {
          const result = await fetch(form.action, { method: "POST", headers: { "X-Admin-Modal": "1" }, body });
          if (result.redirected && result.ok) {
            window.location.assign(result.url);
            return;
          }
          const invalidPage = new DOMParser().parseFromString(await result.text(), "text/html");
          error.textContent = invalidPage.querySelector("main [role='alert'], main .panel > p")?.textContent ||
            "Changes could not be saved. Please try again.";
        } catch {
          error.textContent = "The connection was interrupted. Check the list before retrying.";
        }
        saving.remove();
        form.removeAttribute("aria-busy");
        if (button) {
          button.disabled = false;
          button.textContent = label;
        }
        error.dataset.modalError = "";
        form.prepend(error);
        error.focus();
      });
      editorDialog.showModal();
      form.querySelector("input, textarea")?.focus();
    });
  });
}

const saveToast = document.querySelector("[data-save-toast]");
if (saveToast) {
  const dismiss = saveToast.querySelector("[data-dismiss-toast]");
  const timer = window.setTimeout(() => { saveToast.hidden = true; }, 7000);
  if (dismiss) {
    dismiss.hidden = false;
    dismiss.addEventListener("click", () => {
      window.clearTimeout(timer);
      saveToast.hidden = true;
    });
  }
  const url = new URL(window.location.href);
  url.searchParams.delete("saved");
  history.replaceState(history.state, "", url);
}
