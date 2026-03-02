// Page Navigation
function showPage(pageId) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    setTimeout(() => {
        document.getElementById(pageId).classList.add("active");
    }, 50);
}
const form = document.getElementById("patientForm");
const table = document.getElementById("patientTable");
const totalPatients = document.getElementById("totalPatients");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");

// Load patients from localStorage
let patients = JSON.parse(localStorage.getItem("patients")) || [];

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem("patients", JSON.stringify(patients));
}

// Show message
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
    setTimeout(() => message.textContent = "", 3000);
}

// Update dashboard
function updateDashboard() {
    totalPatients.textContent = patients.length;
}

// Display patients
function displayPatients(filteredPatients = patients) {
    table.innerHTML = "";

    filteredPatients.forEach((patient, index) => {
        const row = `
            <tr>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.disease}</td>
                <td>${patient.contact}</td>
                <td>${patient.appointmentDate}</td>
                <td>${patient.doctor}</td>
                <td>
                    <button class="delete-btn" onclick="deletePatient(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });

    updateDashboard();
}

// Add patient
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const gender = document.getElementById("gender").value;
    const disease = document.getElementById("disease").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const appointmentDate = document.getElementById("appointmentDate").value;
    const doctor = document.getElementById("doctor").value.trim();

    // Validation
    if (!/^[0-9]{10}$/.test(contact)) {
        showMessage("Contact must be 10 digits!", "error");
        return;
    }

    const patient = {
        name, age, gender, disease, contact,
        appointmentDate, doctor
    };

    patients.push(patient);
    saveToLocalStorage();
    displayPatients();
    form.reset();

    showMessage("Patient added successfully!", "success");
});

// Delete patient
function deletePatient(index) {
    patients.splice(index, 1);
    saveToLocalStorage();
    displayPatients();
    showMessage("Patient deleted!", "success");
}

// Search
searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();
    const filtered = patients.filter(p =>
        p.name.toLowerCase().includes(searchText)
    );
    displayPatients(filtered);
});

// Initial load
displayPatients();
