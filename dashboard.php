<?php
session_start();
if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header("Location: index.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MedCore HMS — Dashboard</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
    <link rel="stylesheet" href="dashboard.css">
</head>
<body>
    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <img src="logo.png" alt="MedCore" class="sidebar-logo">
            <h1 class="sidebar-brand">Med<span>Core</span></h1>
        </div>
        <nav class="sidebar-nav">
            <a href="#" class="nav-item active" id="nav-dashboard">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"/></svg>
                <span>Dashboard</span>
            </a>
            <a href="#" class="nav-item" id="nav-appointments">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                <span>Appointments</span>
            </a>
            <a href="#" class="nav-item" id="nav-patients">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>Patients</span>
            </a>
            <a href="#" class="nav-item" id="nav-doctors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"/><circle cx="12" cy="12" r="10"/></svg>
                <span>Doctors</span>
            </a>
            <a href="#" class="nav-item" id="nav-departments">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                <span>Departments</span>
            </a>
            <a href="#" class="nav-item" id="nav-schedule">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>Doctors' Schedule</span>
            </a>
            <a href="#" class="nav-item" id="nav-payments">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                <span>Payments</span>
            </a>
            <a href="#" class="nav-item" id="nav-inventory">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                <span>Inventory</span>
            </a>
            <a href="#" class="nav-item" id="nav-messages">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                <span>Messages</span>
                <span class="nav-badge">3</span>
            </a>
        </nav>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Top Bar -->
        <header class="topbar" id="topbar">
            <div class="search-box" id="search-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                <input type="text" placeholder="Search anything" id="search-input">
            </div>
            <div class="topbar-actions">
                <button class="topbar-icon-btn" id="settings-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
                <button class="topbar-icon-btn has-badge" id="notifications-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                </button>
                <div class="user-profile" id="user-profile">
                    <div class="user-avatar"><?= htmlspecialchars(substr($_SESSION['full_name'] ?? 'U', 0, 1)) ?></div>
                    <span class="user-name"><?= htmlspecialchars($_SESSION['full_name'] ?? 'User') ?></span>
                    <a href="api/logout.php" style="margin-left: 10px; color: #ef4444; display: flex;" title="Logout">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
                    </a>
                </div>
            </div>
        </header>

        <!-- Dashboard Content -->
        <div class="dashboard-grid">
            <!-- Left + Center Area -->
            <div class="dashboard-main">
                <!-- Stats Cards -->
                <div class="stats-row" id="stats-row">
                    <div class="stat-card" id="stat-invoices">
                        <div class="stat-header">
                            <div class="stat-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg></div>
                            <span class="stat-label">Total Invoice</span>
                            <button class="stat-menu">···</button>
                        </div>
                        <div class="stat-value">1,287</div>
                        <div class="stat-change positive">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 15l7-7 7 7"/></svg>
                            <span>+2.14%</span>
                            <span class="stat-period">56 more than yesterday</span>
                        </div>
                    </div>
                    <div class="stat-card" id="stat-patients">
                        <div class="stat-header">
                            <div class="stat-icon blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div>
                            <span class="stat-label">Total Patients</span>
                            <button class="stat-menu">···</button>
                        </div>
                        <div class="stat-value">965</div>
                        <div class="stat-change positive">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 15l7-7 7 7"/></svg>
                            <span>+2.78%</span>
                            <span class="stat-period">45 more than yesterday</span>
                        </div>
                    </div>
                    <div class="stat-card" id="stat-appointments">
                        <div class="stat-header">
                            <div class="stat-icon rose"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>
                            <span class="stat-label">Appointments</span>
                            <button class="stat-menu">···</button>
                        </div>
                        <div class="stat-value">128</div>
                        <div class="stat-change negative">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 9l-7 7-7-7"/></svg>
                            <span>-1.56%</span>
                            <span class="stat-period">18 less than yesterday</span>
                        </div>
                    </div>
                    <div class="stat-card" id="stat-bedrooms">
                        <div class="stat-header">
                            <div class="stat-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4"/></svg></div>
                            <span class="stat-label">Bedroom</span>
                            <button class="stat-menu">···</button>
                        </div>
                        <div class="stat-value">315</div>
                        <div class="stat-change positive">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 15l7-7 7 7"/></svg>
                            <span>+1.54%</span>
                            <span class="stat-period">56 more than yesterday</span>
                        </div>
                    </div>
                </div>

                <!-- Charts Row -->
                <div class="charts-row">
                    <div class="chart-card" id="patient-overview-card">
                        <div class="chart-header">
                            <div>
                                <h3>Patient Overview</h3>
                                <p class="chart-subtitle">by Age Stages</p>
                            </div>
                            <div class="chart-legend">
                                <span class="legend-dot child"></span> Child
                                <span class="legend-dot adult"></span> Adult
                                <span class="legend-dot elderly"></span> Elderly
                            </div>
                            <div class="chart-filter">
                                <button class="filter-btn active" id="filter-8days">Last 8 Days</button>
                            </div>
                        </div>
                        <div class="chart-body">
                            <canvas id="patientChart"></canvas>
                        </div>
                    </div>
                    <div class="chart-card" id="revenue-card">
                        <div class="chart-header">
                            <div>
                                <h3>Revenue</h3>
                            </div>
                            <div class="chart-legend">
                                <span class="legend-dot income"></span> Income
                                <span class="legend-dot expense"></span> Expense
                            </div>
                            <div class="chart-tabs">
                                <button class="tab-btn active" id="tab-week">Week</button>
                                <button class="tab-btn" id="tab-month">Month</button>
                                <button class="tab-btn" id="tab-year">Year</button>
                            </div>
                        </div>
                        <div class="chart-body">
                            <canvas id="revenueChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Bottom Row -->
                <div class="bottom-row">
                    <div class="bottom-card" id="patient-dept-card">
                        <div class="card-header">
                            <h3>Patient Overview</h3>
                            <button class="stat-menu">···</button>
                        </div>
                        <p class="card-subtitle">by Departments</p>
                        <div class="dept-list">
                            <div class="dept-item"><span class="dept-color" style="background:#a855f7"></span><span class="dept-name">Cardiology</span><div class="dept-bar"><div class="dept-fill" style="width:78%;background:#a855f7"></div></div><span class="dept-val">245</span></div>
                            <div class="dept-item"><span class="dept-color" style="background:#6366f1"></span><span class="dept-name">Neurology</span><div class="dept-bar"><div class="dept-fill" style="width:62%;background:#6366f1"></div></div><span class="dept-val">198</span></div>
                            <div class="dept-item"><span class="dept-color" style="background:#ec4899"></span><span class="dept-name">Orthopedics</span><div class="dept-bar"><div class="dept-fill" style="width:55%;background:#ec4899"></div></div><span class="dept-val">176</span></div>
                            <div class="dept-item"><span class="dept-color" style="background:#14b8a6"></span><span class="dept-name">Pediatrics</span><div class="dept-bar"><div class="dept-fill" style="width:45%;background:#14b8a6"></div></div><span class="dept-val">142</span></div>
                            <div class="dept-item"><span class="dept-color" style="background:#f59e0b"></span><span class="dept-name">Oncology</span><div class="dept-bar"><div class="dept-fill" style="width:38%;background:#f59e0b"></div></div><span class="dept-val">120</span></div>
                        </div>
                    </div>
                    <div class="bottom-card" id="doctors-schedule-card">
                        <div class="card-header">
                            <h3>Doctors' Schedule</h3>
                            <button class="stat-menu">···</button>
                        </div>
                        <div class="schedule-list">
                            <div class="schedule-item">
                                <div class="doc-avatar purple">PW</div>
                                <div class="doc-info"><strong>Dr. Petra Winsbury</strong><span>General Medicine</span></div>
                                <span class="doc-status available">Available</span>
                                <span class="doc-time">09:00 AM - 12:00 PM</span>
                            </div>
                            <div class="schedule-item">
                                <div class="doc-avatar blue">JC</div>
                                <div class="doc-info"><strong>Dr. James Carter</strong><span>Cardiology</span></div>
                                <span class="doc-status busy">In Surgery</span>
                                <span class="doc-time">10:00 AM - 02:00 PM</span>
                            </div>
                            <div class="schedule-item">
                                <div class="doc-avatar rose">SA</div>
                                <div class="doc-info"><strong>Dr. Sarah Ahmed</strong><span>Neurology</span></div>
                                <span class="doc-status available">Available</span>
                                <span class="doc-time">01:00 PM - 05:00 PM</span>
                            </div>
                            <div class="schedule-item">
                                <div class="doc-avatar green">MK</div>
                                <div class="doc-info"><strong>Dr. Michael Kim</strong><span>Pediatrics</span></div>
                                <span class="doc-status break">On Break</span>
                                <span class="doc-time">02:00 PM - 06:00 PM</span>
                            </div>
                        </div>
                    </div>
                    <div class="bottom-card" id="report-card">
                        <div class="card-header">
                            <h3>Report</h3>
                            <button class="stat-menu">···</button>
                        </div>
                        <div class="report-list">
                            <div class="report-item">
                                <div class="report-icon yellow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
                                <div class="report-info"><strong>Room Cleaning Needed</strong><span>Ward B - Room 204</span></div>
                                <span class="report-time">2h ago</span>
                            </div>
                            <div class="report-item">
                                <div class="report-icon red"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
                                <div class="report-info"><strong>Equipment Maintenance</strong><span>MRI Scanner - Lab 3</span></div>
                                <span class="report-time">4h ago</span>
                            </div>
                            <div class="report-item">
                                <div class="report-icon green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
                                <div class="report-info"><strong>Supply Restocked</strong><span>Pharmacy - Floor 1</span></div>
                                <span class="report-time">5h ago</span>
                            </div>
                            <div class="report-item">
                                <div class="report-icon purple"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg></div>
                                <div class="report-info"><strong>Patient Discharge</strong><span>Ward A - 12 patients</span></div>
                                <span class="report-time">6h ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Sidebar -->
            <div class="right-sidebar">
                <!-- Calendar -->
                <div class="calendar-card" id="calendar-card">
                    <div class="calendar-header">
                        <h3>July 2028</h3>
                        <div class="calendar-nav">
                            <button id="cal-prev"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 19l-7-7 7-7"/></svg></button>
                            <button id="cal-next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button>
                        </div>
                    </div>
                    <div class="calendar-grid">
                        <span class="cal-day-label">Sun</span><span class="cal-day-label">Mon</span><span class="cal-day-label">Tue</span><span class="cal-day-label">Wed</span><span class="cal-day-label">Thu</span><span class="cal-day-label">Fri</span><span class="cal-day-label">Sat</span>
                        <span class="cal-day muted">26</span><span class="cal-day muted">27</span><span class="cal-day muted">28</span><span class="cal-day muted">29</span><span class="cal-day muted">30</span><span class="cal-day">1</span><span class="cal-day">2</span>
                        <span class="cal-day">3</span><span class="cal-day">4</span><span class="cal-day">5</span><span class="cal-day">6</span><span class="cal-day">7</span><span class="cal-day">8</span><span class="cal-day">9</span>
                        <span class="cal-day">10</span><span class="cal-day">11</span><span class="cal-day active">12</span><span class="cal-day">13</span><span class="cal-day">14</span><span class="cal-day">15</span><span class="cal-day">16</span>
                        <span class="cal-day">17</span><span class="cal-day">18</span><span class="cal-day">19</span><span class="cal-day">20</span><span class="cal-day">21</span><span class="cal-day">22</span><span class="cal-day">23</span>
                        <span class="cal-day">24</span><span class="cal-day">25</span><span class="cal-day">26</span><span class="cal-day">27</span><span class="cal-day">28</span><span class="cal-day">29</span><span class="cal-day">30</span>
                        <span class="cal-day">31</span><span class="cal-day muted">1</span><span class="cal-day muted">2</span><span class="cal-day muted">3</span><span class="cal-day muted">4</span><span class="cal-day muted">5</span><span class="cal-day muted">6</span>
                    </div>
                </div>

                <!-- Schedule -->
                <div class="schedule-card" id="daily-schedule-card">
                    <div class="schedule-header">
                        <h3>Wednesday, 12 July</h3>
                        <button class="add-event-btn" id="add-event-btn">+</button>
                    </div>
                    <div class="timeline">
                        <div class="time-slot"><span class="time-label">08:00</span><div class="time-line"></div></div>
                        <div class="event-block purple-event">
                            <strong>Morning Staff Meeting</strong>
                            <span>08:00 AM - 09:00 AM</span>
                        </div>
                        <div class="time-slot"><span class="time-label">09:00</span><div class="time-line"></div></div>
                        <div class="time-slot"><span class="time-label">10:00</span><div class="time-line"></div></div>
                        <div class="event-block blue-event">
                            <strong>Patient Consultation - General Medicine</strong>
                            <span>10:00 AM - 11:30 AM</span>
                        </div>
                        <div class="time-slot"><span class="time-label">11:00</span><div class="time-line"></div></div>
                        <div class="time-slot"><span class="time-label">12:00</span><div class="time-line"></div></div>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <script src="dashboard.js"></script>
</body>
</html>
