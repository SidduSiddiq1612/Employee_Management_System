function initLinksPage() {

    const tabs = document.querySelectorAll(".links-tab");
    const contents = document.querySelectorAll(".tab-content");

    if (!tabs.length) return;

    tabs.forEach(tab => {

        tab.addEventListener("click", function () {

            const target = tab.dataset.tab;

            // Remove active from all tabs
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // Hide all content
            contents.forEach(c => c.classList.remove("active"));

            // Show selected
            const selected = document.getElementById(target);
            if (selected) {
                selected.classList.add("active");
            }

        });

    });

}
