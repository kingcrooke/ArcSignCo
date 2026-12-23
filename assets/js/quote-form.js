(function initQuoteForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;
  const quoteEmail = document.getElementById("email");
  const quotePhone = document.getElementById("phone");
  const sourceInput = document.getElementById("source-page");
  if (sourceInput && !sourceInput.value) sourceInput.value = location.pathname.replace(/\/$/, "") || "/";

  function clearContactValidity() {
    if (quoteEmail) quoteEmail.setCustomValidity("");
  }
  quoteEmail?.addEventListener("input", clearContactValidity);
  quotePhone?.addEventListener("input", clearContactValidity);

  form.addEventListener("submit", (event) => {
    const hasContact = (quoteEmail?.value.trim() || quotePhone?.value.trim());
    if (quoteEmail) quoteEmail.setCustomValidity(hasContact ? "" : "Enter an email or a phone number.");
    if (!hasContact) {
      event.preventDefault();
      quoteEmail?.reportValidity();
      return;
    }
    const address = [
      document.getElementById("project-address")?.value.trim(),
      document.getElementById("borough")?.value,
    ].filter(Boolean).join(", ");
    try {
      sessionStorage.setItem("arcQuote", JSON.stringify({ address, counted: false }));
    } catch { /* noop */ }
  });

  const deadlineType = document.getElementById("deadline-type");
  const deadlineDate = document.getElementById("deadline-date");
  const installDate = document.getElementById("install-date");
  if (!deadlineType) return;

  function updateDeadlineFields() {
    const type = deadlineType.value;
    const labels = { "Bid due": "Bid due date", "Install": "Install date", "Both bid and install": "Bid due date" };
    const noDate = type === "No firm date yet";
    const labelEl = document.getElementById("deadlineDateLabel");
    const hintEl = document.getElementById("deadlineDateHint");
    if (labelEl) labelEl.textContent = labels[type] || "Deadline date";
    if (hintEl) hintEl.hidden = Boolean(labels[type]);
    const dateField = document.getElementById("deadlineDateField");
    const installField = document.getElementById("installDateField");
    if (dateField) dateField.hidden = noDate;
    if (installField) installField.hidden = type !== "Both bid and install";
    if (deadlineDate) {
      deadlineDate.required = false;
      if (noDate) deadlineDate.value = "";
    }
    if (installDate && type !== "Both bid and install") installDate.value = "";
  }
  deadlineType.addEventListener("change", updateDeadlineFields);
  updateDeadlineFields();
})();