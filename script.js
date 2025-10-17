// Simple contact form submission alert
const form = document.getElementById('contact-form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page refresh
    alert('Thank you for contacting me! I will get back to you soon.');
    form.reset(); // Clear the form
});
