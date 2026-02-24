const form = document.getElementById("adminForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const errorBox = document.getElementById("errorBox");
const errorMessage = document.getElementById("errorMessage");

function hideToast() {
    toast.style.display = "none";
}

function hideError() {
    errorBox.style.display = "none";
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;

    // Reset everything
    emailError.style.display = "none";
    passwordError.style.display = "none";
    toast.style.display = "none";
    errorBox.style.display = "none";

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Empty validation
    if (emailValue === "") {
        emailError.style.display = "block";
        valid = false;
    }

    if (passwordValue === "") {
        passwordError.style.display = "block";
        valid = false;
    }

    if (!valid) {
        toastMessage.innerText = "⚠️ Please fill all the required field";
        toast.style.display = "block";
        setTimeout(hideToast, 4000);
        return;
    }

    // Invalid credentials
    if (
        emailValue !== "admin@jala.com" ||
        passwordValue !== "admin123"
    ) {
        errorMessage.innerText = "Invalid Email and Password.";
        errorBox.style.display = "block";
        return;
    }

    // Success
    window.location.href = "layout.html";
});
