document.addEventListener("DOMContentLoaded", () => {
  // Patient Register
  const patientForm = document.getElementById("patientForm");
  if (patientForm) {
    patientForm.addEventListener("submit", e => {
      e.preventDefault();
      saveUser(
        document.getElementById("patientFirstName").value + " " + document.getElementById("patientLastName").value,
        document.getElementById("patientEmail").value,
        document.getElementById("patientPassword").value,
        "patient"
      );
    });
  }

  // Doctor Register
  const doctorForm = document.getElementById("doctorForm");
  if (doctorForm) {
    doctorForm.addEventListener("submit", e => {
      e.preventDefault();
      saveUser(
        document.getElementById("doctorName").value,
        document.getElementById("doctorEmail").value,
        document.getElementById("doctorPassword").value,
        "doctor"
      );
    });
  }

  // Receptionist Register
  const receptionForm = document.getElementById("receptionForm");
  if (receptionForm) {
    receptionForm.addEventListener("submit", e => {
      e.preventDefault();
      saveUser(
        document.getElementById("receptionName").value,
        document.getElementById("receptionEmail").value,
        document.getElementById("receptionPassword").value,
        "receptionist"
      );
    });
  }
});

// ✅ Store user in one "users" array
function saveUser(fullName, email, password, role) {
  if (!email || !password) {
    alert("❌ Email and Password are required!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Prevent duplicate email for the same role
  if (users.some(u => u.email === email && u.role === role)) {
    alert("⚠ User already exists with this email and role!");
    return;
  }

  users.push({ fullName, email, password, role });
  localStorage.setItem("users", JSON.stringify(users));

  alert(`✅ ${role} registered successfully! Please login.`);
  window.location.href = "login.html";
}
