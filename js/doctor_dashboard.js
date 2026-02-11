function showSection(section) {
  document.querySelectorAll(".content-section").forEach(sec => sec.style.display = "none");
  document.getElementById(section).style.display = "block";

  document.querySelectorAll(".sidebar ul li").forEach(li => li.classList.remove("active"));
  const menuItems = { home:0, appointments:1 };
  document.querySelectorAll(".sidebar ul li")[menuItems[section]].classList.add("active");

  if (section === "appointments") loadAppointments();
}

document.addEventListener("DOMContentLoaded", () => {
  const doctorName = localStorage.getItem("doctorName") || "Doctor";
  document.getElementById("doctorName").textContent = doctorName;

  // ✅ Show home first
  showSection("home");
});

function loadAppointments() {
  const allAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
  const doctorName = localStorage.getItem("doctorName");

  const myAppointments = allAppointments.filter(app => app.doctor === doctorName);

  const body = document.getElementById("appointmentBody");
  body.innerHTML = "";

  if (myAppointments.length === 0) {
    body.innerHTML = `<tr><td colspan="3">No appointments yet.</td></tr>`;
  } else {
    myAppointments.forEach(app => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${app.patient || "Unknown"}</td>
        <td>${app.date}</td>
        <td>${app.time}</td>
      `;
      body.appendChild(row);
    });
  }
}

function logout() {
  localStorage.removeItem("doctorName");
}
