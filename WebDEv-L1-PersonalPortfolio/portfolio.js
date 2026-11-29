// ===== 1. Mobile menu: open and close when button is clicked =====
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// Close the menu when a link is clicked
var links = document.querySelectorAll(".nav-links a");

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}


// ===== 2. Contact form: check the fields =====
var form = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stops the page from reloading

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  // If any field is empty, show an error
  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all the fields.";
    formMessage.className = "error";
    return;
  }

  // Simple email check
  if (email.indexOf("@") === -1) {
    formMessage.textContent = "Please enter a valid email.";
    formMessage.className = "error";
    return;
  }

  // Everything is fine
  formMessage.textContent = "Thank you " + name + "! Your message is sent.";
  formMessage.className = "success";
  form.reset();
});


// ===== 3. Show the current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();
