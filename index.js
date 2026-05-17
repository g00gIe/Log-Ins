const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const status = document.getElementById("status");
const flagPanel = document.getElementById("flag-panel");
const flagOutput = document.getElementById("flag-output");

const encodedAdminBundle = [
  "eyJ1c2VybmFtZSI6ImFkbWluIiwi",
  "cGFzc3dvcmQiOiJ0cmFjZV9iZWZv",
  "cmVfeW91X3RydXN0In0=",
].join("");

const encodedFlag = "QnVybnp7YjQ1MzY0X2J1bmRsMzVfbTRrM19iNGRfNGRtMW5fdjR1bDc1fQ==";

const parseBundle = (value) => JSON.parse(window.atob(value));
const revealFlag = () => window.atob(encodedFlag);
const adminAccount = parseBundle(encodedAdminBundle);

const setStatus = (state, message) => {
  status.dataset.state = state;
  status.textContent = message;
};

const showFlag = (visible) => {
  flagPanel.hidden = !visible;
  flagOutput.textContent = visible ? revealFlag() : "";
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showFlag(false);

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (
    username === adminAccount.username &&
    password === adminAccount.password
  ) {
    setStatus("success", "Welcome, admin. Incident board unlocked.");
    showFlag(true);
    return;
  }

  if (username.toLowerCase() === "admin") {
    setStatus("error", "Admin login rejected. Recheck the credential pair.");
    return;
  }

  setStatus("error", "Unknown operator. Only privileged accounts can continue.");
});
