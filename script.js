
const reportForm = document.querySelector(".report-form");
const reportsContainer = document.getElementById("reports-container");
const adminReportsContainer = document.getElementById("admin-reports-container");

// Load saved reports
let reports = JSON.parse(localStorage.getItem("campusReports")) || [];

// Save reports
function saveReports() {
    localStorage.setItem("campusReports", JSON.stringify(reports));
}

// Display student reports
function displayReports() {
    reportsContainer.innerHTML = "";

    if (reports.length === 0) {
        reportsContainer.innerHTML =
            '<p class="no-reports">No reports submitted yet.</p>';
        return;
    }

    reports.forEach(function(report) {
        const card = document.createElement("div");
        card.className = "report-card";

        const title = document.createElement("h3");
        title.textContent = report.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + report.category;

        const location = document.createElement("p");
        location.textContent = "Location: " + report.location;

        const description = document.createElement("p");
        description.textContent = "Description: " + report.description;

        const date = document.createElement("p");
date.textContent = "Submitted On: " + (report.date || "Previously submitted");

        
const status = document.createElement("span");

const currentStatus = report.status || "Pending";

status.className = "report-status";

if (currentStatus === "Pending") {
    status.classList.add("status-pending");
} else if (currentStatus === "In Progress") {
    status.classList.add("status-progress");
} else {
    status.classList.add("status-resolved");
}

status.textContent = currentStatus;


        card.append(title, category, location, description, date, status);
        reportsContainer.appendChild(card);
    });
}

// Create Dashboard Pie Chart
let reportChart = null;

function updateReportChart(pending, inProgress, resolved) {

    const chartCanvas = document.getElementById("reportChart");

    if (!chartCanvas || typeof Chart === "undefined") {
        return;
    }

    const chartData = [pending, inProgress, resolved];

    if (reportChart) {
        reportChart.data.datasets[0].data = chartData;
        reportChart.update();
    } else {
        reportChart = new Chart(chartCanvas, {
            type: "pie",

            data: {
                labels: ["Pending", "In Progress", "Resolved"],

                datasets: [{
                    data: chartData,
                    backgroundColor: [
                        "#f59e0b",
                        "#3b82f6",
                        "#22c55e"
                    ],
                    borderWidth: 2,
                    borderColor: "#ffffff"
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });
    }
}

// Display admin dashboard

function displayAdminDashboard() {
    adminReportsContainer.innerHTML = "";

    let pending = 0;
    let inProgress = 0;
    let resolved = 0;

    reports.forEach(function(report) {
        const status = report.status || "Pending";

        if (status === "Pending") pending++;
        else if (status === "In Progress") inProgress++;
        else if (status === "Resolved") resolved++;
    });

    document.getElementById("total-count").textContent = reports.length;
    document.getElementById("pending-count").textContent = pending;
    document.getElementById("progress-count").textContent = inProgress;
    document.getElementById("resolved-count").textContent = resolved;
    updateReportChart(pending, inProgress, resolved);
    const searchValue = document.getElementById("search-report").value.toLowerCase();
    const filterValue = document.getElementById("filter-status").value;

    const filteredReports = reports
        .map(function(report, index) {
            return { ...report, originalIndex: index };
        })
        .filter(function(report) {
            const matchesSearch =
                report.title.toLowerCase().includes(searchValue) ||
                report.category.toLowerCase().includes(searchValue) ||
                report.location.toLowerCase().includes(searchValue);

            const matchesStatus =
                filterValue === "All" ||
                (report.status || "Pending") === filterValue;

            return matchesSearch && matchesStatus;
        });

    if (filteredReports.length === 0) {
        adminReportsContainer.innerHTML =
            "<p>No matching reports found.</p>";
        return;
    }

    filteredReports.forEach(function(report) {
        const card = document.createElement("div");
        card.className = "report-card";

        const title = document.createElement("h3");
        title.textContent = report.title;

        const details = document.createElement("p");
        details.textContent =
            "Category: " + report.category +
            " | Location: " + report.location;

        const student = document.createElement("p");
        student.textContent = "Student: " + report.name;

        const description = document.createElement("p");
        description.textContent = "Description: " + report.description;

        const date = document.createElement("p");
date.textContent = "Submitted On: " + (report.date || "Previously submitted");

        const statusText = document.createElement("p");
        statusText.textContent =
            "Current Status: " + (report.status || "Pending");

        const select = document.createElement("select");

        ["Pending", "In Progress", "Resolved"].forEach(function(option) {
            const item = document.createElement("option");
            item.value = option;
            item.textContent = option;
            if (option === (report.status || "Pending")) {
                item.selected = true;
            }
            select.appendChild(item);
        });

        select.addEventListener("change", function() {
            reports[report.originalIndex].status = select.value;
            saveReports();
            displayReports();
            displayAdminDashboard();
        });

        card.append(title, details, student, description, date, statusText, select);
        adminReportsContainer.appendChild(card);
    });
}


// Submit new report
reportForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("student-name").value.trim();
    const title = document.getElementById("issue-title").value.trim();
    const category = document.getElementById("issue-category").value;
    const location = document.getElementById("issue-location").value.trim();
    const description = document.getElementById("issue-description").value.trim();

    if (!name || !title || !category || !location || !description) {
        alert("Please fill in all the fields!");
        return;
    }

    
const newReport = {
    name: name,
    title: title,
    category: category,
    location: location,
    description: description,
    status: "Pending",
    date: new Date().toLocaleString()
};


    reports.push(newReport);
    saveReports();

    alert("Report Submitted Successfully!");

    reportForm.reset();
    displayReports();
    displayAdminDashboard();
});

document.getElementById("search-report").addEventListener("input", displayAdminDashboard);

document.getElementById("filter-status").addEventListener("change", displayAdminDashboard);

// Initial display
displayReports();
displayAdminDashboard();
