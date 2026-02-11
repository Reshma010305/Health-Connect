function switchLogin(role) {
  // Hide all forms
  document.querySelectorAll(".login-form").forEach(f => f.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));

  if (role === "patient") {
    document.getElementById("patientLogin").classList.add("active");
    document.querySelectorAll(".tab-btn")[0].classList.add("active");
  } else if (role === "doctor") {
    document.getElementById("doctorLogin").classList.add("active");
    document.querySelectorAll(".tab-btn")[1].classList.add("active");
  } else {
    document.getElementById("receptionLogin").classList.add("active");
    document.querySelectorAll(".tab-btn")[2].classList.add("active");
  }
}


// Handle login
function handleLogin(formId, emailId, passwordId, role) {
  const form = document.getElementById(formId);
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const email = document.getElementById(emailId).value.trim();
      const password = document.getElementById(passwordId).value.trim();
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find(u => u.email === email && u.password === password && u.role === role);

      if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert(`✅ Welcome back ${user.fullName}`);

    // Redirect based on role
    if (user.role === "doctor") {
        window.location.href = "doctor_dashboard.html";
    } else {
        window.location.href = "dashboard.html"; // for patients or other roles
    }

} else {
    alert("❌ Invalid credentials or role.");
}

    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  handleLogin("patientLogin", "lpEmail", "lpPassword", "patient");
  handleLogin("doctorLogin", "ldEmail", "ldPassword", "doctor");
  handleLogin("receptionLogin", "lrEmail", "lrPassword", "receptionist");
});
