// =====================================================
// dashboard.js - protected page (only for logged-in users)
// =====================================================

// Show the page only if a session exists. Otherwise go to the login page.
function checkLogin() {
  var session = getSession();

  if (session === null) {
    window.location.replace("login.html");     // replace() so Back does not return here
    return;
  }

  showDashboard(session);
}

function showDashboard(session) {
  // Look up the full user record to show the registration date and password hash
  var user = findUser(session.email);

  document.getElementById("welcomeName").textContent = session.username;
  document.getElementById("infoUsername").textContent = session.username;
  document.getElementById("infoEmail").textContent = session.email;
  document.getElementById("infoLoginTime").textContent = formatDate(session.loginTime);

  if (user !== null) {
    document.getElementById("infoRegistered").textContent = formatDate(user.registeredAt);
    document.getElementById("infoHash").textContent = user.passwordHash.substring(0, 24) + "...";
  }

  // The login check passed, so now we can show the page
  document.body.classList.remove("checking");
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}


// ----- Logout button -----
document.getElementById("logoutBtn").addEventListener("click", function () {
  clearSession();                              
  window.location.replace("login.html");       
});


// ----- Run the check when the page opens -----
checkLogin();

// Also check when the user presses the Back button after logging out
// (the browser may show an old copy of the page, so we check again)
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    document.body.classList.add("checking");
    checkLogin();
  }
});
