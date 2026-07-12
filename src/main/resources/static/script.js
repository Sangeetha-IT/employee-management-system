const API = "http://localhost:8081/api/employees";

let editId = null;

loadEmployees();

// Load Employees
function loadEmployees() {

    fetch(API)
        .then(res => res.json())
        .then(data => {

            let rows = "";

            data.forEach(emp => {

                rows += `
                <tr>
                    <td>${emp.id}</td>
                    <td>${emp.firstName} ${emp.lastName}</td>
                    <td>${emp.email}</td>
                    <td>${emp.department}</td>
                    <td>${emp.designation}</td>
                    <td>${emp.salary}</td>
                    <td>
                        <button onclick="editEmployee(${emp.id})">Edit</button>
                        <button onclick="deleteEmployee(${emp.id})">Delete</button>
                    </td>
                </tr>
                `;

            });

            document.getElementById("employeeTable").innerHTML = rows;

        });

}

// Add / Update Employee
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

    // Validation
    if (
        employee.firstName === "" ||
        employee.lastName === "" ||
        employee.email === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }

    let url = API;
    let method = "POST";

    if (editId != null) {
        url = API + "/" + editId;
        method = "PUT";
    }

    fetch(url, {

        method: method,

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employee)

    })

    .then(() => {

        alert(editId == null ? "Employee Added Successfully" : "Employee Updated Successfully");

        clearForm();

        editId = null;

        loadEmployees();

    });

}

// Delete Employee
function deleteEmployee(id) {

    if (confirm("Are you sure you want to delete this employee?")) {

        fetch(API + "/" + id, {

            method: "DELETE"

        })

        .then(() => {

            alert("Employee Deleted Successfully");

            loadEmployees();

        });

    }

}

// Edit Employee
function editEmployee(id) {

    fetch(API + "/" + id)
        .then(res => res.json())
        .then(emp => {

            editId = emp.id;

            document.getElementById("firstName").value = emp.firstName;
            document.getElementById("lastName").value = emp.lastName;
            document.getElementById("email").value = emp.email;
            document.getElementById("phone").value = emp.phone;
            document.getElementById("department").value = emp.department;
            document.getElementById("designation").value = emp.designation;
            document.getElementById("salary").value = emp.salary;

        });

}

// Search Employee
function searchEmployee() {

    let input = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#employeeTable tr");

    rows.forEach(row => {

        let name = row.cells[1].innerText.toLowerCase();

        if (name.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

}

// Clear Form
function clearForm() {

    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("department").value = "";
    document.getElementById("designation").value = "";
    document.getElementById("salary").value = "";

}