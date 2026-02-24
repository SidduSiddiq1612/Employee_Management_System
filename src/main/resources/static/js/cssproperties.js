function initCssPropertiesPage() {

    const tabs = document.querySelectorAll(".css-tab");
    const sections = document.querySelectorAll(".tab-section");

    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener("click", function () {

            const target = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            sections.forEach(sec => sec.classList.remove("active"));

            const selected = document.getElementById(target);
            if (selected) selected.classList.add("active");
        });
    });

    // Alert close
    document.addEventListener("click", function(e) {
        if (e.target.classList.contains("close-alert")) {
            e.target.parentElement.remove();
        }
    });

}
