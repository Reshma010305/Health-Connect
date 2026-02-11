const doctors = [
    { name: "ashok",  password: "ashok123",  email: "ashok@gmail.com",  fees: 500 },
    { name: "arun",   password: "arun123",   email: "arun@gmail.com",   fees: 600 },
    { name: "Dinesh", password: "dinesh123", email: "dinesh@gmail.com", fees: 700 },
    { name: "Ganesh", password: "ganesh123", email: "ganesh@gmail.com", fees: 550 },
    { name: "Kumar",  password: "kumar123",  email: "kumar@gmail.com",  fees: 800 },
    { name: "Amit",   password: "amit123",   email: "amit@gmail.com",   fees: 1000 },
    { name: "Abbis",  password: "abbis123",  email: "abbis@gmail.com",  fees: 1500 }
];

function renderTable(data) {
    const tbody = document.querySelector("#doctorTable tbody");
    tbody.innerHTML = "";
    data.forEach(doc => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${doc.name}</td>
            <td>${doc.password}</td>
            <td>${doc.email}</td>
            <td>${doc.fees}</td>
        `;
        tbody.appendChild(row);
    });
}

// Initial render
renderTable(doctors);

function searchDoctor() {
    const query = document.getElementById("searchEmail").value.toLowerCase();
    const filtered = doctors.filter(doc => doc.email.toLowerCase().includes(query));
    renderTable(filtered);
}