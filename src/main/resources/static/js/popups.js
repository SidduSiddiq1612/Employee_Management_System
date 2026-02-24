function initPopupsPage() {

    const buttons = document.querySelectorAll(".popup-btn");
    const overlay = document.getElementById("popupOverlay");
    const popupTitle = document.getElementById("popupTitle");
    const popupBody = document.getElementById("popupBody");
    const popupClose = document.getElementById("popupClose");
    const popupCloseBtn = document.getElementById("popupCloseBtn");

    if (!buttons.length) return;

    buttons.forEach(btn => {

        btn.addEventListener("click", function () {

            const type = btn.dataset.type;

            /* ================= POPUP ONE ================= */
            if (type === "one") {
                window.open(
                    "https://www.google.com",
                    "googlePopup",
                    "width=300,height=300,left=200,top=100"
                );
                return;
            }

            /* ================= POPUP TWO ================= */
            if (type === "two") {
                window.open(
                    "https://www.tutorialspoint.com/",
                    "tutorialspointPopup",
                    "width=300,height=300"
                );
                return;
            }

            /* ================= POPUP THREE ================= */
            if (type === "three") {
                window.open(
                    "https://www.tutorialsteacher.com/",
                    "tutorialsteacherPopup",
                    "width=300,height=300"
                );
                return;
            }

            /* ================= POPUP DUPLICATE (🔥 FIX ADDED) ================= */
            if (type === "duplicate") {
                 window.open(
                    "https://www.javatpoint.com/java-tutorial",
                    "tutorialsteacherPopup",
                    "width=300,height=300"
                );
                return;
                
            }

            /* ================= DUPLICATE TAB ================= */
            if (type === "tab") {
                window.open("layout.html#popups", "_blank");
                return;
            }

            /* ================= IN WINDOW POPUP ================= */
            if (type === "window") {
                popupTitle.textContent = "Popup One";
                popupBody.innerHTML = `
                    <strong>Popup One body..</strong><br><br>
                    Cras mattis consectetur purus sit amet fermentum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                `;

                overlay.style.display = "flex";
                return;
            }

            /* ================= ALERT ================= */
            if (btn.classList.contains("alert-btn")) {
                alert("This is Alert Box");
                return;
            }

            /* ================= CONFIRM ================= */
            if (btn.classList.contains("confirm-btn")) {
                confirm("This is Confirm Box");
                return;
            }

            /* ================= PROMPT ================= */
            if (btn.classList.contains("prompt-btn")) {
                prompt("This is Prompt Box");
                return;
            }

        });
    });

    /* ================= CLOSE POPUP ================= */
    popupClose.addEventListener("click", () => {
        overlay.style.display = "none";
    });

    popupCloseBtn.addEventListener("click", () => {
        overlay.style.display = "none";
    });

}
