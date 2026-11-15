const form = document.getElementById("login-form");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  // Front-end demonstration only. No credentials are sent or verified.
  feedback.textContent = "Login interaction complete";
});

form.addEventListener("input", () => {
  feedback.textContent = "";
});
