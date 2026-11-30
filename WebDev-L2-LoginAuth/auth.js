// =====================================================
// auth.js - shared helper functions (used by every page)
// =====================================================
//
// IMPORTANT: this project is front-end only. Everything is stored in the
// browser, so it is a LEARNING project and not real security.
// A real website must check logins on a server.

var USERS_KEY = "authUsers";       // all registered users (localStorage, stays after closing the browser)
var SESSION_KEY = "authSession";   // the logged-in user (sessionStorage, cleared when the tab is closed)


// ---------- Users (saved in localStorage) ----------

function getUsers() {
  try {
    var data = JSON.parse(localStorage.getItem(USERS_KEY));

    if (Array.isArray(data)) {
      return data;
    }
  } catch (error) {
    // broken data: start with an empty list
  }

  return [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Find a user by username OR email (ignores capital letters)
function findUser(identifier) {
  var users = getUsers();
  var search = identifier.trim().toLowerCase();

  for (var i = 0; i < users.length; i++) {
    if (users[i].username.toLowerCase() === search || users[i].email.toLowerCase() === search) {
      return users[i];
    }
  }

  return null;
}


// ---------- Session (who is logged in) ----------

function setSession(user) {
  var session = {
    username: user.username,
    email: user.email,
    loginTime: new Date().toISOString()
  };

  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY));   // null if nobody is logged in
  } catch (error) {
    return null;
  }
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}


// ---------- Password hashing (SHA-256 + salt) ----------

// A salt is a random text added before hashing.
// It makes sure two users with the same password get different hashes.
function makeSalt() {
  var bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  var salt = "";

  for (var i = 0; i < bytes.length; i++) {
    salt = salt + ("0" + bytes[i].toString(16)).slice(-2);   // number -> 2 hex letters
  }

  return salt;
}

// "async" function: hashing takes a moment, so we use "await" to wait for it.
async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Hashing is not supported in this browser.");
  }

  var data = new TextEncoder().encode(salt + password);
  var buffer = await crypto.subtle.digest("SHA-256", data);
  var bytes = new Uint8Array(buffer);

  var hash = "";

  for (var i = 0; i < bytes.length; i++) {
    hash = hash + ("0" + bytes[i].toString(16)).slice(-2);
  }

  return hash;
}


// ---------- Small helpers for the forms ----------

// Show an error under one field and turn its border red
function setFieldError(inputId, errorId, message) {
  document.getElementById(errorId).textContent = message;

  if (message !== "") {
    document.getElementById(inputId).classList.add("invalid");
  } else {
    document.getElementById(inputId).classList.remove("invalid");
  }
}

// Show a message under the button. type is "error" or "success"
function setFormMessage(message, type) {
  var box = document.getElementById("formMessage");
  box.textContent = message;
  box.className = "form-message " + type;
}

// "Show password" checkbox: switches the password boxes between dots and text
function setupShowPassword() {
  var checkbox = document.getElementById("showPassword");
  var passwordBoxes = document.querySelectorAll("input[type='password']");   // found once, when the page opens

  checkbox.addEventListener("change", function () {
    for (var i = 0; i < passwordBoxes.length; i++) {
      if (checkbox.checked) {
        passwordBoxes[i].type = "text";
      } else {
        passwordBoxes[i].type = "password";
      }
    }
  });
}
