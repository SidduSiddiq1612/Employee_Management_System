const API_URL = `${resolveApiBaseUrl()}/api/employees`;
let employeeIdToDelete = null;
const PAGE_SIZE = 10;
let allEmployees = [];
let filteredEmployees = [];
let currentPage = 1;
let deleteToastTimer = null;

function resolveApiBaseUrl() {
    const { protocol, origin, hostname, port } = window.location;
    if (protocol !== "http:" && protocol !== "https:") {
        return "http://localhost:8081";
    }
    if (hostname === "127.0.0.1" && (port === "5500" || port === "5501")) {
        return "http://localhost:8081";
    }
    return origin;
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('employeeTableBody')) {
        initEmployeeSearch();
    }
});

function initEmployeeSearch() {
    loadAllEmployees();
}

/**
 * Fetches all employees from the Spring Boot Backend
 */
function loadAllEmployees() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            allEmployees = [...data].sort((a, b) => (b.id || 0) - (a.id || 0));
            filteredEmployees = [...allEmployees];
            currentPage = 1;
            renderCurrentPage();
        })
        .catch(err => console.error("Error loading employees:", err));
}

/**
 * Renders the data into the table with Magnus UI icons and buttons
 */
function renderTable(data) {
    const tbody = document.getElementById('employeeTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9">No records found</td></tr>';
        return;
    }

    data.forEach(emp => {
        // Gender Icon Logic: Blue Man for Male, Cyan Dress for Female
        const genderIcon = emp.gender === 'Male' 
            ? '<i class="fa-solid fa-person gender-male"></i>' 
            : '<i class="fa-solid fa-person-dress gender-female"></i>';

        const row = `
            <tr>
                <td>${emp.firstName}</td>
                <td>${emp.lastName}</td>
                <td>${emp.mobile}</td>
                <td class="email-col">${emp.email}</td>
                <td class="gender-col">${genderIcon}</td>
                <td>${emp.dob}</td>
                <td>${emp.country}</td>
                <td>${emp.city}</td>
                <td class="action-column action-col">
                    <button class="btn-edit" onclick="editEmp(${emp.id})">Edit</button>
                    <button class="btn-delete" onclick="openDeleteModal(${emp.id})">Delete</button>
                </td>
            </tr>`;
        tbody.innerHTML += row;
    });
}

function renderCurrentPage() {
    const totalRecords = filteredEmployees.length;
    const totalPages = Math.max(1, Math.ceil(totalRecords / PAGE_SIZE));

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }
    if (currentPage < 1) {
        currentPage = 1;
    }

    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const pageData = filteredEmployees.slice(startIndex, startIndex + PAGE_SIZE);

    renderTable(pageData);
    renderPagination(totalPages, totalRecords);
}

function renderPagination(totalPages, totalRecords) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    if (totalRecords === 0) {
        pagination.innerHTML = '';
        return;
    }

    const prevDisabled = currentPage === 1 ? 'disabled' : '';
    const nextDisabled = currentPage === totalPages ? 'disabled' : '';

    pagination.innerHTML = `
        <button class="page-btn" ${prevDisabled} onclick="goToPage(1)">First</button>
        <button class="page-btn" ${prevDisabled} onclick="goToPage(${currentPage - 1})">Previous</button>
        <span class="page-info">${currentPage} of ${totalPages} Pages</span>
        <button class="page-btn" ${nextDisabled} onclick="goToPage(${currentPage + 1})">Next</button>
        <button class="page-btn" ${nextDisabled} onclick="goToPage(${totalPages})">Last</button>
    `;
}

function goToPage(pageNumber) {
    currentPage = pageNumber;
    renderCurrentPage();
}

/**
 * Filter logic for the Search Button
 */
function applyFilters() {
    const nameVal = document.getElementById('searchName').value.toLowerCase();
    const mobileVal = document.getElementById('searchMobile').value;

    filteredEmployees = allEmployees.filter(emp => {
        const fullName = ((emp.firstName || '') + " " + (emp.lastName || '')).toLowerCase();
        const mobile = emp.mobile || '';
        return fullName.includes(nameVal) && mobile.includes(mobileVal);
    });

    currentPage = 1;
    renderCurrentPage();
}

/**
 * Resets search fields and reloads all data
 */
function clearFilters() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchMobile').value = '';
    filteredEmployees = [...allEmployees];
    currentPage = 1;
    renderCurrentPage();
}

function handleNavigation(element) {
    const target = element.getAttribute('data-page');
    if (!target) return;

    if (target.includes('employeecreate.html')) {
        localStorage.removeItem('editEmployeeId');
    }

    if (typeof loadPage === "function") {
        loadPage(target);
        return;
    }

    const currentPath = window.location.pathname.toLowerCase();
    if (currentPath.includes('/pages/employee/')) {
        if (target.includes('employeesearch.html')) {
            window.location.href = '../../layout.html#employeesearch';
            return;
        }
        if (target.includes('employeecreate.html')) {
            window.location.href = '../../layout.html#employeecreate';
            return;
        }
        if (target.includes('home.html')) {
            window.location.href = '../../layout.html#home';
            return;
        }
    }

    window.location.href = target;
}

/**
 * DELETE MODAL LOGIC
 */
function openDeleteModal(id) {
    employeeIdToDelete = id;
    document.getElementById('deleteModal').style.display = 'block';
}

function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    employeeIdToDelete = null;
}

function confirmDeleteEmployee() {
    if (!employeeIdToDelete) return;

    fetch(`${API_URL}/${employeeIdToDelete}`, { method: 'DELETE' })
        .then(res => {
            if (!res.ok) {
                throw new Error(`Delete failed with status ${res.status}`);
            }

            closeDeleteModal();
            showDeleteToast();
            loadAllEmployees();
        })
        .catch(err => {
            console.error("Delete failed:", err);
            closeDeleteModal();
            alert("Failed to delete record. Please try again.");
        });
}

// Delegated listener keeps delete working even when HTML is injected dynamically.
document.addEventListener('click', (event) => {
    if (event.target && event.target.id === 'confirmDelete') {
        confirmDeleteEmployee();
    }
});

/**
 * SUCCESS TOAST LOGIC
 */
function showDeleteToast() {
    const toast = document.getElementById('deleteToast');
    if (!toast) return;

    toast.classList.add('show');

    if (deleteToastTimer) {
        clearTimeout(deleteToastTimer);
    }

    deleteToastTimer = setTimeout(() => {
        hideDeleteToast();
    }, 3000);
}

function hideDeleteToast() {
    const toast = document.getElementById('deleteToast');
    if (!toast) return;

    toast.classList.remove('show');

    if (deleteToastTimer) {
        clearTimeout(deleteToastTimer);
        deleteToastTimer = null;
    }
}

/**
 * Placeholder for Edit (Can be expanded to redirect to edit page)
 */
function editEmp(id) {
    localStorage.setItem('editEmployeeId', String(id));

    if (typeof loadPage === "function") {
        loadPage("Pages/Employee/employeecreate.html");
        return;
    }

    window.location.href = '../../layout.html#employeecreate';
}
