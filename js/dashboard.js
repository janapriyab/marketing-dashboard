// ----- Dummy Data -----
const summaryData = {
    clicks: 1200,
    conversions: 320,
    topCampaigns: [
        { name: "Campaign A", events: 120 },
        { name: "Campaign B", events: 95 },
        { name: "Campaign C", events: 75 },
    ]
};
// ----- Dummy Chart Data -----
const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    clicksOverTime: [50, 70, 120, 200, 180, 300, 250],
    conversionRate: [5, 7, 8, 10, 9, 12, 11]
};

// ----- Animate Numbers in Summary Cards -----
function animateNumber(id, target) {
    let count = 0;
    const increment = Math.ceil(target / 100);
    const element = document.getElementById(id);
    const interval = setInterval(() => {
        count += increment;
        if(count >= target) {
            element.innerText = target;
            clearInterval(interval);
        } else {
            element.innerText = count;
        }
    }, 10);
}

animateNumber("total-clicks", summaryData.clicks);
animateNumber("total-conversions", summaryData.conversions);

// ----- Populate Top 3 Campaigns -----
const topCampaignsList = document.getElementById("top-campaigns-list");
summaryData.topCampaigns.forEach(campaign => {
    const li = document.createElement("li");
    li.innerText = `${campaign.name} (${campaign.events} events)`;
    topCampaignsList.appendChild(li);
});


// ----- Charts -----
// Clicks Over Time (Line Chart)
const ctxClicks = document.getElementById("clicksChart").getContext("2d");
new Chart(ctxClicks, {
    type: "line",
    data: {
        labels: chartData.labels,
        datasets: [{
            label: "Clicks",
            data: chartData.clicksOverTime,
            backgroundColor: "rgba(54, 162, 235, 0.2)",
            borderColor: "rgba(54, 162, 235, 1)",
            borderWidth: 2,
            tension: 0.3,
            fill: true
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: true } }
    }
});

// Conversion Rate (Bar Chart)
const ctxConversion = document.getElementById("conversionChart").getContext("2d");
new Chart(ctxConversion, {
    type: "bar",
    data: {
        labels: chartData.labels,
        datasets: [{
            label: "Conversion Rate (%)",
            data: chartData.conversionRate,
            backgroundColor: "rgba(255, 99, 132, 0.7)"
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: true } },
        scales: {
            y: { beginAtZero: true }
        }
    }
});
document.querySelector(".header button").addEventListener("click", () => {
    alert("You have been logged out!");
    location.reload(); 
});

