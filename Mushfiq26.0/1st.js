var button = document.getElementById("theme-toggle");

button.addEventListener("click", function () {
  var page = document.documentElement;

  if (page.getAttribute("data-theme") === "dark") {
    page.setAttribute("data-theme", "light"); 
    button.textContent = "Dark";
  } else {
    page.setAttribute("data-theme", "dark"); 
    button.textContent = "Light";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

var form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var ok = true; 

  document.getElementById("name-error").textContent = "";
  document.getElementById("email-error").textContent = "";
  document.getElementById("message-error").textContent = "";
  document.getElementById("form-success").textContent = "";

  if (name === "") {
    document.getElementById("name-error").textContent = "Please enter your name.";
    ok = false;
  }

  if (email.indexOf("@") === -1) {
    document.getElementById("email-error").textContent = "Please enter a valid email.";
    ok = false;
  }

  if (message === "") {
    document.getElementById("message-error").textContent = "Please write a message.";
    ok = false;
  }

  if (ok) {
    document.getElementById("form-success").textContent = "Thanks, " + name + "! Your message is ready.";
    form.reset();
  }
});