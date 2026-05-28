const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
  const email = document.getElementById("email").value;
  const confirmEmail = document.getElementById("confirmEmail").value;

  if (email !== confirmEmail) {
    event.preventDefault();
    alert("Email addresses must match.");
  }
});