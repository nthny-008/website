// ========================================
// EMAILJS CONFIGURATION
// ========================================

// Initialize EmailJS using your Public Key
emailjs.init({
  publicKey: "EjkrQ6XZ1WPhx6SR2",
});

// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Check if the contact form exists
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitButton = contactForm.querySelector(".submit-btn");

    // Show sending status
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formStatus.textContent = "";

    // Send the form through EmailJS
    emailjs
      .sendForm("service_2sj4jq9", "template_jgt1p0c", contactForm)

      // Successful submission
      .then(function () {
        formStatus.textContent =
          "Message sent successfully! Thank you for contacting me.";

        formStatus.style.color = "#4ade80";

        // Clear all form fields
        contactForm.reset();
      })

      // Failed submission
      .catch(function (error) {
        console.error("EmailJS error:", error);

        formStatus.textContent =
          "Sorry, your message could not be sent. Please try again or email me directly.";

        formStatus.style.color = "#ff6b6b";
      })

      // Restore the button
      .finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
      });
  });
}
