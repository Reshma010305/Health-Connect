// =============================
// Switch Sections
// =============================
function showSection(section) {
  // Hide all content sections
  document.querySelectorAll(".content-section").forEach(sec => sec.style.display = "none");
  // Show selected
  document.getElementById(section).style.display = "block";

  // Highlight sidebar
  document.querySelectorAll(".sidebar ul li").forEach(li => li.classList.remove("active"));
  const menuItems = { home: 0, appointment: 1, history: 2 };
  document.querySelectorAll(".sidebar ul li")[menuItems[section]].classList.add("active");

  // If history tab selected → load history
  if (section === "history") loadHistory();
}

// =============================
// Load Username
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username") || "User";
  document.getElementById("username").textContent = username;

  // Load history once at start
  loadHistory();
});

// =============================
// Load Appointment History
// =============================
function loadHistory() {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  const now = new Date();

  // Keep only future appointments
  appointments = appointments.filter(appt => {
    const apptDateTime = new Date(`${appt.date}T${appt.time}`);
    return apptDateTime >= now;
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));

  const historyBody = document.getElementById("historyBody");
  historyBody.innerHTML = "";

  if (appointments.length === 0) {
    historyBody.innerHTML = `<tr><td colspan="5">No upcoming appointments.</td></tr>`;
  } else {
    appointments.forEach((app, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${app.doctor}</td>
        <td>${app.fees}</td>
        <td>${app.date}</td>
        <td>${app.time}</td>
        <td><button class="delete-btn" onclick="deleteAppointment(${index})">❌ Delete</button></td>
      `;
      historyBody.appendChild(row);
    });
  }
}

function deleteAppointment(index) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  if (confirm("Are you sure you want to delete this appointment?")) {
    appointments.splice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    loadHistory();
  }
}

// =============================
// Handle Appointment Booking
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const appointmentForm = document.getElementById("appointmentForm");
  if (appointmentForm) {
    appointmentForm.addEventListener("submit", e => {
      e.preventDefault();
      const doctor = document.getElementById("doctor").value;
      const fees = document.getElementById("fees").value;
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;

      let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
      appointments.push({ doctor, fees, date, time });
      localStorage.setItem("appointments", JSON.stringify(appointments));

      alert(`✅ Appointment booked with ${doctor} on ${date} at ${time}`);
      showSection("history"); // go to history after booking
    });
  }
});

// =============================
// Logout
// =============================
function logout() {
  localStorage.removeItem("username");
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
