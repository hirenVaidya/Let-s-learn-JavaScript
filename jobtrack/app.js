
const applicationForm = document.getElementById("applicationForm");
const applicationList = document.getElementById("applicationList");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const sortBy = document.getElementById("sortBy");

const formError = document.getElementById("formError");
const toast = document.getElementById("toast");

let applications = [];
let editingId = null;
let toastTimer = null;



function loadApplications() {
    try {
        const savedData = localStorage.getItem("jobtrack_applications");

        applications = savedData ? JSON.parse(savedData) : [];

        if (!Array.isArray(applications)) {
            applications = [];
        }
    } catch (error) {
        console.error("Could not load applications:", error);
        applications = [];
    }
}

function saveApplications() {
    try {
        localStorage.setItem(
            "jobtrack_applications",
            JSON.stringify(applications)
        );
        return true;
    } catch (error) {
        console.error("Could not save applications:", error);
        showToast("Unable to save. Check browser storage.");
        return false;
    }
}

function loadApplications() {
    try {
        const savedData = localStorage.getItem("jobtrack_applications");

        applications = savedData ? JSON.parse(savedData) : [];

        if (!Array.isArray(applications)) {
            applications = [];
        }
    } catch (error) {
        console.error("Could not load applications:", error);
        applications = [];
    }
}

function saveApplications() {
    try {
        localStorage.setItem(
            "jobtrack_applications",
            JSON.stringify(applications)
        );
        return true;
    } catch (error) {
        console.error("Could not save applications:", error);
        showToast("Unable to save. Check browser storage.");
        return false;
    }
}


function generateId() {
    return crypto.randomUUID();
}

function formatDate(date) {
    if (!date) return "Not provided";

    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
}

function getFormValue(id) {
    return document.getElementById(id).value.trim();
}



function validateApplication(data) {
    if (!data.company || !data.role) {
        return "Company and job role are required.";
    }

    if (!data.appliedDate) {
        return "Application date is required.";
    }

    if (data.appliedDate > new Date().toISOString().slice(0, 10)) {
        return "Application date cannot be in the future.";
    }

    if (
        data.salary !== "" &&
        (!Number.isFinite(Number(data.salary)) || Number(data.salary) < 0)
    ) {
        return "Please enter a valid salary.";
    }

    const allowedStatuses = [
        "Applied",
        "Interview",
        "Offer",
        "Rejected"
    ];

    if (!allowedStatuses.includes(data.status)) {
        return "Invalid application status.";
    }

    return null;
}


applicationForm.addEventListener("submit", event => {
    event.preventDefault();

    const data = {
        company: getFormValue("company"),
        role: getFormValue("role"),
        location: getFormValue("location"),
        salary: getFormValue("salary"),
        appliedDate: getFormValue("appliedDate"),
        status: getFormValue("status"),
        notes: getFormValue("notes")
    };

    const error = validateApplication(data);

    if (error) {
        formError.textContent = error;
        return;
    }

    formError.textContent = "";

    if (editingId) {
        applications = applications.map(application =>
            application.id === editingId
                ? { ...application, ...data }
                : application
        );

        showToast("Application updated successfully!");
    } else {
        applications.push({
            id: generateId(),
            ...data,
            createdAt: new Date().toISOString()
        });

        showToast("Application added successfully!");
    }

    if (!saveApplications()) return;

    applicationForm.reset();
    editingId = null;
    updateFormMode();
    renderApplications();
});


function createApplicationCard(application) {
    const card = document.createElement("article");
    card.className = "application-card";
    card.dataset.id = application.id;

    const heading = document.createElement("h3");
    heading.textContent = application.company;

    const role = document.createElement("p");
    role.textContent = `Role: ${application.role}`;

    const location = document.createElement("p");
    location.textContent = `Location: ${application.location || "Not specified"}`;

    const salary = document.createElement("p");
    salary.textContent = `Expected salary: ${
        application.salary ? application.salary + " LPA" : "Not specified"
    }`;

    const date = document.createElement("p");
    date.textContent = `Applied: ${formatDate(application.appliedDate)}`;

    const notes = document.createElement("p");
    notes.textContent = `Notes: ${application.notes || "No notes"}`;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = application.status;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.dataset.action = "edit";
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.className = "danger";
    deleteButton.textContent = "Delete";

    const statusSelect = document.createElement("select");
    statusSelect.dataset.action = "status";
    statusSelect.setAttribute(
        "aria-label",
        `Update status for ${application.company}`
    );

    ["Applied", "Interview", "Offer", "Rejected"].forEach(status => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        option.selected = status === application.status;
        statusSelect.appendChild(option);
    });

    actions.append(statusSelect, editButton, deleteButton);

    card.append(
        heading,
        role,
        location,
        salary,
        date,
        notes,
        badge,
        actions
    );

    return card;
}


function exportApplicationsCSV() {
    const headers = [
        "Company",
        "Role",
        "Location",
        "Salary",
        "Date",
        "Status"
    ];

    const escapeCSV = value =>
        `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = applications.map(application => [
        application.company,
        application.role,
        application.location,
        application.salary,
        application.appliedDate,
        application.status
    ]);

    const csv = [
        headers,
        ...rows
    ].map(row => row.map(escapeCSV).join(",")).join("\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "jobtrack-applications.csv";
    link.click();

    URL.revokeObjectURL(url);
    showToast("CSV exported successfully.");
}


function renderApplications() {
    applicationList.replaceChildren();

    const filtered = getFilteredApplications();
    const totalPages = Math.ceil(filtered.length / pageSize);

    currentPage = Math.max(1, Math.min(currentPage, totalPages || 1));

    const start = (currentPage - 1) * pageSize;
    const visible = filtered.slice(start, start + pageSize);

    document.getElementById("resultCount").textContent =
        `${filtered.length} results`;

    if (visible.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No applications found.";
        applicationList.appendChild(empty);
    }

    visible.forEach(application => {
        applicationList.appendChild(
            createApplicationCard(application)
        );
    });

    renderPagination(filtered.length);
    renderStatistics();
}


function calculateSalaryAnalytics() {
    const salaries = applications
        .map(application => Number(application.salary))
        .filter(salary => Number.isFinite(salary) && salary > 0);

    const total = salaries.reduce(
        (sum, salary) => sum + salary,
        0
    );

    const average = salaries.length
        ? total / salaries.length
        : 0;

    const highest = salaries.length
        ? Math.max(...salaries)
        : 0;

    document.getElementById("averageSalary").textContent =
        `${average.toFixed(2)} LPA`;

    return {
        total,
        average,
        highest,
        count: salaries.length
    };
}


const favoriteButton = document.createElement("button");

favoriteButton.type = "button";
favoriteButton.dataset.action = "favorite";

favoriteButton.textContent = application.favorite
    ? "★ Favourite"
    : "☆ Favourite";

favoriteButton.className = "secondary";



if (button.dataset.action === "favorite") {
    applications = applications.map(application =>
        application.id === id
            ? {
                ...application,
                favorite: !application.favorite
            }
            : application
    );

    saveApplications();
    renderApplications();
    showToast("Favourite updated.");
}



const prioritySelect = document.createElement("select");

prioritySelect.dataset.action = "priority";

prioritySelect.setAttribute(
    "aria-label",
    `Priority for ${application.company}`
);

["Low", "Medium", "High"].forEach(priority => {
    const option = document.createElement("option");

    option.value = priority;
    option.textContent = `${priority} Priority`;

    option.selected =
        (application.priority || "Medium") === priority;

    prioritySelect.appendChild(option);
});


function setTheme(theme) {
    document.body.classList.toggle(
        "dark-mode",
        theme === "dark"
    );

    localStorage.setItem("jobtrack_theme", theme);

    document.getElementById("themeToggle").textContent =
        theme === "dark" ? "Light Mode" : "Dark Mode";
}

document.getElementById("themeToggle")
    .addEventListener("click", () => {
        const isDark =
            document.body.classList.contains("dark-mode");

        setTheme(isDark ? "light" : "dark");
    });

setTheme(localStorage.getItem("jobtrack_theme") || "light");



document.addEventListener("keydown", event => {
    const target = event.target;

    const isTyping =
        target.matches("input, textarea, select") ||
        target.isContentEditable;

    // Ctrl + K: Search applications
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.focus();
    }

    // Escape: Cancel editing
    if (event.key === "Escape" && editingId) {
        applicationForm.reset();
        editingId = null;
        formError.textContent = "";
        updateFormMode();
    }

    // Ctrl + Enter: Submit the application form
    if (
        (event.ctrlKey || event.metaKey) &&
        event.key === "Enter" &&
        !isTyping
    ) {
        applicationForm.requestSubmit();
    }
});


function getApplicationAge(appliedDate) {
    const start = new Date(appliedDate + "T00:00:00");
    const today = new Date();

    const difference = today.getTime() - start.getTime();

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    if (days < 0) return "Invalid date";

    if (days === 0) return "Applied today";

    if (days === 1) return "1 day ago";

    return `${days} days ago`;
}


function searchApplications(items) {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) return items;

    return items.filter(application => {
        const searchableFields = [
            application.company,
            application.role,
            application.location,
            application.notes,
            application.status,
            application.priority
        ];

        return searchableFields.some(value =>
            String(value || "")
                .toLowerCase()
                .includes(query)
        );
    });
}


function logActivity(action, application) {
    const activity = {
        id: generateId(),
        action,
        company: application.company,
        role: application.role,
        timestamp: new Date().toISOString()
    };

    const activities = JSON.parse(
        localStorage.getItem("jobtrack_activity") || "[]"
    );

    activities.unshift(activity);

    localStorage.setItem(
        "jobtrack_activity",
        JSON.stringify(activities.slice(0, 100))
    );

    return activity;
}

function getActivityLog() {
    try {
        return JSON.parse(
            localStorage.getItem("jobtrack_activity") || "[]"
        );
    } catch {
        return [];
    }
}

function displayActivityLog() {
    const activities = getActivityLog();

    console.table(activities);

    return activities;
}



applicationList.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const card = button.closest(".application-card");
    const id = card.dataset.id;

    if (button.dataset.action === "delete") {
        const confirmed = confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) return;

        applications = applications.filter(
            application => application.id !== id
        );

        saveApplications();
        renderApplications();
        showToast("Application deleted.");
    }

    if (button.dataset.action === "edit") {
        const application = applications.find(
            item => item.id === id
        );

        if (!application) return;

        editingId = id;

        Object.keys(application).forEach(key => {
            const field = document.getElementById(key);

            if (field) field.value = application[key] ?? "";
        });

        updateFormMode();

        applicationForm.scrollIntoView({
            behavior: "smooth"
        });
    }
});


applicationList.addEventListener("change", event => {
    const select = event.target.closest('select[data-action="status"]');

    if (!select) return;

    const card = select.closest(".application-card");
    const id = card.dataset.id;

    applications = applications.map(application =>
        application.id === id
            ? { ...application, status: select.value }
            : application
    );

    saveApplications();
    renderApplications();

    showToast("Application status updated.");
});


function searchApplications(items) {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) return items;

    return items.filter(application => {
        return (
            application.company.toLowerCase().includes(query) ||
            application.role.toLowerCase().includes(query) ||
            application.location.toLowerCase().includes(query)
        );
    });
}


function getFilteredApplications() {
    let result = searchApplications(applications);
    result = filterByDate(result);
    const selectedStatus = filterStatus.value;

    if (selectedStatus !== "All") {
        result = result.filter(
            application => application.status === selectedStatus
        );
    }

    return sortApplications(result);
}

function sortApplications(items) {
    const result = [...items];

    if (sortBy.value === "newest") {
        return result.sort(
            (a, b) => b.appliedDate.localeCompare(a.appliedDate)
        );
    }

    if (sortBy.value === "oldest") {
        return result.sort(
            (a, b) => a.appliedDate.localeCompare(b.appliedDate)
        );
    }

    if (sortBy.value === "company") {
        return result.sort(
            (a, b) => a.company.localeCompare(b.company)
        );
    }

    return result;
}


function renderStatistics() {
    const total = applications.length;

    const counts = applications.reduce((result, application) => {
        result[application.status] =
            (result[application.status] || 0) + 1;

        return result;
    }, {});

    document.getElementById("totalCount").textContent = total;
    document.getElementById("interviewCount").textContent =
        counts.Interview || 0;
    document.getElementById("offerCount").textContent =
        counts.Offer || 0;
    document.getElementById("rejectedCount").textContent =
        counts.Rejected || 0;
}

document.getElementById("exportButton").addEventListener("click", () => {
    const blob = new Blob(
        [JSON.stringify(applications, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "jobtrack-backup.json";
    link.click();

    URL.revokeObjectURL(url);

    showToast("Backup downloaded.");
});

document.getElementById("importFile").addEventListener("change", event => {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        try {
            const imported = JSON.parse(reader.result);

            if (!Array.isArray(imported)) {
                throw new Error("Invalid backup format");
            }

            const validStatuses = [
                "Applied", "Interview", "Offer", "Rejected"
            ];

            const valid = imported.every(item =>
                item &&
                typeof item.id === "string" &&
                typeof item.company === "string" &&
                typeof item.role === "string" &&
                typeof item.appliedDate === "string" &&
                validStatuses.includes(item.status)
            );

            if (!valid) {
                throw new Error("Backup contains invalid applications");
            }

            const confirmed = confirm(
                "Importing will replace your current applications. Continue?"
            );

            if (!confirmed) return;

            applications = imported;

            if (saveApplications()) {
                renderApplications();
                showToast("Backup imported successfully.");
            }
        } catch (error) {
            showToast(`Import failed: ${error.message}`);
        } finally {
            event.target.value = "";
        }
    };

    reader.onerror = () => {
        showToast("Could not read the selected file.");
        event.target.value = "";
    };

    reader.readAsText(file);
});


function updateFormMode() {
    const isEditing = Boolean(editingId);

    document.getElementById("formHeading").textContent =
        isEditing ? "Edit application" : "Add an application";

    document.getElementById("submitButton").textContent =
        isEditing ? "Update application" : "Save application";

    document.getElementById("cancelEdit").hidden = !isEditing;
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

document.getElementById("cancelEdit").addEventListener("click", () => {
    applicationForm.reset();
    editingId = null;
    formError.textContent = "";
    updateFormMode();
});

searchInput.addEventListener("input", renderApplications);
filterStatus.addEventListener("change", renderApplications);
sortBy.addEventListener("change", renderApplications);



applicationList.addEventListener("change", event => {
    const select = event.target.closest('select[data-action="status"]');
    if (!select) return;

    const card = select.closest(".application-card");
    const id = card.dataset.id;

    applications = applications.map(application => {
        if (application.id !== id) return application;

        const history = application.statusHistory || [];

        return {
            ...application,
            status: select.value,
            statusHistory: [
                ...history,
                {
                    status: select.value,
                    changedAt: new Date().toISOString()
                }
            ]
        };
    });

    saveApplications();
    renderApplications();
    showToast("Status history updated.");
});



function filterByDate(items) {
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;

    return items.filter(application => {
        const date = application.appliedDate;

        if (startDate && date < startDate) return false;
        if (endDate && date > endDate) return false;

        return true;
    });
}

document.getElementById("startDate")
    .addEventListener("change", renderApplications);

document.getElementById("endDate")
    .addEventListener("change", renderApplications);


let currentPage = 1;
const pageSize = 5;

function renderPagination(totalItems) {
    const pagination = document.getElementById("pagination");
    pagination.replaceChildren();

    const totalPages = Math.ceil(totalItems / pageSize);

    if (totalPages <= 1) return;

    const previous = document.createElement("button");
    previous.textContent = "Previous";
    previous.disabled = currentPage === 1;

    previous.addEventListener("click", () => {
        currentPage--;
        renderApplications();
    });

    const info = document.createElement("span");
    info.textContent = `Page ${currentPage} of ${totalPages}`;

    const next = document.createElement("button");
    next.textContent = "Next";
    next.disabled = currentPage === totalPages;

    next.addEventListener("click", () => {
        currentPage++;
        renderApplications();
    });

    pagination.append(previous, info, next);
}
let deletedApplication = null;
if (button.dataset.action === "delete") {
    const application = applications.find(
        item => item.id === id
    );

    if (!application) return;

    deletedApplication = application;

    applications = applications.filter(
        item => item.id !== id
    );
    deletedApplication = applications.find(
    app => app.id === id
);

applications = applications.filter(
    app => app.id !== id
);

saveApplications();
renderApplications();

showToast("Application deleted. You can undo it.");



    saveApplications();
    renderApplications();

    showToast("Application deleted. You can undo it.");
}

function isDuplicateApplication(data) {
    return applications.some(application =>
        application.company.toLowerCase().trim() ===
            data.company.toLowerCase().trim() &&
        application.role.toLowerCase().trim() ===
            data.role.toLowerCase().trim() &&
        application.id !== editingId
    );
}

function undoDelete() {
    if (!deletedApplication) {
        showToast("Nothing to restore.");
        return;
    }

    applications.push(deletedApplication);

    deletedApplication = null;

    saveApplications();
    renderApplications();

    showToast("Application restored successfully!");
}
const checkbox = document.createElement("input");

checkbox.type = "checkbox";
checkbox.className = "application-checkbox";
checkbox.value = application.id;

card.prepend(checkbox);


function bulkUpdateStatus() {
    const selectedIds = [
        ...document.querySelectorAll(
            ".application-checkbox:checked"
        )
    ].map(checkbox => checkbox.value);

    const newStatus =
        document.getElementById("bulkStatus").value;

    if (!selectedIds.length || !newStatus) {
        showToast("Select applications and a status.");
        return;
    }

    applications = applications.map(application => {
        if (!selectedIds.includes(application.id)) {
            return application;
        }

        return {
            ...application,
            status: newStatus,
            statusHistory: [
                ...(application.statusHistory || []),
                {
                    status: newStatus,
                    changedAt: new Date().toISOString()
                }
            ]
        };
    });

    saveApplications();
    renderApplications();

    showToast("Statuses updated successfully!");
}

document
    .getElementById("bulkStatusButton")
    .addEventListener("click", bulkUpdateStatus);


function calculateCompletionPercentage() {
    if (applications.length === 0) {
        return 0;
    }

    const completed = applications.filter(
        application =>
            ["Offer", "Rejected"].includes(application.status)
    ).length;

    return Math.round(
        (completed / applications.length) * 100
    );
}

console.log(
    "Completion:",
    calculateCompletionPercentage() + "%"
);

function generateMonthlyReport() {
    return applications.reduce((report, application) => {
        if (!application.appliedDate) {
            return report;
        }

        const date = new Date(
            application.appliedDate + "T00:00:00"
        );

        const month = date.toLocaleString("en-US", {
            month: "long",
            year: "numeric"
        });

        report[month] = (report[month] || 0) + 1;

        return report;
    }, {});
}

console.table(generateMonthlyReport());

function groupApplicationsByCompany() {
    const companyMap = new Map();

    applications.forEach(application => {
        const company = application.company;

        if (!companyMap.has(company)) {
            companyMap.set(company, []);
        }

        companyMap.get(company).push(application);
    });

    return companyMap;
}

const companyGroups = groupApplicationsByCompany();

companyGroups.forEach((items, company) => {
    console.log(company, items.length);
});

function getRecentlyUpdatedApplications() {
    const sevenDaysAgo = new Date();

    sevenDaysAgo.setDate(
        sevenDaysAgo.getDate() - 7
    );

    return applications.filter(application => {
        if (!application.updatedAt) {
            return false;
        }

        return new Date(application.updatedAt) >= sevenDaysAgo;
    });
}

console.table(getRecentlyUpdatedApplications());

function debounce(callback, delay = 1000) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

const notesInput =
    document.getElementById("applicationNotes");

const notesSaveStatus =
    document.getElementById("notesSaveStatus");

const saveNotes = debounce(value => {
    localStorage.setItem("jobtrack_notes", value);

    notesSaveStatus.textContent = "Notes saved!";
}, 1000);

notesInput.addEventListener("input", event => {
    notesSaveStatus.textContent = "Saving...";

    saveNotes(event.target.value);
});

notesInput.value =
    localStorage.getItem("jobtrack_notes") || "";

const applicationFormElement =
    document.getElementById("applicationForm");

applicationFormElement.addEventListener("input", () => {
    const formData = Object.fromEntries(
        new FormData(applicationFormElement).entries()
    );

    localStorage.setItem(
        "jobtrack_draft",
        JSON.stringify(formData)
    );
});

function restoreFormDraft() {
    const savedDraft =
        localStorage.getItem("jobtrack_draft");

    if (!savedDraft) return;

    const draft = JSON.parse(savedDraft);

    Object.entries(draft).forEach(([key, value]) => {
        const field = applicationFormElement.elements.namedItem(key);

        if (field && field.type !== "file") {
            field.value = value;
        }
    });
}

restoreFormDraft();    

let deletedApplications = [];

function moveToRecycleBin(id) {
    const application = applications.find(
        item => item.id === id
    );

    if (!application) return;

    deletedApplications.push(application);

    applications = applications.filter(
        item => item.id !== id
    );

    saveApplications();

    localStorage.setItem(
        "jobtrack_recycle_bin",
        JSON.stringify(deletedApplications)
    );

    renderApplications();
}

function restoreApplication(id) {
    const application = deletedApplications.find(
        item => item.id === id
    );

    if (!application) return;

    applications.push(application);

    deletedApplications = deletedApplications.filter(
        item => item.id !== id
    );

    saveApplications();

    localStorage.setItem(
        "jobtrack_recycle_bin",
        JSON.stringify(deletedApplications)
    );

    renderApplications();

    showToast("Application restored!");
}
async function copyApplicationDetails(id) {
    const application = applications.find(
        item => item.id === id
    );

    if (!application) return;

    const details = `
Company: ${application.company}
Role: ${application.role}
Location: ${application.location || "Not specified"}
Salary: ${application.salary || "Not specified"}
Status: ${application.status}
Applied Date: ${application.appliedDate}
    `.trim();

    try {
        await navigator.clipboard.writeText(details);

        showToast("Application details copied!");
    } catch (error) {
        showToast("Unable to copy details.");
        console.error(error);
    }
}

function downloadApplicationReport() {
    const report = {
        generatedAt: new Date().toISOString(),
        totalApplications: applications.length,
        applications: applications
    };

    const blob = new Blob(
        [JSON.stringify(report, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "jobtrack-report.json";

    document.body.appendChild(link);

    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showToast("Report downloaded!");
}

function getInactiveApplications() {
    const today = new Date();

    const fourteenDaysAgo = new Date();

    fourteenDaysAgo.setDate(
        today.getDate() - 14
    );

    return applications.filter(application => {
        const lastUpdated = new Date(
            application.updatedAt || application.appliedDate
        );

        return (
            !Number.isNaN(lastUpdated.getTime()) &&
            lastUpdated < fourteenDaysAgo &&
            !["Offer", "Rejected"].includes(application.status)
        );
    });
}

console.table(getInactiveApplications());

function generateDashboardInsights() {
    const total = applications.length;

    const interviews = applications.filter(
        app => app.status === "Interview"
    ).length;

    const offers = applications.filter(
        app => app.status === "Offer"
    ).length;

    const rejected = applications.filter(
        app => app.status === "Rejected"
    ).length;

    const interviewRate = total
        ? ((interviews / total) * 100).toFixed(1)
        : 0;

    const offerRate = total
        ? ((offers / total) * 100).toFixed(1)
        : 0;

    const rejectionRate = total
        ? ((rejected / total) * 100).toFixed(1)
        : 0;

    return {
        totalApplications: total,
        interviews,
        offers,
        rejected,
        interviewRate: `${interviewRate}%`,
        offerRate: `${offerRate}%`,
        rejectionRate: `${rejectionRate}%`,
        message:
            offers > 0
                ? "Congratulations! You have received an offer."
                : interviews > 0
                ? "Great! Keep preparing for your interviews."
                : "Keep applying. Your next opportunity is waiting!"
    };
}

console.table(generateDashboardInsights());

function initializeApp() {
    loadApplications();

    document.getElementById("appliedDate").value =
        new Date().toISOString().slice(0, 10);

    updateFormMode();
    renderApplications();
}

initializeApp();

