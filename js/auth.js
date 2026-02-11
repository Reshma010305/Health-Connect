// ===============================
// SWITCH ROLE FORMS
// ===============================
let currentRole = "patient"; // default role

function switchRole(role) {
  currentRole = role; // track the selected role

  // Hide all forms
  document.querySelectorAll(".role-form").forEach(form => form.style.display = "none");

  // Remove active state from all buttons
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  if (role === "patient") {
    document.getElementById("patientForm").style.display = "block";
    document.querySelectorAll(".tab-btn")[0].classList.add("active");
  } else if (role === "doctor") {
    document.getElementById("doctorForm").style.display = "block";
    document.querySelectorAll(".tab-btn")[1].classList.add("active");
  } else if (role === "receptionist") {
    document.getElementById("receptionForm").style.display = "block";
    document.querySelectorAll(".tab-btn")[2].classList.add("active");
  }
}

// ===============================
// HANDLE REGISTRATION
// ===============================
function handleRegister(formId, firstId, lastId, extraFields = []) {
  const form = document.getElementById(formId);
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const first = document.getElementById(firstId).value.trim();
      const last = document.getElementById(lastId).value.trim();
      const fullName =' ${first} ${last}.trim()';

      if (!first || !last) {
        alert("❌ Please fill all required fields");
        return;
      }

      // Create user object
      let user = {
        fullName,
        role: currentRole
      };

      // Add extra fields if any (e.g., email, phone, specialization)
      extraFields.forEach(fieldId => {
        const fieldElement = document.getElementById(fieldId);
        if (fieldElement) {
          user[fieldId] = fieldElement.value.trim();
        }
      });

      // Save user in localStorage
      localStorage.setItem("currentUser", JSON.stringify(user));

      alert('✅ Registration successful! Welcome, ${fullName}');

      // Redirect based on role
      if (currentRole === "doctor") {
        window.location.href = "doctor_dashboard.html";
      } else if (currentRole === "receptionist") {
        window.location.href = "admin_dashboard.html"; // Receptionist goes here
      } else {
        window.location.href = "dashboard.html"; // Patient
      }
    });
  }
}

// ===============================
// HANDLE CONTACT FORM
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  // Patient, Doctor, Receptionist forms
  handleRegister("patientForm", "pFirst", "pLast", ["pEmail", "pPhone", "pPassword"]);
  handleRegister("doctorForm", "dFirst", "dLast", ["dEmail", "dSpecialization", "dPassword"]);
  handleRegister("receptionForm", "rFirst", "rLast", ["rEmail", "rPhone", "rPassword"]);

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const subject = document.getElementById("cSubject").value.trim();
      const message = document.getElementById("cMessage").value.trim();
      const responseBox = document.getElementById("contactResponse");

      if (name && email && subject && message) {
        // Save messages in localStorage
        let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
        messages.push({
          name,
          email,
          subject,
          message,
          date: new Date().toLocaleString()
        });
        localStorage.setItem("contactMessages", JSON.stringify(messages));

        // Show success message
        responseBox.textContent = '✅ Thank you ${name}, your message has been submitted successfully!';
        responseBox.style.color = "green";
        contactForm.reset();
      } else {
        responseBox.textContent = "❌ Please fill all fields.";
        responseBox.style.color = "red";
      }
    });
  }
});