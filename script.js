document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("application-form");
    const tableBody = document.getElementById("applications-table-body");
    const totalApplications = document.getElementById("total-applications");
    const numInterviews = document.getElementById("num-interviews");
    const numOffers = document.getElementById("num-offers");
    const numRejections = document.getElementById("num-rejections");

    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    const renderApplications = () => {
        tableBody.innerHTML = "";
        applications.forEach((app, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${app.companyName}</td>
                <td>${app.role}</td>
                <td>${app.stage}</td>
                <td>${app.result}</td>
                <td>${app.appliedDate}</td>
                <td><button data-index="${index}" class="delete-btn">Delete</button></td>
            `;

            tableBody.appendChild(row);
        });

        updateSummary();
    };

    const updateSummary = () => {
        totalApplications.textContent = applications.length;
        numInterviews.textContent = applications.filter(app => app.stage === "Interview").length;
        numOffers.textContent = applications.filter(app => app.stage === "Offer").length;
        numRejections.textContent = applications.filter(app => app.result === "Rejected").length;
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const newApplication = {
            companyName: form["company-name"].value,
            role: form["role"].value,
            stage: form["stage"].value,
            result: form["result"].value,
            appliedDate: form["applied-date"].value,
        };

        applications.push(newApplication);
        localStorage.setItem("applications", JSON.stringify(applications));
        renderApplications();
        form.reset();
    });

    tableBody.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const index = e.target.dataset.index;
            applications.splice(index, 1);
            localStorage.setItem("applications", JSON.stringify(applications));
            renderApplications();
        }
    });

    renderApplications();
});