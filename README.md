# 🩸 LifeFlow — Full Stack Blood Bank Management System

A modern, full-stack **Blood Bank Management and Emergency Blood Requisition System** designed to bridge the critical gap between voluntary blood donors, patients in urgent need, medical lab staff, and hospital administrators.

Built with **React 18 + Vite + Tailwind CSS** on the frontend and **Node.js + Express REST API** on the backend.

---

## 🌟 Key Highlights & Features

### 👥 1. Multi-Role Architecture (RBAC)
- **Admin**: System-wide analytics, full user lifecycle management (Create, Read, Update, Delete, Deactivate), activity audit logging, and blood inventory oversight.
- **Medical Staff / Nurses**: Inventory stock control, blood component management, emergency requisition reviews & approvals, donor screening & donation recording, and printable requisition slips.
- **Blood Donors**: Digital Donor ID Card (with QR Code), donation history timeline, next-donation eligibility countdown, impact stats (lives saved & mL donated), and blood camp registration.
- **Patients / Hospitals**: Instant emergency blood request submission (Normal / Urgent / Critical), real-time status tracker (*Pending → Approved → Allocated → Dispatched → Completed*), and requisition slip generator.

### ⚡ 2. Instant 1-Click Demo Login
- Pre-configured demo accounts for all 4 roles directly on the Login page for seamless testing without manual data entry.

### 🧪 3. Interactive Blood Compatibility Matrix
- Real-time interactive cross-matching tool for **Red Blood Cells (RBC)**, **Whole Blood**, and **Plasma / Platelets** to visualize donor-recipient compatibility.

### 📊 4. Live Blood Stock Barometer
- Real-time inventory monitoring across all blood groups (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`) with visual critical shortage warnings.

### 🏕️ 5. Blood Donation Camps & Drives
- Publicly accessible calendar of upcoming blood donation drives with venue details, target units, registered counts, and direct donor RSVP.

### 🖨️ 6. Printable Digital Requisition Slips
- Hospital-ready digital blood requisition slips with official seal, QR verification code, patient diagnosis, and component details.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 5, Tailwind CSS, Lucide React Icons, Recharts, Canvas Confetti, React Router DOM v6 |
| **Backend** | Node.js (ES Modules), Express.js 4, JSON-backed Database Engine, JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `uuid` |
| **Development** | Vite Dev Server (Proxying `/api` to Express), Node `--watch` live reloading |

---

## 📁 Project Structure

```text
blood-bank-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # In-memory & JSON file persistence engine
│   │   ├── controllers/
│   │   │   ├── auditController.js   # Audit logs controller
│   │   │   ├── authController.js    # Login, Register, Quick Login, Profile
│   │   │   ├── campController.js    # Blood donation camps CRUD
│   │   │   ├── donorController.js   # Donor dashboard, eligibility & intake
│   │   │   ├── inventoryController.js # Blood stock management
│   │   │   ├── requestController.js # Blood requisition workflow
│   │   │   ├── statsController.js   # Public & admin analytics
│   │   │   └── userController.js    # Admin user management
│   │   ├── data/
│   │   │   └── lifeflow_db.json     # Seed database with demo data
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT verification & RBAC guard
│   │   ├── routes/
│   │   │   └── api.js               # Central Express router
│   │   └── server.js                # Express app entry point (Port 5000)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/              # Reusable UI components & modals
│   │   │   ├── BloodStockBarometer.jsx
│   │   │   ├── CompatibilityMatrix.jsx
│   │   │   ├── DigitalDonorCardModal.jsx
│   │   │   ├── EmergencyRequestModal.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── InventoryModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── RecordDonationModal.jsx
│   │   │   ├── RequisitionSlipModal.jsx
│   │   │   ├── StatsCounter.jsx
│   │   │   └── UserModal.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global user authentication state
│   │   ├── pages/                   # Application pages & role dashboards
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── DonorDashboard.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── PatientDashboard.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── StaffDashboard.jsx
│   │   ├── services/
│   │   │   └── api.js               # Centralized frontend API client
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── vite.config.js               # Vite config with API proxy
│   └── package.json
├── package.json                     # Root orchestrator scripts
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher installed
- **npm**: `v9.0.0` or higher

---

### Step 1: Clone or Navigate to the Project

```bash
cd blood-bank-app
```

---

### Step 2: Install All Dependencies

You can install dependencies for both the backend and frontend simultaneously using the root script:

```bash
npm run install:all
```

*(Alternatively, run `npm install` inside both `backend/` and `frontend/` folders).*

---

### Step 3: Run the Application

Open two terminal tabs/windows:

#### Terminal 1 — Start the Backend Server (Port 5000):
```bash
npm run backend
```
> Server runs at `http://localhost:5000`  
> API Base: `http://localhost:5000/api`

#### Terminal 2 — Start the Frontend Dev Server (Port 5173):
```bash
npm run frontend
```
> Web Application runs at `http://localhost:5173`

---

## 🔑 Demo Login Credentials

You can use the **1-Click Quick Login** buttons on the Login page or sign in manually with these credentials:

| Role | Name | Email | Password | Access & Capabilities |
|---|---|---|---|---|
| 👑 **Admin** | Dr. Arthur Mitchell | `admin@lifeflow.org` | `admin123` | Full system control, User CRUD, Security Audit Logs, Inventory Analytics |
| 🩺 **Staff / Nurse** | David Kim | `david.staff@lifeflow.org` | `staff123` | Inventory CRUD, Blood Request Approvals, Donor Intake, Requisition Slips |
| 🩸 **Donor** | Marcus Vance | `donor@lifeflow.org` | `donor123` | Digital Donor Card, Donation History, Eligibility Countdown, Camp RSVP |
| 🏥 **Patient / Requester** | Emily Watson | `patient@lifeflow.org` | `patient123` | Emergency Blood Requests, Live Request Tracking, Printable Slips |

---

## 📡 API Reference Overview

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/register` — Create a new donor or patient account
- `POST /api/auth/login` — Sign in with email & password (returns JWT)
- `POST /api/auth/quick-login` — 1-click authentication for demo accounts
- `GET  /api/auth/me` — Retrieve profile for current authenticated user *(Bearer Token required)*
- `PUT  /api/auth/profile` — Update user profile information

### 📊 Public & Analytics (`/api/stats`)
- `GET  /api/stats/public` — Public blood counts, donations count & lives saved
- `GET  /api/stats/analytics` — Detailed administrative analytics & charts *(Admin/Staff)*

### 📦 Blood Inventory (`/api/inventory`)
- `GET    /api/inventory` — Fetch all blood stock items *(Admin/Staff)*
- `GET    /api/inventory/:id` — Fetch blood bag details *(Admin/Staff)*
- `POST   /api/inventory` — Add new blood unit into stock *(Admin/Staff)*
- `PUT    /api/inventory/:id` — Update stock status (Available/Reserved/Transfused/Expired)
- `DELETE /api/inventory/:id` — Remove stock record *(Admin/Staff)*

### 🚨 Blood Requisitions (`/api/requests`)
- `POST /api/requests` — Create emergency blood request *(Authenticated)*
- `GET  /api/requests/my-requests` — Get current user's submitted requests
- `GET  /api/requests` — Get all system requests *(Admin/Staff)*
- `PUT  /api/requests/:id/status` — Update status (*Approved / Allocated / Dispatched / Completed / Rejected*)

### 💖 Donor Management (`/api/donors`)
- `GET  /api/donors/dashboard` — Donor stats, eligibility date & upcoming camps
- `GET  /api/donors/history` — Log of previous blood donations
- `POST /api/donors/record` — Record a new donation intake *(Staff)*

### 👥 User Administration (`/api/users`)
- `GET    /api/users` — List all registered accounts *(Admin)*
- `POST   /api/users` — Create staff, admin, or donor account *(Admin)*
- `PUT    /api/users/:id` — Edit user details and status *(Admin)*
- `DELETE /api/users/:id` — Delete user account *(Admin)*

### 🏕️ Donation Camps (`/api/camps`)
- `GET    /api/camps` — List all blood donation camps *(Public)*
- `POST   /api/camps` — Create blood drive camp *(Admin/Staff)*
- `PUT    /api/camps/:id` — Update camp details *(Admin/Staff)*
- `DELETE /api/camps/:id` — Delete camp *(Admin/Staff)*

### 🛡️ Audit Trail (`/api/audit-logs`)
- `GET /api/audit-logs` — Full chronological log of system actions *(Admin)*

---

## 🔒 Security Features
- **JWT (JSON Web Tokens)** for stateless authentication.
- **Bcrypt password hashing** with 10 salt rounds.
- **Role-Based Middleware** preventing unauthorized route access.
- **Automated Audit Logging** tracking every administrative and medical action.

---

## 📄 License
This project is licensed under the **MIT License** — open for educational and commercial blood bank automation purposes.
