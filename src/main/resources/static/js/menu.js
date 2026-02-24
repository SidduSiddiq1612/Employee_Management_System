function initMenuPage() {

    let currentMode = "single";

    const tabs = document.querySelectorAll(".tab");
    const menuButtons = document.querySelectorAll(".menu-btn");
    const subMenuDiv = document.getElementById("subMenu");
    const content = document.getElementById("contentText");

    const subMenus = {
        "Testing": ["Selenium", "Manual Testing", "DB Testing", "Unit Testing"],
        "Java": ["Adv Java", "Core Java", "Spring", "Hibernate"],
        ".Net": ["C#", "ASP.NET", "ADO.NET", "MVC"],
        "Database": ["SQL", "My SQL", "Oracle", "H2"]
    };

    /* TAB SWITCH */
    tabs.forEach(tab => {
        tab.addEventListener("click", function () {

            tabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            currentMode = this.getAttribute("data-mode");

            subMenuDiv.classList.add("hidden");
            content.classList.add("hidden");
            content.innerText = "";
        });
    });

    /* MAIN MENU CLICK + HOVER */
    menuButtons.forEach(btn => {

        const menuName = btn.getAttribute("data-menu");

        /* SINGLE MODE CLICK */
        btn.addEventListener("click", function () {
            if (currentMode !== "single") return;

            content.innerText =
                "You Have Selected " + menuName + " Menu Option.";
            content.classList.remove("hidden");
        });

        /* SUB MODE HOVER */
        btn.addEventListener("mouseover", function () {
            if (currentMode !== "sub") return;

            subMenuDiv.innerHTML = "";
            content.classList.add("hidden");
            content.innerText = "";

            subMenus[menuName].forEach(item => {

                const div = document.createElement("div");
                div.className = "submenu-btn";
                div.innerText = item;

                div.onclick = function () {
                    content.innerText =
                        "You Have Selected " + item + " Menu Option.";
                    content.classList.remove("hidden");
                };

                subMenuDiv.appendChild(div);
            });

            subMenuDiv.classList.remove("hidden");
        });

    });
}
