/* ================= LOGIN PROTECTION ================= */
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}


/* ================= BUILD LAYOUT ================= */
const app = document.getElementById("app");
const DEFAULT_LAYOUT_TITLE = "Magnus Dashboard";

const PAGE_TITLE_MAP = {
    "Pages/home.html": "Home",
    "Pages/Employee/employeecreate.html": "Create Employee",
    "Pages/Employee/employeesearch.html": "Search Employee",
    "Pages/multipletabs.html": "Multiple Tabs",
    "Pages/menu.html": "Menu",
    "Pages/autocomplete.html": "Autocomplete",
    "Pages/collapsiblecontent.html": "Collapsible Content",
    "Pages/images.html": "Images",
    "Pages/slider.html": "Slider",
    "Pages/tooltips.html": "Tooltips",
    "Pages/popups.html": "Popups",
    "Pages/links.html": "Links",
    "Pages/cssproperties.html": "CSS Properties",
    "Pages/iframes.html": "Iframes"
};

app.innerHTML = `
<div class="header">
    <div class="header-title">Magnus</div>

    <a href="#" class="logout" id="logoutBtn">
        <i class="fa-solid fa-arrow-right-from-bracket"></i> Logout
    </a>
</div>

<div class="page">

    <aside class="sidebar">

        <div class="profile">
            <i class="fa-solid fa-circle-user"></i>
            <div>
                <strong>Guest User</strong><br>
                <small>User</small>
            </div>
        </div>

        <div class="menu">

            <!-- HOME -->
            <div class="menu-item" data-page="Pages/home.html">
                <span><i class="fa-solid fa-house"></i> Home</span>
            </div>

            <!-- EMPLOYEE -->
            <div class="menu-item toggle" data-toggle="employeeMenu">
                <span><i class="fa-solid fa-users"></i> Employee</span>
                <i class="fa-solid fa-chevron-left arrow"></i>
            </div>

            <div id="employeeMenu" class="submenu">
                <a href="#" data-page="Pages/Employee/employeecreate.html">
                    <i class="fa-solid fa-pen-to-square"></i> Create
                </a>
                <a href="#" data-page="Pages/Employee/employeesearch.html">
                    <i class="fa-solid fa-magnifying-glass"></i> Search
                </a>
            </div>

            <!-- MORE -->
            <div class="menu-item toggle" data-toggle="moreMenu">
                <span><i class="fa-solid fa-bars"></i> More</span>
                <i class="fa-solid fa-chevron-left arrow"></i>
            </div>

            <div id="moreMenu" class="submenu">
                <a href="#" data-page="Pages/multipletabs.html"><i class="fa-regular fa-thumbs-up"></i> Multiple Tabs</a>
                <a href="#" data-page="Pages/menu.html"><i class="fa-regular fa-thumbs-up"></i> Menu</a>
                <a href="#" data-page="Pages/autocomplete.html"><i class="fa-regular fa-thumbs-up"></i> Autocomplete</a>
                <a href="#" data-page="Pages/collapsiblecontent.html"><i class="fa-regular fa-thumbs-up"></i> Collapsible</a>
                <a href="#" data-page="Pages/images.html"><i class="fa-regular fa-thumbs-up"></i> Images</a>
                <a href="#" data-page="Pages/slider.html"><i class="fa-regular fa-thumbs-up"></i> Slider</a>
                <a href="#" data-page="Pages/tooltips.html"><i class="fa-regular fa-thumbs-up"></i> Tooltips</a>
                <a href="#" data-page="Pages/popups.html"><i class="fa-regular fa-thumbs-up"></i> Popups</a>
                <a href="#" data-page="Pages/links.html"><i class="fa-regular fa-thumbs-up"></i> Links</a>
                <a href="#" data-page="Pages/cssproperties.html"><i class="fa-regular fa-thumbs-up"></i> CSS Properties</a>
                <a href="#" data-page="Pages/iframes.html"><i class="fa-regular fa-thumbs-up"></i> iFrames</a>
            </div>

            <!-- SETTINGS -->
            <div class="menu-item toggle" data-toggle="settingsMenu">
                <span><i class="fa-solid fa-gear"></i> Settings</span>
                <i class="fa-solid fa-chevron-left arrow"></i>
            </div>

            <div id="settingsMenu" class="submenu"></div>

        </div>
    </aside>

    <div class="main">
        <main class="content" id="content-area"></main>

        <footer class="footer">
            Copyright © 2026
            <a href="https://jalatechnologies.com/" target="_blank">
                JALA Technologies
            </a>. All rights reserved.
        </footer>
    </div>

</div>
`;


/* ================= PAGE LOADER ================= */
function loadPage(page) {

    const content = document.getElementById("content-area");

    fetch(page)
        .then(res => {
            if (!res.ok) {
                throw new Error("Page not found");
            }
            return res.text();
        })
        .then(html => {

            content.innerHTML = html;
            setDocumentTitle(page);

            /* SAFE PAGE INITIALIZERS */
            if (page.includes("employeecreate.html") && typeof initEmployeeCreate === "function") {
                initEmployeeCreate();
            }

            if (page.includes("employeesearch.html") && typeof initEmployeeSearch === "function") {
                initEmployeeSearch();
            }

            if (page.includes("multipletabs.html") && typeof initMultipleTabs === "function") {
                initMultipleTabs();
            }

            if (page.includes("menu.html") && typeof initMenuPage === "function") {
                initMenuPage();
            }

            if (page.includes("autocomplete.html") && typeof initAutocompletePage === "function") {
                initAutocompletePage();
            }

            if (page.includes("collapsiblecontent.html") && typeof initCollapsibleContent === "function") {
                initCollapsibleContent();
            }

            if (page.includes("images.html") && typeof initImagesPage === "function") {
                initImagesPage();
            }

            if (page.includes("slider.html") && typeof initSliderPage === "function") {
                initSliderPage();
            }

            if (page.includes("tooltips.html") && typeof initTooltipsPage === "function") {
                initTooltipsPage();
            }

            if (page.includes("popups.html") && typeof initPopupsPage === "function") {
                initPopupsPage();
            }
            if (page.includes("links.html") && typeof initLinksPage === "function") {
                initLinksPage();
            }
            if (page.includes("cssproperties.html") && typeof initCssPropertiesPage === "function") {
                initCssPropertiesPage();
            }
            if (page.includes("iframes.html") && typeof initIframesPage === "function") {
                initIframesPage();
            }





        })
        .catch(err => {
            console.error("Page Load Error:", err);
            content.innerHTML =
                "<h2 style='text-align:center;margin-top:50px;'>Page Not Found</h2>";
            document.title = DEFAULT_LAYOUT_TITLE;
        });
}

function setDocumentTitle(page) {
    const normalized = page.split("?")[0].split("#")[0];
    const mapped = PAGE_TITLE_MAP[normalized];

    if (mapped) {
        document.title = mapped;
        return;
    }

    // Fallback: derive readable title from file name
    const fileName = normalized.split("/").pop() || "";
    const baseName = fileName.replace(".html", "");
    if (!baseName) {
        document.title = DEFAULT_LAYOUT_TITLE;
        return;
    }

    document.title = baseName.charAt(0).toUpperCase() + baseName.slice(1);
}


/* ================= EVENT DELEGATION ================= */
document.addEventListener("click", function (e) {

    const pageElement = e.target.closest("[data-page]");
    if (pageElement) {
        e.preventDefault();

        const page = pageElement.getAttribute("data-page");

        if (page.includes("employeecreate.html")) {
            localStorage.removeItem("editEmployeeId");
        }

        loadPage(page);
        return;
    }

    const toggleElement = e.target.closest(".toggle");
    if (toggleElement) {

        const menuId = toggleElement.getAttribute("data-toggle");
        const submenu = document.getElementById(menuId);
        const arrow = toggleElement.querySelector(".arrow");

        if (!submenu) return;

        document.querySelectorAll(".submenu").forEach(menu => {
            if (menu.id !== menuId) {
                menu.style.display = "none";
            }
        });

        document.querySelectorAll(".arrow").forEach(icon => {
            if (icon !== arrow) {
                icon.classList.remove("rotate");
            }
        });

        const isOpen = submenu.style.display === "block";

        submenu.style.display = isOpen ? "none" : "block";
        arrow.classList.toggle("rotate", !isOpen);
    }

});


/* ================= LOGOUT ================= */
document.getElementById("logoutBtn").addEventListener("click", function (e) {
    e.preventDefault();
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
});


/* ================= HASH BASED PAGE LOADING FIX ================= */
/* 🔥 THIS FIXES DUPLICATE TAB ISSUE */

window.addEventListener("load", function () {

    const hash = window.location.hash;

    if (hash === "#employeecreate") {
        loadPage("Pages/Employee/employeecreate.html");
    }
    else if (hash === "#employeesearch") {
        loadPage("Pages/Employee/employeesearch.html");
    }
    else if (hash === "#home") {
        loadPage("Pages/home.html");
    }
    else if (hash === "#popups") {
        loadPage("Pages/popups.html");
    } 
    else if (hash === "#images") {
        loadPage("Pages/images.html");
    }
    else if (hash === "#slider") {
        loadPage("Pages/slider.html");
    }
    else if (hash === "#tooltips") {
        loadPage("Pages/tooltips.html");
    }
    else if(hash==="#links"){
        loadPage("Pages/links.html");
    }
    else if(hash==="#cssproperties"){
        loadPage("Pages/cssproperties.html");
    }
    else if(hash==="#iframes"){
        loadPage("Pages/iframes.html");
    }
    else {
        loadPage("Pages/home.html");
    }

});
