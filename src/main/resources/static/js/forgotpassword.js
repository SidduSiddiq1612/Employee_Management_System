function showToast(title, message) {
    document.getElementById("toastTitle").innerText = title;
    document.getElementById("toastMsg").innerText = message;
    document.getElementById("toast").style.display = "flex";

    setTimeout(hideToast, 4000);
}

function hideToast() {
    document.getElementById("toast").style.display = "none";
}

function submitEmail() {
    const email = document.getElementById("email").value.trim();
    const errorText = document.getElementById("errorText");

    errorText.innerText = "";

    if (email === "") {
        errorText.innerText = "Please enter email.";
        showToast("Error!", "Please enter email.");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorText.innerText = "Please enter valid email.";
        showToast("Error!", "Please enter valid email.");
        return;
    }

    if (email !== "training@jalaacademy.com") {
        showToast("Error!", "Your email address not exist.");
        return;
    }

    // simulate email failure
    showToast("Error!", "Oops! Something went wrong email sending fail.");
}
