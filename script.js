/* ---------- SLIDER CODE ---------- */

let slide = document.getElementById("slide");

if (slide) {
    let images = [
        "images/slide1.jpg",
        "images/slide2.jpg",
        "images/slide3.jpg"
    ];

    let index = 0;

    setInterval(() => {
        index = (index + 1) % images.length;
        slide.src = images[index];
    }, 3000);
}

/* ---------- FACULTY CRUD ---------- */

let table = document.getElementById("facultyTable");
let facultyForm = document.getElementById("facultyForm");

function openForm() {
    if (facultyForm) {
        facultyForm.style.display = "block";
    }
}

function addFaculty() {

    if (!table) {
        alert("Faculty table not found!");
        return;
    }

    let name = document.getElementById("name");
    let designation = document.getElementById("designation");
    let qualification = document.getElementById("qualification");
    let photoInput = document.getElementById("photo");

    if (!name || !designation || !qualification || !photoInput) return;

    if (
        name.value === "" ||
        designation.value === "" ||
        qualification.value === "" ||
        !photoInput.files[0]
    ) {
        alert("Please fill all fields");
        return;
    }

    let imgURL = URL.createObjectURL(photoInput.files[0]);
    let row = table.insertRow(-1);

    row.innerHTML = `
        <td><img src="${imgURL}" class="faculty-photo"></td>
        <td>${name.value}</td>
        <td>${designation.value}</td>
        <td>${qualification.value}</td>
        <td>
            <button onclick="editRow(this)">Update</button>
            <button onclick="deleteRow(this)">Delete</button>
        </td>
    `;

    if (facultyForm) facultyForm.style.display = "none";

    name.value = "";
    designation.value = "";
    qualification.value = "";
    photoInput.value = "";
}

function deleteRow(btn) {
    btn.closest("tr").remove();
}

function editRow(btn) {
    let row = btn.closest("tr");

    let name = document.getElementById("name");
    let designation = document.getElementById("designation");
    let qualification = document.getElementById("qualification");

    if (!name || !designation || !qualification) return;

    name.value = row.cells[1].innerText;
    designation.value = row.cells[2].innerText;
    qualification.value = row.cells[3].innerText;

    row.remove();
    openForm();
}

/* ---------- ADMIN LOGIN ---------- */

function login() {
    let user = document.getElementById("username");
    let pass = document.getElementById("password");

    if (!user || !pass) return;

    if (user.value === "admin" && pass.value === "zoology123") {
        alert("Login Successful");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Username or Password");
    }
}
