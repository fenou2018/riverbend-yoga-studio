// Array of workshop/class objects with schedule details
const studioOfferings = [
  { id: "Gentle Morning Flow", schedule: "Mondays & Wednesdays at 9:00 AM", level: "Beginner Friendly" },
  { id: "Mindful Vinyasa", schedule: "Mondays & Wednesdays at 5:30 PM", level: "All Levels" },
  { id: "Deep Restorative", schedule: "Tuesdays & Thursdays at 6:30 PM", level: "All Levels" },
  { id: "Private One-on-One Session", schedule: "By Appointment", level: "Personalized" },
  { id: "Workshop: Yoga 101 for Beginners", schedule: "First Saturday, 1:00 PM – 2:30 PM", level: "Absolute Beginners" },
  { id: "Workshop: Desk Relief & Posture Reset", schedule: "Second Wednesday, 6:00 PM – 7:15 PM", level: "All Levels" },
  { id: "Workshop: Sunday Restorative & Breathwork", schedule: "Last Sunday, 3:00 PM – 4:30 PM", level: "All Levels" }
];

// Array tracking active validation error IDs
let activeErrors = [];

const registrationForm = document.getElementById("registration-form");
const confirmationBox = document.getElementById("confirmation-message");
const welcomeBanner = document.getElementById("welcome-back-banner");

// Display an error message next to a specific form field
function showFieldError(errorElementId, message) {
  const errorSpan = document.getElementById(errorElementId);
  if (errorSpan) {
    errorSpan.textContent = message;
    errorSpan.style.display = "block";
  }
  activeErrors.push(errorElementId);
}

// Clear all previous validation error messages
function clearFieldErrors() {
  activeErrors = [];
  const errorSpans = document.querySelectorAll(".field-error");
  errorSpans.forEach((span) => {
    span.textContent = "";
    span.style.display = "none";
  });
}

// Validate user inputs and prevent invalid submission while preserving entered values
function validateRegistrationForm() {
  clearFieldErrors();

  const nameValue = document.getElementById("full-name").value.trim();
  const emailValue = document.getElementById("email-address").value.trim();
  const interestValue = document.getElementById("interest-select").value;
  const experienceChecked = document.querySelector('input[name="experience_level"]:checked');
  const contactChecked = document.querySelector('input[name="contact_method"]:checked');
  const messageValue = document.getElementById("student-message").value.trim();

  // Check 1: Full Name must be at least 2 characters
  if (nameValue.length < 2) {
    showFieldError("name-error", "Please enter your full name (at least 2 characters).");
  }

  // Check 2: Email Address must follow a valid email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailValue)) {
    showFieldError("email-error", "Please enter a valid email address (for example, name@example.com).");
  }

  // Check 3: Class or Workshop selection is required
  if (interestValue === "") {
    showFieldError("interest-error", "Please select a class or workshop from the dropdown list.");
  }

  // Check 4: Experience level and contact method radio buttons
  if (!experienceChecked) {
    showFieldError("experience-error", "Please select your current yoga experience level.");
  }
  if (!contactChecked) {
    showFieldError("contact-error", "Please choose how you prefer to be contacted.");
  }

  // Check 5: Message must contain at least 10 characters
  if (messageValue.length < 10) {
    showFieldError("message-error", "Please enter a brief message or note (at least 10 characters).");
  }

  return activeErrors.length === 0;
}

// Save visitor profile object to localStorage
function saveVisitorToStorage(visitorProfile) {
  localStorage.setItem("riverbendVisitorProfile", JSON.stringify(visitorProfile));
}

// Load saved visitor data when the page opens or reloads
function loadSavedVisitor() {
  const rawData = localStorage.getItem("riverbendVisitorProfile");
  if (!rawData) return;

  const savedProfile = JSON.parse(rawData);
  document.getElementById("full-name").value = savedProfile.name || "";
  document.getElementById("email-address").value = savedProfile.email || "";
  if (savedProfile.interest) {
    document.getElementById("interest-select").value = savedProfile.interest;
  }

  welcomeBanner.style.display = "block";
  welcomeBanner.innerHTML = `<strong>Welcome back, ${savedProfile.name}!</strong> Your saved contact details and previous class selection (<em>${savedProfile.interest}</em>) have been restored automatically.`;
}

// Render dynamic confirmation banner using matched offering object
function displayConfirmation(visitorProfile) {
  const matchedOffering = studioOfferings.find((item) => item.id === visitorProfile.interest);
  const scheduleNote = matchedOffering ? ` (${matchedOffering.schedule})` : "";

  confirmationBox.style.display = "block";
  confirmationBox.innerHTML = `
    <h3 style="color: #FAF8F5; margin-top: 0;">Thank you, ${visitorProfile.name}! Your request is confirmed.</h3>
    <p style="margin-bottom: 0;">We saved your inquiry for <strong>${visitorProfile.interest}</strong>${scheduleNote} and will reach out via <strong>${visitorProfile.contactMethod}</strong> (${visitorProfile.email}) within one business day.</p>
  `;
}

// Handle form submission
function handleFormSubmit(event) {
  event.preventDefault();
  confirmationBox.style.display = "none";

  if (!validateRegistrationForm()) {
    return;
  }

  // Object storing validated visitor submission details
  const visitorProfile = {
    name: document.getElementById("full-name").value.trim(),
    email: document.getElementById("email-address").value.trim(),
    phone: document.getElementById("phone-number").value.trim(),
    interest: document.getElementById("interest-select").value,
    experience: document.querySelector('input[name="experience_level"]:checked').value,
    contactMethod: document.querySelector('input[name="contact_method"]:checked').value,
    message: document.getElementById("student-message").value.trim()
  };

  saveVisitorToStorage(visitorProfile);
  displayConfirmation(visitorProfile);
}

// Initialize listeners on page load
window.addEventListener("DOMContentLoaded", loadSavedVisitor);
registrationForm.addEventListener("submit", handleFormSubmit);
