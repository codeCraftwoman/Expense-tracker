document.addEventListener("DOMContentLoaded", () => {
  // Scroll down button
  const scrollBtn = document.getElementById("scrollBtn");
  const budgetSection = document.getElementById("budgetSection");

  scrollBtn.addEventListener("click", () => {
    budgetSection.scrollIntoView({ behavior: "smooth" });
  });

  // Animate sections on scroll
  const sections = document.querySelectorAll(".section");
  window.addEventListener("scroll", () => {
    const triggerPoint = window.innerHeight * 0.8;
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top < triggerPoint) {
        section.classList.add("visible");
      }
    });
  });

  // Budget Logic
  let dailyBudget = 0, monthlyBudget = 0, todaySpend = 0, monthSpend = 0;

  window.setBudget = (type) => {
    if (type === "daily") {
      dailyBudget = parseFloat(document.getElementById("dailyBudget").value) || 0;
      document.getElementById("dailyStatus").textContent = `Today's spend: ₹${todaySpend} / ${dailyBudget}`;
    } else {
      monthlyBudget = parseFloat(document.getElementById("monthlyBudget").value) || 0;
      document.getElementById("monthlyStatus").textContent = `This month's spend: ₹${monthSpend} / ${monthlyBudget}`;
    }
  };

  // Expense Form Logic
  const form = document.getElementById("expenseForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById("expAmount").value);
    todaySpend += amount;
    monthSpend += amount;
    updateProgress();

    if (todaySpend > dailyBudget && dailyBudget > 0) {
      alert("⚠️ Daily budget exceeded!");
    }
    if (monthSpend > monthlyBudget && monthlyBudget > 0) {
      alert("⚠️ Monthly budget exceeded!");
    }

    form.reset();
  });

  function updateProgress() {
    if (dailyBudget > 0) {
      document.getElementById("dailyProgress").style.width = Math.min((todaySpend / dailyBudget) * 100, 100) + "%";
    }
    if (monthlyBudget > 0) {
      document.getElementById("monthlyProgress").style.width = Math.min((monthSpend / monthlyBudget) * 100, 100) + "%";
    }
    document.getElementById("todaySpend").textContent = `₹${todaySpend}`;
    document.getElementById("monthSpend").textContent = `₹${monthSpend}`;
    document.getElementById("remainingBudget").textContent = `₹${Math.max(monthlyBudget - monthSpend, 0)}`;
  }

  // Charts
  const dailyChartCtx = document.getElementById("dailyChart").getContext("2d");
  const monthlyChartCtx = document.getElementById("monthlyChart").getContext("2d");

  const dailyChart = new Chart(dailyChartCtx, {
    type: "pie",
    data: {
      labels: ["Food", "Travel", "Bills", "Shopping", "Other"],
      datasets: [{
        data: [0, 0, 0, 0, 0],
        backgroundColor: ["#16A34A", "#0EA5A4", "#FFCE56", "#FF8A65", "#60A5FA"],
      }]
    },
    options: { responsive: true }
  });

  const monthlyChart = new Chart(monthlyChartCtx, {
    type: "bar",
    data: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      datasets: [{
        label: "Spending (₹)",
        data: [0, 0, 0, 0],
        backgroundColor: "#16A34A"
      }]
    },
    options: { responsive: true }
  });

  // Switch Tabs
  window.switchTab = (tab) => {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    if (tab === "daily") {
      dailyChart.canvas.classList.remove("hidden");
      monthlyChart.canvas.classList.add("hidden");
      document.querySelector(".tab-btn:nth-child(1)").classList.add("active");
    } else {
      monthlyChart.canvas.classList.remove("hidden");
      dailyChart.canvas.classList.add("hidden");
      document.querySelector(".tab-btn:nth-child(2)").classList.add("active");
    }
  };
});
