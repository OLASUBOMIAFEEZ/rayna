const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(e) {
  e.preventDefault();

  // Send the form via EmailJS
  emailjs.sendForm(
    "service_tfbugn8",       // Service ID
    "template_bbhnbz5",      // Template ID
    this                     // Form element
  )
  .then(function() {
    alert("Appointment booked successfully!");
    bookingForm.reset();      // Clear the form
  }, function(error) {
    console.error("Failed to send booking:", error);
    alert("Booking failed. Check console for details.");
  });
});
