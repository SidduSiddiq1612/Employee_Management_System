/* ================= PROTECT DASHBOARD ================= */
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}


/* ================= BUILD LAYOUT ================= */
document.getElementById("app").innerHTML = `
<div class="header">
    <div class="header-title">Magnus</div>
    <a href="#" class="logout" onclick="logoutUser()">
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

            <div class="menu-item" onclick="loadPage('Pages/home.html')">
                <span><i class="fa-solid fa-house"></i> Home</span>
            </div>

            <!-- EMPLOYEE -->
            <div class="menu-item" onclick="toggleMenu('employeeMenu','empIcon')">
                <span>
                    <i class="fa-solid fa-users"></i>
                    Employee
                </span>
                <i id="empIcon" class="fa-solid fa-chevron-left arrow"></i>
            </div>

            <div id="employeeMenu" class="submenu">
                <a href="#" onclick="loadPage('Pages/Employee/employeecreate.html')">
                    <i class="fa-solid fa-pen-to-square"></i> Create
                </a>
                <a href="#" onclick="loadPage('Pages/Employee/employeesearch.html')">
                    <i class="fa-solid fa-magnifying-glass"></i> Search
                </a>
            </div>

            <div class="menu-item" onclick="loadPage('Pages/settings.html')">
                <span><i class="fa-solid fa-gear"></i> Settings</span>
            </div>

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


/* ================= LOAD DEFAULT PAGE ================= */
loadPage("Pages/home.html");


/* ================= LOAD PAGE FUNCTION ================= */
function loadPage(page) {
    fetch(page)
        .then(response => response.text())
        .then(data => {
            document.getElementById("content-area").innerHTML = data;
        })
        .catch(() => {
            document.getElementById("content-area").innerHTML =
                "<h2 style='text-align:center;margin-top:50px;'>Page Not Found</h2>";
        });
}


/* ================= TOGGLE SUBMENU ================= */
function toggleMenu(menuId, iconId) {

    const menu = document.getElementById(menuId);
    const icon = document.getElementById(iconId);

    // Close other submenus
    document.querySelectorAll(".submenu").forEach(sm => {
        if (sm.id !== menuId) sm.style.display = "none";
    });

    // Reset other arrows
    document.querySelectorAll(".arrow").forEach(ic => {
        if (ic.id !== iconId) ic.classList.remove("rotate");
    });

    // Toggle current
    if (menu.style.display === "block") {
        menu.style.display = "none";
        icon.classList.remove("rotate");
    } else {
        menu.style.display = "block";
        icon.classList.add("rotate");
    }
}


/* ================= LOGOUT ================= */
function logoutUser() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}
