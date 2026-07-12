const API = "http://localhost:8081/api/employees";

let currentEmployeeId = null;
let editModal = null;

// Check Login
if (sessionStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

// Logout
function logout() {
    sessionStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

// When page loads
window.onload = function () {

    loadEmployees();

    const modalElement = document.getElementById("editModal");

    if (modalElement) {
        editModal = new bootstrap.Modal(modalElement);
    }

};

// Load Employees
function loadEmployees() {

    fetch(API)
        .then(response => response.json())
        .then(data => {

            let rows = "";

            let totalSalary = 0;
            let departments = new Set();

            data.forEach(emp => {

                totalSalary += Number(emp.salary);
                departments.add(emp.department);

                rows += `
                <tr>
                    <td>${emp.id}</td>
                    <td>${emp.firstName} ${emp.lastName}</td>
                    <td>${emp.email}</td>
                    <td>${emp.department}</td>
                    <td>${emp.designation}</td>
                    <td>Rs. ${emp.salary}</td>
                    <td>
                        <button class="btn btn-primary btn-sm"
                            onclick="editEmployee(${emp.id})">
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteEmployee(${emp.id})">
                            Delete
                        </button>
                    </td>
                </tr>
                `;

            });

            document.getElementById("employeeTable").innerHTML = rows;

            if(document.getElementById("totalEmployees")){
                document.getElementById("totalEmployees").innerText = data.length;
            }

            if(document.getElementById("totalDepartments")){
                document.getElementById("totalDepartments").innerText = departments.size;
            }

            if(document.getElementById("totalSalary")){
                document.getElementById("totalSalary").innerText =
                    "Rs. " + totalSalary.toLocaleString();
            }

        });

}

// Add Employee
function addEmployee() {

    const employee = {

        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value,
        salary: Number(document.getElementById("salary").value)

    };

    fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employee)

    })
    .then(() => {

        alert("Employee Added Successfully");

        document.getElementById("firstName").value = "";
        document.getElementById("lastName").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("department").value = "";
        document.getElementById("designation").value = "";
        document.getElementById("salary").value = "";

        loadEmployees();

    });

}
// Delete Employee
function deleteEmployee(id) {

    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    fetch(API + "/" + id, {
        method: "DELETE"
    })
    .then(() => {
        alert("Employee Deleted Successfully");
        loadEmployees();
    });

}

// Edit Employee
function editEmployee(id) {

    fetch(API + "/" + id)
        .then(response => response.json())
        .then(emp => {

            currentEmployeeId = id;

            document.getElementById("editId").value = emp.id;
            document.getElementById("editFirstName").value = emp.firstName;
            document.getElementById("editLastName").value = emp.lastName;
            document.getElementById("editEmail").value = emp.email;
            document.getElementById("editPhone").value = emp.phone;
            document.getElementById("editDepartment").value = emp.department;
            document.getElementById("editDesignation").value = emp.designation;
            document.getElementById("editSalary").value = emp.salary;

            if (editModal) {
                editModal.show();
            }

        });

}

// Update Employee
function updateEmployee() {

    const employee = {

        firstName: document.getElementById("editFirstName").value,
        lastName: document.getElementById("editLastName").value,
        email: document.getElementById("editEmail").value,
        phone: document.getElementById("editPhone").value,
        department: document.getElementById("editDepartment").value,
        designation: document.getElementById("editDesignation").value,
        salary: Number(document.getElementById("editSalary").value)

    };

    fetch(API + "/" + currentEmployeeId, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employee)

    })
    .then(() => {

        if (editModal) {
            editModal.hide();
        }

        alert("Employee Updated Successfully");

        loadEmployees();

    });

}

// Search Employee
function searchEmployee() {

    const input = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#employeeTable tr");

    rows.forEach(row => {

        const nameCell = row.cells[1];

        if (!nameCell) return;

        const name = nameCell.innerText.toLowerCase();

        row.style.display = name.includes(input) ? "" : "none";

    });

}