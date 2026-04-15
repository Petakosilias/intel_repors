let currentView = "full";

async function loadReports() {
    const container = document.getElementById("reports-container");
    container.innerHTML = `<p class="loading">Loading reports&hellip;</p>`;

    const endpoint = currentView === "full" ? "/reports" : "/modified_reports";

    try {
        const response = await fetch(endpoint);
        if (!response.ok) throw new Error("Failed to fetch reports");
        const reports = await response.json();

        if (currentView === "full") {
            container.innerHTML = reports
                .map((r) => {
                    const classSlug = r.classification
                        .toLowerCase()
                        .replace(/\s+/g, "-");
                    return `
                    <div class="report-card">
                        <div class="report-header">
                            <span class="report-title">${r.title}</span>
                            <span class="badge badge-${classSlug}">${r.classification}</span>
                        </div>
                        <div class="report-meta">
                            <span>Date: ${r.date}</span>
                            <span>Source: ${r.source_type}</span>
                            <span>Region: ${r.region}</span>
                            <span>Reliability: ${r.reliability}</span>
                            <span>Analyst: ${r.analyst}</span>
                        </div>
                        <p class="report-summary">${r.summary}</p>
                    </div>`;
                })
                .join("");
        } else {
            container.innerHTML = reports
                .map((r) => {
                    return `
                    <div class="report-card summary-card">
                        <p class="report-summary">${r.summary}</p>
                    </div>`;
                })
                .join("");
        }
    } catch (err) {
        container.innerHTML = `<p class="loading">Error loading reports.</p>`;
    }
}

document.getElementById("btn-full").addEventListener("click", () => {
    currentView = "full";
    document.getElementById("btn-full").classList.add("active");
    document.getElementById("btn-summary").classList.remove("active");
    loadReports();
});

document.getElementById("btn-summary").addEventListener("click", () => {
    currentView = "summary";
    document.getElementById("btn-full").classList.remove("active");
    document.getElementById("btn-summary").classList.add("active");
    loadReports();
});

loadReports();
