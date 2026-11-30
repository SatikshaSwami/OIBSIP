var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

var links = document.querySelectorAll(".nav-links a");

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}


// ===== 2. Contact form check the fields =====
var form = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();   

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

 
  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all the fields.";
    formMessage.className = "error";
    return;
  }

 
  if (email.indexOf("@") === -1) {
    formMessage.textContent = "Please enter a valid email.";
    formMessage.className = "error";
    return;
  }

  
  formMessage.textContent = "Thank you " + name + "! Your message is sent.";
  formMessage.className = "success";
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
