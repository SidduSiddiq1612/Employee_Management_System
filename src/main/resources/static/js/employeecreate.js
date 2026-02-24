/**
 * Employee Creation Module
 * Features: Inline Error Messages, Dynamic Country/City, 
 * Top-Right Toast Alerts, and Spring Boot Integration.
 */

const APP_CONFIG = {
    API_URL: `${resolveApiBaseUrl()}/api/employees`,
    SEARCH_PAGE: 'layout.html#employeesearch',
    HOME_PAGE: 'layout.html#home',
    COUNTRY_MAPPING: {
        India: ["Ahmedabad","Bhopal","Chennai","Delhi","Hyderabad","Kolkata","Mumbai","Pune","Rajkot","Surat"],
        USA: ["California","Chicago","Florida","Hawaii","New Jersey","New York","Texas","Washington"],
        Bangladesh: ["Bogra","Brahmanbaria","Cox's Bazar","Faridpur","Jessore","Kushtia","Nawabganj","Sirajganj","Tangail"],
        Canada: ["Brant","Burlington","Cornwall","Hamilton","North Bay","Ottawa","Sarnia"],
        China: ["Beijing","Bozhou","Chizhou","Hong Kong","Jieshou","Longhai","Longnan","Macau","Shanghai","Suzhou","Yumen"],
        France: ["Bron","Castres","Lyon","Marseille","Nantes","Paris","Poissy","Reims","Roanne"],
        Japan: ["Hiroshima","Kasugai","Maebashi","Midori","Nagasaki","Nagoya","Takasaki","Yamagata","Yatomi"],
        Nepal: ["Bharatpur","Chandrapur","Damak","Godawari","Itahari","Janakpur","Kathmandu","Lalitpur","Nepalgunj","Siraha","Tikapur","Tokaha"],
        Srilanka: ["Colombo","Dambulla","Galle","Kalmunai","Kandy","Ratnapura","Vavuniya"],
        UK: ["Bangor","Derby","Durham","Nottingham","Perth","Sunderland"]
    }
};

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
const EDIT_EMPLOYEE_KEY = 'editEmployeeId';
let currentEditEmployeeId = null;

/* ==========================================================================
   1. NAVIGATION & TOAST LOGIC
   ========================================================================== */

/**
 * Handles navigation by calculating the correct relative path
 */
function handleNavigation(element) {
    const target = element.getAttribute('data-page');
    if (target === 'home') {
        window.location.href = resolveHomePagePath();
    } else if (target === 'search') {
        window.location.href = resolveSearchPagePath();
    } else if (target) {
        if (typeof loadPage === "function") {
            loadPage(target);
            return;
        }
        window.location.href = target;
    }
}

function resolveSearchPagePath() {
    const currentPath = window.location.pathname.toLowerCase();

    // If create page is opened directly from Pages/Employee folder (Live Server/direct file open)
    if (currentPath.includes('/pages/employee/')) {
        return '../../layout.html#employeesearch';
    }

    // If running from layout or application root
    return APP_CONFIG.SEARCH_PAGE;
}

function resolveHomePagePath() {
    const currentPath = window.location.pathname.toLowerCase();

    if (currentPath.includes('/pages/employee/')) {
        return '../../layout.html#home';
    }

    return APP_CONFIG.HOME_PAGE;
}

function showNotification(type, message) {
    const toast = document.getElementById("mainToast");
    const icon = document.getElementById("toastIcon");
    const title = document.getElementById("toastTitle");
    const statusText = document.getElementById("toastStatus");

    if (!toast) return;

    title.textContent = message;
    if (type === 'success') {
        toast.classList.add("toast-success");
        statusText.textContent = "Success!";
        icon.className = "fa-solid fa-circle-check toast-icon";
    } else {
        toast.classList.remove("toast-success");
        statusText.textContent = "Error!";
        icon.className = "fa-solid fa-shield-halved toast-icon";
    }

    toast.classList.add("show");
    
    // Auto-hide after 5 seconds
    setTimeout(hideToast, 5000);
}

function hideToast() {
    const toast = document.getElementById("mainToast");
    if (toast) toast.classList.remove("show");
}

function initEmployeeCreate() {
    const editIdRaw = localStorage.getItem(EDIT_EMPLOYEE_KEY);
    currentEditEmployeeId = editIdRaw ? Number(editIdRaw) : null;

    applyCreateEditModeUI(Boolean(currentEditEmployeeId));

    if (currentEditEmployeeId) {
        loadEmployeeForEdit(currentEditEmployeeId);
    }
}

function applyCreateEditModeUI(isEditMode) {
    const titleSmall = document.querySelector('.page-title h1 small');
    const submitBtn = document.querySelector('#employeeForm .btn-save');

    if (titleSmall) {
        titleSmall.textContent = isEditMode ? 'Edit' : 'Create';
    }

    if (submitBtn) {
        submitBtn.innerHTML = isEditMode
            ? '<i class="fa-solid fa-pen-to-square"></i> Update'
            : '<i class="fa-solid fa-floppy-disk"></i> Save';
    }
}

async function loadEmployeeForEdit(id) {
    try {
        const response = await fetch(`${APP_CONFIG.API_URL}/${id}`);
        if (!response.ok) {
            throw new Error(`Employee not found. Status: ${response.status}`);
        }

        const employee = await response.json();
        fillEmployeeForm(employee);
    } catch (error) {
        console.error('Edit Load Error:', error);
        showNotification('error', 'Unable to load employee details for edit.');
    }
}

function fillEmployeeForm(employee) {
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const mobile = document.getElementById('mobile');
    const dob = document.getElementById('dob');
    const address = document.getElementById('address');
    const country = document.getElementById('country');
    const city = document.getElementById('city');
    const otherCheck = document.getElementById('otherCityCheck');
    const otherWrapper = document.getElementById('otherCityWrapper');
    const otherCityName = document.getElementById('otherCityName');

    if (firstName) firstName.value = employee.firstName || '';
    if (lastName) lastName.value = employee.lastName || '';
    if (email) email.value = employee.email || '';
    if (mobile) mobile.value = employee.mobile || '';
    if (dob) dob.value = employee.dob || '';
    if (address) address.value = employee.address || '';

    const genderValue = employee.gender || 'Male';
    const genderInput = document.querySelector(`input[name="gender"][value="${genderValue}"]`);
    if (genderInput) {
        genderInput.checked = true;
    }

    if (country) {
        country.value = employee.country || '';
        country.dispatchEvent(new Event('change', { bubbles: true }));
    }

    if (city && otherCheck && otherWrapper && otherCityName) {
        const knownCities = APP_CONFIG.COUNTRY_MAPPING[employee.country] || [];
        if (knownCities.includes(employee.city)) {
            city.value = employee.city;
            otherCheck.checked = false;
            otherWrapper.style.display = 'none';
            city.disabled = false;
            otherCityName.value = '';
        } else {
            otherCheck.checked = true;
            otherCheck.dispatchEvent(new Event('change', { bubbles: true }));
            otherCityName.value = employee.city || '';
        }
    }

    const selectedSkills = new Set(employee.skills || []);
    document.querySelectorAll('input[name="skills"]').forEach((checkbox) => {
        checkbox.checked = selectedSkills.has(checkbox.value);
    });
}

/* ==========================================================================
   2. DYNAMIC UI & INPUT HANDLING
   ========================================================================== */

document.addEventListener("change", function (e) {
    const city = document.getElementById("city");
    const otherCheck = document.getElementById("otherCityCheck");
    const otherWrapper = document.getElementById("otherCityWrapper");

    if (!city) return;

    if (e.target.id === "country") {
        const selectedCountry = e.target.value;
        city.innerHTML = '<option value="">--Select City--</option>';
        
        const cities = APP_CONFIG.COUNTRY_MAPPING[selectedCountry] || [];
        cities.forEach(cityName => {
            const option = new Option(cityName, cityName);
            city.appendChild(option);
        });

        city.disabled = false;
        if (otherCheck) otherCheck.checked = false;
        if (otherWrapper) otherWrapper.style.display = "none";
        
        hideError("country");
        hideError("city");
    }

    if (e.target.id === "otherCityCheck") {
        const isChecked = e.target.checked;
        city.disabled = isChecked;
        if (isChecked) {
            city.value = "";
            hideError("city");
        }
        if (otherWrapper) otherWrapper.style.display = isChecked ? "block" : "none";
    }
});

document.addEventListener("input", function (e) {
    if (e.target.id === "mobile") {
        e.target.value = e.target.value.replace(/\D/g, '');
    }
    if (e.target.classList.contains("form-control")) {
        hideError(e.target.id);
    }
});

/* ==========================================================================
   3. VALIDATION HELPERS
   ========================================================================== */

function showError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(`err-${fieldId}`);
    if (input) input.classList.add("is-invalid");
    if (errorSpan) errorSpan.style.display = "block";
}

function hideError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(`err-${fieldId}`);
    if (input) input.classList.remove("is-invalid");
    if (errorSpan) errorSpan.style.display = "none";
}

/* ==========================================================================
   4. FORM SUBMISSION & SPRING BOOT INTEGRATION
   ========================================================================== */

document.addEventListener("submit", async function (e) {
    const form = document.getElementById("employeeForm");
    if (!form || e.target !== form) return;

    e.preventDefault();

    // Reset UI
    document.querySelectorAll(".error-msg").forEach(span => span.style.display = "none");
    document.querySelectorAll(".form-control").forEach(input => input.classList.remove("is-invalid"));

    const controls = {
        firstName: document.getElementById("firstName"),
        lastName: document.getElementById("lastName"),
        email: document.getElementById("email"),
        mobile: document.getElementById("mobile"),
        dob: document.getElementById("dob"),
        country: document.getElementById("country"),
        city: document.getElementById("city"),
        address: document.getElementById("address"),
        otherCheck: document.getElementById("otherCityCheck"),
        otherInput: document.getElementById("otherCityName")
    };

    let isValid = true;

    if (!controls.firstName.value.trim()) { showError("firstName"); isValid = false; }
    if (!controls.lastName.value.trim()) { showError("lastName"); isValid = false; }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(controls.email.value.trim())) { showError("email"); isValid = false; }

    if (controls.mobile.value.trim().length < 10) { showError("mobile"); isValid = false; }
    if (!controls.dob.value) { showError("dob"); isValid = false; }
    if (!controls.country.value) { showError("country"); isValid = false; }
    
    if (!controls.otherCheck.checked) {
        if (!controls.city.value) { showError("city"); isValid = false; }
    } else {
        if (!controls.otherInput.value.trim()) { showError("otherCityName"); isValid = false; }
    }

    if (!isValid) {
        showNotification("error", "Please fill all the required fields first"); 
        return; 
    }

    const employeeData = {
        firstName: controls.firstName.value.trim(),
        lastName: controls.lastName.value.trim(),
        email: controls.email.value.trim(),
        mobile: controls.mobile.value.trim(),
        dob: controls.dob.value,
        gender: document.querySelector('input[name="gender"]:checked').value,
        address: controls.address.value.trim(),
        country: controls.country.value,
        city: controls.otherCheck.checked ? controls.otherInput.value.trim() : controls.city.value,
        skills: Array.from(document.querySelectorAll('input[name="skills"]:checked')).map(cb => cb.value)
    };

    try {
        const isEditMode = Boolean(currentEditEmployeeId);
        const requestUrl = isEditMode ? `${APP_CONFIG.API_URL}/${currentEditEmployeeId}` : APP_CONFIG.API_URL;
        const requestMethod = isEditMode ? 'PUT' : 'POST';

        const response = await fetch(requestUrl, {
            method: requestMethod,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(employeeData)
        });

        if (response.ok) {
            showNotification(
                "success",
                isEditMode ? "Employee details updated successfully! Redirecting..." : "Employee saved successfully! Redirecting..."
            );

            if (isEditMode) {
                localStorage.removeItem(EDIT_EMPLOYEE_KEY);
                currentEditEmployeeId = null;
            }
            
            // Redirect after delay using the relative config path
            setTimeout(() => {
                if (typeof loadPage === "function") {
                    loadPage("Pages/Employee/employeesearch.html");
                    return;
                }
                window.location.href = resolveSearchPagePath();
            }, 2000);

        } else {
            const errorData = await response.json();
            showNotification("error", errorData.message || "Failed to save employee.");
        }
    } catch (error) {
        showNotification("error", "Server connection failed. Please try again later.");
        console.error("Backend Error:", error);
    }
});

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("employeeForm")) {
        initEmployeeCreate();
    }
});
