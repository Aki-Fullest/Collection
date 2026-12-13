const passwordInput = document.querySelector("#password");
const togglePassword = document.querySelector("#toggle-password");
const form = document.querySelector("#login-form");
const message = document.querySelector("#form-message");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  togglePassword.setAttribute("aria-pressed", String(isPassword));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "This is a front-end demo. Login will work after you connect a backend.";
});

document.querySelector("#forgot-link").addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent = "Password recovery is a placeholder until a backend is added.";
});

document.querySelector("#signup-link").addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent = "Account creation is a placeholder for now.";
});
