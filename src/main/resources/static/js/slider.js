function initSliderPage() {

    const slider = document.getElementById("sliderRange");
    const valueText = document.getElementById("sliderValue");

    if (!slider) return;

    // Update value when sliding
    slider.addEventListener("input", function () {
        valueText.textContent = this.value;
    });
}
