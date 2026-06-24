const consentCheckbox = document.querySelector("#consent-checkbox");
const consentState = document.querySelector("#consent-state");

consentCheckbox?.addEventListener("change", () => {
  const enrolled = consentCheckbox.checked;
  consentState.textContent = enrolled ? "Consent shown" : "Not enrolled";
  consentState.classList.toggle("is-active", enrolled);
});
