// contact.js

// Initialize EmailJS (replace with your public key from the dashboard)
emailjs.init("hb4BhEPgkARUW7jcU");

// Select the form and success message container
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // prevent default submission

    const { name, email, subject, message } = contactForm;

    // Basic validation
    if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    // Send form via EmailJS
    emailjs.sendForm('service_y6ktsri', 'template_aeeqivn', this)
      .then(() => {
        // Hide form and show success message
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
      }, (error) => {
        alert('Failed to send message. Please try again later.');
        console.error('EmailJS Error:', error);
      });
  });
}