// =====================================================
// register.js - registration page
// =====================================================


if (getSession() !== null) {
  window.location.replace("dashboard.html");
}

var registerForm = document.getElementById("registerForm");
var usernameInput = document.getElementById("username");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var confirmInput = document.getElementById("confirmPassword");
var ruleLength = document.getElementById("ruleLength");
var ruleNumber = document.getElementById("ruleNumber");

setupShowPassword();



passwordInput.addEventListener("input", function () {
  var password = passwordInput.value;

  ruleLength.classList.toggle("ok", password.length >= 8);
  ruleNumber.classList.toggle("ok", /[0-9]/.test(password));
});


// ----- Register button -----
registerForm.addEventListener("submit", async function (event) {
  event.preventDefault();                      // stops the page from reloading

  var username = usernameInput.value.trim();
  var email = emailInput.value.trim();
  var password = passwordInput.value;
  var confirmPassword = confirmInput.value;

  setFieldError("username", "usernameError", "");
  setFieldError("email", "emailError", "");
  setFieldError("password", "passwordError", "");
  setFieldError("confirmPassword", "confirmError", "");
  setFormMessage("", "error");

  var hasError = false;

  // 1. Username checks
  if (username === "") {
    setFieldError("username", "usernameError", "Username is required.");
    hasError = true;
  } else if (username.length < 3) {
    setFieldError("username", "usernameError", "Username must be at least 3 characters.");
    hasError = true;
  } else if (!/^[A-Za-z0-9_]+$/.test(username)) {
    setFieldError("username", "usernameError", "Use only letters, numbers and underscore.");
    hasError = true;
  }

  // 2. Email checks
  if (email === "") {
    setFieldError("email", "emailError", "Email is required.");
    hasError = true;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError("email", "emailError", "Please enter a valid email address.");
    hasError = true;
  }

  // 3. Password checks: at least 8 characters and at least 1 number
  if (password === "") {
    setFieldError("password", "passwordError", "Password is required.");
    hasError = true;
  } else if (password.length < 8) {
    setFieldError("password", "passwordError", "Password must be at least 8 characters.");
    hasError = true;
  } else if (!/[0-9]/.test(password)) {
    setFieldError("password", "passwordError", "Password must contain at least 1 number.");
    hasError = true;
  }

  // 4. Confirm password
  if (confirmPassword === "") {
    setFieldError("confirmPassword", "confirmError", "Please confirm your password.");
    hasError = true;
  } else if (password !== confirmPassword) {
    setFieldError("confirmPassword", "confirmError", "Passwords do not match.");
    hasError = true;
  }

  if (hasError) {
    return;                                    // stop here, do not register
  }

  // 5. Duplicate check (username and email are compared without capital letters)
  if (findUser(username) !== null) {
    setFieldError("username", "usernameError", "This username is already taken.");
    return;
  }

  if (findUser(email) !== null) {
    setFieldError("email", "emailError", "An account with this email already exists.");
    return;
  }

  
  try {
    var salt = makeSalt();
    var passwordHash = await hashPassword(password, salt);   

    var users = getUsers();

    users.push({
      username: username,
      email: email,
      salt: salt,
      passwordHash: passwordHash,                
      registeredAt: new Date().toISOString()
    });

    saveUsers(users);
  } catch (error) {
    setFormMessage("Something went wrong. Please try again.", "error");
    return;
  }

  setFormMessage("Account created! Taking you to the login page...", "success");
  registerForm.querySelector("button[type='submit']").disabled = true;

  setTimeout(function () {
    window.location.href = "login.html";
  }, 1500);
});
