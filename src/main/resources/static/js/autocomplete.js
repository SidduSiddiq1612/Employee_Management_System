function initAutocompletePage() {

    const tabs = document.querySelectorAll(".autocomplete-tab");

    tabs.forEach(tab => {

        tab.addEventListener("click", function () {

            tabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

        });

    });

}
