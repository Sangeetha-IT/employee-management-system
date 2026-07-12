function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "admin123") {

        // Save login status
        sessionStorage.setItem("loggedIn", "true");

        // Open Employee Management System
        window.location.href = "index.html";

    } else {

        document.getElementById("error").innerHTML =
            "Invalid Username or Password";

    }

}