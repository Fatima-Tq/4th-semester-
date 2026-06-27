/* ============================================
   MedCore HMS — Dashboard Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initPatientChart();
    initRevenueChart();
    initNavigation();
    initChartTabs();
    animateDeptBars();
});

/* ===== Patient Overview Bar Chart ===== */
function initPatientChart() {
    const ctx = document.getElementById('patientChart').getContext('2d');
    const labels = ['4 Jul','5 Jul','6 Jul','7 Jul','8 Jul','9 Jul','10 Jul','11 Jul'];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [
                {
                    label: 'Child',
                    data: [65, 72, 80, 95, 105, 88, 76, 82],
                    backgroundColor: '#60a5fa',
                    borderRadius: 4,
                    barPercentage: 0.7,
                    categoryPercentage: 0.65,
                },
                {
                    label: 'Adult',
                    data: [90, 100, 110, 120, 132, 115, 108, 98],
                    backgroundColor: '#2563eb',
                    borderRadius: 4,
                    barPercentage: 0.7,
                    categoryPercentage: 0.65,
                },
                {
                    label: 'Elderly',
                    data: [30, 28, 35, 32, 38, 40, 36, 33],
                    backgroundColor: '#bfdbfe',
                    borderRadius: 4,
                    barPercentage: 0.7,
                    categoryPercentage: 0.65,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleFont: { family: 'Inter', size: 12, weight: '600' },
                    bodyFont: { family: 'Inter', size: 11 },
                    padding: 10,
                    cornerRadius: 8,
                    displayColors: true,
                    boxPadding: 4,
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Inter', size: 11 }, color: '#9ca3af' },
                    border: { display: false }
                },
                y: {
                    grid: { color: '#f3f4f6', drawTicks: false },
                    ticks: { font: { family: 'Inter', size: 11 }, color: '#9ca3af', padding: 8 },
                    border: { display: false },
                    beginAtZero: true
                }
            },
            interaction: { intersect: false, mode: 'index' }
        }
    });
}

/* ===== Revenue Line Chart ===== */
function initRevenueChart() {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    const labels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

    const gradient = ctx.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, 'rgba(37, 99, 235, 0.15)');
    gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [
                {
                    label: 'Income',
                    data: [800, 950, 1100, 1495, 1300, 1200, 1050],
                    borderColor: '#2563eb',
                    backgroundColor: gradient,
                    borderWidth: 2.5,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#2563eb',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                },
                {
                    label: 'Expense',
                    data: [500, 600, 550, 700, 650, 580, 620],
                    borderColor: '#93c5fd',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    pointBackgroundColor: '#93c5fd',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleFont: { family: 'Inter', size: 12, weight: '600' },
                    bodyFont: { family: 'Inter', size: 11 },
                    padding: 10,
                    cornerRadius: 8,
                    displayColors: true,
                    boxPadding: 4,
                    callbacks: {
                        label: function(context) {
                            return ` ${context.dataset.label}: $${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Inter', size: 11 }, color: '#9ca3af' },
                    border: { display: false }
                },
                y: {
                    grid: { color: '#f3f4f6', drawTicks: false },
                    ticks: {
                        font: { family: 'Inter', size: 11 }, color: '#9ca3af', padding: 8,
                        callback: (v) => v >= 1000 ? (v/1000).toFixed(1) + 'K' : v
                    },
                    border: { display: false },
                    beginAtZero: true
                }
            },
            interaction: { intersect: false, mode: 'index' }
        }
    });
}

/* ===== Sidebar Navigation ===== */
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

/* ===== Chart Tab Buttons ===== */
function initChartTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

/* ===== Animate Department Bars ===== */
function animateDeptBars() {
    const fills = document.querySelectorAll('.dept-fill');
    fills.forEach(fill => {
        const target = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => { fill.style.width = target; }, 300);
    });
}
