/**
 * Shared quote-request behavior for homepage, contact, and embedded service-page forms.
 * Email or phone is the only required contact. Other required fields stay as marked in HTML.
 */
(function initArcQuoteForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;

  const quoteEmail = form.querySelector("#email");
  const quotePhone = form.querySelector("#phone");
  if (quoteEmail && quotePhone) {
    function clearContactValidity() {
      quoteEmail.setCustomValidity("");
    }
    quoteEmail.addEventListener("input", clearContactValidity);
    quotePhone.addEventListener("input", clearContactValidity);
    form.addEventListener("submit", (event) => {
      const hasContact = quoteEmail.value.trim() || quotePhone.value.trim();
      quoteEmail.setCustomValidity(hasContact ? "" : "Enter an email or a phone number.");
      if (!hasContact) {
        event.preventDefault();
        quoteEmail.reportValidity();
        return;
      }
      const addressField = form.querySelector("#project-address");
      const boroughField = form.querySelector("#borough");
      const address = [addressField?.value.trim(), boroughField?.value].filter(Boolean).join(", ");
      try { sessionStorage.setItem("arcQuote", JSON.stringify({ address, counted: false })); } catch (e) {}
    });
  }

  const deadlineType = form.querySelector("#deadline-type");
  const deadlineDate = form.querySelector("#deadline-date");
  const installDate = form.querySelector("#install-date");
  if (deadlineType && deadlineDate && installDate) {
    function updateDeadlineFields() {
      const type = deadlineType.value;
      const labels = { "Bid due": "Bid due date", "Install": "Install date", "Both bid and install": "Bid due date" };
      const noDate = type === "No firm date yet";
      const label = form.querySelector("#deadlineDateLabel");
      const hint = form.querySelector("#deadlineDateHint");
      const dateField = form.querySelector("#deadlineDateField");
      const installField = form.querySelector("#installDateField");
      if (label) label.textContent = labels[type] || "Deadline date";
      if (hint) hint.hidden = Boolean(labels[type]);
      if (dateField) dateField.hidden = noDate;
      if (installField) installField.hidden = type !== "Both bid and install";
      deadlineDate.required = false;
      if (noDate) deadlineDate.value = "";
      if (type !== "Both bid and install") installDate.value = "";
    }
    deadlineType.addEventListener("change", updateDeadlineFields);
    updateDeadlineFields();
  }
})();
