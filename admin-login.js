
const loginForm = document.getElementById("admin-login-form");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("admin-username").value.trim();
    const password = document.getElementById("admin-password").value;

    const message = document.getElementById("login-message");

    // Demo login credentials
    if (username === "admin" && password === "campus123") {

        message.textContent = "Login successful! Opening dashboard...";
        message.style.color = "green";

        setTimeout(function() {
            window.location.href = "index.html#admin-dashboard";
        }, 1000);

    } else {

        message.textContent = "Invalid username or password!";
        message.style.color = "red";

    }
});
