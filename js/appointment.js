// Appointment booking
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    let history = JSON.parse(localStorage.getItem("appointments")) || [];
    history.push({ doctor, date, time });
    localStorage.setItem("appointments", JSON.stringify(history));

    alert(`✅ Appointment booked with ${doctor} on ${date} at ${time}`);
    window.location.href = "history.html";
  });
}

// Appointment history
const historyList = document.getElementById("historyList");
if (historyList) {
  const history = JSON.parse(localStorage.getItem("appointments")) || [];
  if (history.length === 0) {
    historyList.innerHTML = "<p>No appointments yet.</p>";
  } else {
    history.forEach(app => {
      const div = document.createElement("div");
      div.className = "history-card";
      div.innerHTML = `<b>Doctor:</b> ${app.doctor}<br>
                       <b>Date:</b> ${app.date}<br>
                       <b>Time:</b> ${app.time}`;
      historyList.appendChild(div);
    });
  }
}
