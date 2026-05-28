const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const confirmEmail = document.getElementById("confirmEmail").value;

  if (email !== confirmEmail) {
    alert("Email addresses must match.");
  } else {
    alert("Form submitted successfully!");
  }
});