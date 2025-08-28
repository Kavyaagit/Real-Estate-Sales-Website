// Handle Property Inquiry Button Click
document.querySelectorAll(".inquire-btn").forEach((button) => {
  button.addEventListener("click", () => {
    alert("Thank you for your interest! We will contact you soon.");
  });
});

// Handle Contact Form Submission
document
  .getElementById("contact-form")
  ?.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.querySelector("#contact-form input[type='text']").value;
    let email = document.querySelector(
      "#contact-form input[type='email']"
    ).value;
    let message = document.querySelector("#contact-form textarea").value;

    if (name === "" || email === "" || message === "") {
      alert("Please fill in all fields.");
      return;
    }

    alert("Thank you for reaching out! We will get back to you soon.");
    this.reset();
  });
