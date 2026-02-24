const errorBox = document.getElementById("errorBox");

function hideError() {
    errorBox.style.display = "none";
}

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (email === "" || pass === "") {
        showError("Email and Password are required");
        return;
    }

    if (email === "training@jalaacademy.com" && pass === "jobprogram") {

        // ✅ SET LOGIN FLAG
        localStorage.setItem("isLoggedIn", "true");

        // ✅ Redirect to dashboard
        window.location.href = "layout.html";

    } else {
        showError("Invalid Email address or Password");
    }
});

function showError(message) {
    document.querySelector(".error-text-container b").innerText = message;
    errorBox.style.display = "flex";

    setTimeout(hideError, 4000);
}
