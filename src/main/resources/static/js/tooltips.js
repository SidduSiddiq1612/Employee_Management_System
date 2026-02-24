function initTooltipsPage() {

    const btn = document.getElementById("tooltipBtn");
    const tip = document.getElementById("tooltipBox");

    if (!btn || !tip) return;

    let clicked = false;

    btn.addEventListener("mouseenter", () => {
        if (!clicked) {
            tip.classList.add("show");
        }
    });

    btn.addEventListener("mouseleave", () => {
        if (!clicked) {
            tip.classList.remove("show");
        }
    });

    btn.addEventListener("click", () => {
        clicked = true;
        tip.innerHTML = "Thank you for being here!";
        tip.classList.add("show");
    });
}
