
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
