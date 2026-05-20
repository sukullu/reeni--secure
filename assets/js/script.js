/* -------------------------------------------------------------------------- */
/*                              appointment form                              */


// ================= MOBILE MENU =================
// Bootstrap Offcanvas works automatically.
// No custom JS required for opening and closing the sidebar.

// ================= APPOINTMENT FORM VALIDATION =================
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("appointmentForm");

  if (!form) return;

  const name = document.getElementById("name");
  const phone = document.getElementById("phone");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    clearErrors();

    // Name
    if (name.value.trim() === "") {
      showError(name, "Please enter your name");
      isValid = false;
    }

    // Phone
    if (phone.value.trim() === "") {
      showError(phone, "Please enter your phone number");
      isValid = false;
    }

    // Email
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    if (email.value.trim() === "") {
      showError(email, "Please enter your email");
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      showError(email, "Please enter a valid email");
      isValid = false;
    }

    // Subject
    if (subject.value.trim() === "") {
      showError(subject, "Please enter subject");
      isValid = false;
    }

    // Message
    if (message.value.trim() === "") {
      showError(message, "Please enter your message");
      isValid = false;
    }

    // Success
    if (isValid) {
      alert("Appointment submitted successfully!");
      form.reset();
    }
  });

  function showError(input, message) {
    const error = input.parentElement.querySelector(".error-message");
    input.style.borderColor = "#dc3545";
    if (error) {
      error.textContent = message;
    }
  }

  function clearErrors() {
    const inputs = form.querySelectorAll(".custom-input");
    const errors = form.querySelectorAll(".error-message");

    inputs.forEach((input) => {
      input.style.borderColor = "#ddd";
    });

    errors.forEach((error) => {
      error.textContent = "";
    });
  }
});






























/* -------------------------------------------------------------------------- */