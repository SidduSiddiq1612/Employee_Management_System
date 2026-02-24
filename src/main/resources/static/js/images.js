function initImagesPage() {

    const imageGrid = document.getElementById("imageGrid");
    const fileInput = document.getElementById("fileInput");
    const fileNameText = document.getElementById("fileNameText");
    const uploadBtn = document.getElementById("uploadBtn");
    const deleteToast = document.getElementById("deleteToast");
    const fileNameInput = document.getElementById("fileName");

    if (!imageGrid) return;

    /* ================= CLEAR GRID (PREVENT DUPLICATE LOAD) ================= */
    imageGrid.innerHTML = "";

    /* ================= SHOW SELECTED FILE NAME ================= */
    fileInput.addEventListener("change", () => {
        fileNameText.textContent = fileInput.files.length
            ? fileInput.files[0].name
            : "No file chosen";
    });

    /* ================= DEFAULT IMAGES ================= */
    const defaultImages = [
        "hero.jpg",
        "screenshot (426).png",
        "img-20260130-wa0003.jpg",
        "api's participation.jpg"
    ];

    defaultImages.forEach(name => {
        addImage(name, name);
    });

    /* ================= UPLOAD IMAGE ================= */
    uploadBtn.addEventListener("click", function () {

        const customName = fileNameInput.value.trim();

        if (!fileInput.files.length || customName === "") {
            alert("Please select file and enter file name");
            return;
        }

        const file = fileInput.files[0];
        const extension = file.name.substring(file.name.lastIndexOf("."));
        const finalName = customName + extension;

        const reader = new FileReader();

        reader.onload = function (e) {
            addImage(finalName, e.target.result);
            showToast("File uploaded successfully.");
        };

        reader.readAsDataURL(file);

        /* RESET */
        fileInput.value = "";
        fileNameText.textContent = "No file chosen";
        fileNameInput.value = "";
    });

    /* ================= ADD IMAGE FUNCTION ================= */
    function addImage(name, src) {

        const card = document.createElement("div");
        card.className = "image-card";

        card.innerHTML = `
            <div class="image-header">
                <span class="image-title">${name}</span>
                <span class="delete-btn">✖</span>
            </div>

            <img src="${src}" alt="${name}">

            <div class="image-link">
                <a href="${src}" target="_blank">${name}</a>
            </div>
        `;

        /* DELETE IMAGE */
        card.querySelector(".delete-btn").addEventListener("click", () => {
            card.remove();
            showToast("File deleted successfully.");
        });

        imageGrid.appendChild(card);
    }

    /* ================= COMMON TOAST FUNCTION ================= */
    function showToast(message) {

        if (!deleteToast) return;

        deleteToast.textContent = "✔ " + message;
        deleteToast.classList.add("show");

        setTimeout(() => {
            deleteToast.classList.remove("show");
        }, 3000);
    }
}
