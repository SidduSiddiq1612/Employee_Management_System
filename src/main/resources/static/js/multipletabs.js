function initMultipleTabs() {

    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    // 🔒 Safety check
    if (!tabs.length || !contents.length) return;

    // Remove any previously attached listeners (important when reloading page)
    tabs.forEach(tab => {
        tab.replaceWith(tab.cloneNode(true));
    });

    // Re-select tabs after cloning
    const newTabs = document.querySelectorAll(".tab");

    newTabs.forEach(tab => {

        tab.addEventListener("click", function () {

            const targetId = this.getAttribute("data-tab");
            const targetContent = document.getElementById(targetId);

            if (!targetContent) return;

            // Remove active from all tabs
            newTabs.forEach(t => t.classList.remove("active"));

            // Remove active from all contents
            contents.forEach(c => c.classList.remove("active"));

            // Activate selected tab
            this.classList.add("active");

            // Activate selected content
            targetContent.classList.add("active");
        });

    });
}
