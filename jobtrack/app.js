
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
