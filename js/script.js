// Toggle mobile menu
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("show");
});

// Simple contact form validation
const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();

    if (name === "") {
      statusText.textContent = "Please enter your name.";
    } else {
      statusText.textContent = "Thank you, " + name + "! Your message was sent.";
      form.reset();
    }
  });
}