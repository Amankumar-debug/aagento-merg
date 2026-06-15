const form = document.getElementById("admin-login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("password-toggle");
const passwordToggleIcon = passwordToggle.querySelector(".material-symbols-outlined");
const formMessage = document.getElementById("form-message");

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "bridge@admin123";

passwordToggle.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  passwordToggleIcon.textContent = isPassword ? "visibility_off" : "visibility";
  passwordToggle.setAttribute(
    "aria-label",
    isPassword ? "Hide password" : "Show password"
  );
  passwordToggle.title = isPassword ? "Hide password" : "Show password";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.classList.remove("success");
  formMessage.textContent = "";

  if (!form.checkValidity()) {
    formMessage.textContent = "Please enter your username and password.";
    form.reportValidity();
    return;
  }

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  // Show loader animation
  const loader = document.getElementById("loader");
  if (loader) loader.classList.remove("ai-loader-hidden");

  try {
    const response = await fetch('https://bridge-gad-dev.aagento.ai/api/v1/waitlist/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await response.json();

    if (response.ok && data.success) {
      formMessage.textContent = "Login successful.";
      formMessage.classList.add("success");
      sessionStorage.setItem("aagentoAdminLoggedIn", "true");

      // Redirect after a short delay to keep loader visible
      window.setTimeout(() => {
        window.location.href = "../admin-panel/index.html";
      }, 800);
    } else {
      throw new Error(data.message || "Invalid username or password.");
    }
  } catch (err) {
    formMessage.textContent = err.message || "Login failed.";
    passwordInput.value = "";
    passwordInput.focus();
    // Hide loader again on error
    if (loader) loader.classList.add("ai-loader-hidden");
  }
});
