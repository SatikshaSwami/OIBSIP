// =====================================================
// login.js - login page
// =====================================================


if (getSession() !== null) {
  window.location.replace("dashboard.html");
}

var loginForm = document.getElementById("loginForm");
var identifierInput = document.getElementById("identifier");
var passwordInput = document.getElementById("password");

setupShowPassword();


// ----- Login button -----
loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();                      // stops the page from reloading

  var identifier = identifierInput.value.trim();
  var password = passwordInput.value;

  // Clear old errors
  setFieldError("identifier", "identifierError", "");
  setFieldError("password", "passwordError", "");
  setFormMessage("", "error");

  // 1. Empty fields are not allowed
  var hasError = false;

  if (identifier === "") {
    setFieldError("identifier", "identifierError", "Please enter your username or email.");
    hasError = true;
  }

  if (password === "") {
    setFieldError("password", "passwordError", "Please enter your password.");
    hasError = true;
  }

  if (hasError) {
    return;
  }

  // 2. Check the credentials
  try {
    var user = findUser(identifier);
    var correct = false;

    if (user !== null) {
      
      var typedHash = await hashPassword(password, user.salt);
      correct = (typedHash === user.passwordHash);
    }

    if (!correct) {
      
      setFormMessage("Invalid username/email or password.", "error");
      return;
    }

    // 3. Success: save the session and open the dashboard
    setSession(user);
    window.location.href = "dashboard.html";

  } catch (error) {
    setFormMessage("Something went wrong. Please try again.", "error");
  }
});
