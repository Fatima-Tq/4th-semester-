# MedCore Hospital Management System (HMS)

A complete, production-ready Hospital Management System built with a modern full-stack architecture.

## 🚀 Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, ShadCN UI, Recharts, React Query
- **Backend:** Node.js, Express, Sequelize ORM, JWT Auth, RBAC
- **Database:** MySQL 8.0
- **DevOps:** Docker, Docker Compose, Nginx

## 🛠️ Installation

### 1. Prerequisites
- Node.js 20+
- MySQL 8.0
- Docker (Optional)

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env # Update with your DB credentials
npm start
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Docker Deployment
```bash
docker-compose up --build
```

## 🏥 User Roles & Default Credentials
- **Super Admin:** `admin@medcore.health` / `Admin@123`
- **Doctor:** `doctor@medcore.health` / `Doctor@123`
- **Patient:** `patient@medcore.health` / `Patient@123`

## 📦 Features
- Role-based Dashboards
- Patient & Doctor Management
- Appointment Scheduling
- Electronic Medical Records (EMR)
- Billing & Pharmacy Modules
- Real-time Analytics
- Secure JWT-based Authentication

## 📂 Folder Structure
- `/backend`: Express API, Models, Controllers, Routes
- `/frontend`: React application, Components, Pages, State
- `/database`: SQL schema and seed data
- `/docs`: Detailed module documentation

---
© 2026 MedCore Health Systems.
