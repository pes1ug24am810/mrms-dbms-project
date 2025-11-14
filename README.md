# 🪖 Military and Resource Management System (MRMS)

A **full-stack web application** for managing military personnel, missions, and resources.  
It features **role-based access control (RBAC)** with secure, personalized dashboards for 5 distinct user types.

> 📚 *This project was developed as part of the 5th Semester DBMS Course (CSE - AIML) at PES University.*

---

## 👥 Team

| Role | Name |
|------|------|
| Database & Backend | **Mithun G** |
| Frontend | **Shravan Kumar** |
| Guide | **Prof. Shubangi S Kanade** |

---

## 🚀 Core Features

The system provides dedicated dashboards and privileges for **five roles**:

### 🧑‍💼 Administrator
- 👤 **User Management** — Create, Read, Update, Delete all users.  
- ⚙️ **Role Assignment** — Assign roles (e.g., Officer, Soldier).  
- 🪪 **Smart Profile Creation** — Auto-creates Soldier profile with details (rank, status, etc.) in one transaction.

### 🧑‍✈️ Commanding Officer
- 🗺 **Mission Management** — Create new missions with objectives, locations, and dates.  
- 🧍‍♂️ **Soldier Assignment** — Assign soldiers to missions (populates `User_On_Mission` table).  
- 🔫 **Resource Allocation** — Allocate resources using `Alloc_Resource` stored procedure, auto-updating inventory.

### ⚙️ Resource Manager
- 📦 **Inventory CRUD** — Manage master `Resources` table.  
- 📊 **Real-Time Stock View** — Uses `Get_Available_Qty()` SQL function to compute availability.  
- 🔁 **Returns Management** — Handle returns via `Return_Resource()` procedure.

### 🏥 Medical Officer
- 🩺 **Health Dashboard** — Searchable, filterable medical record view.  
- 🧾 **Health Record CRUD** — Add, update, or remove soldier health info.  
- ✅ **Smart Dropdowns** — Prevents data entry errors (e.g., Fit, Critical).

### 🪖 Soldier
- 🎯 **Mission Overview** — View assigned missions.  
- 👤 **Personal Profile** — See rank, training schedule, and status.  
- 📝 **Mission Reports** — Submit progress reports linked to mission IDs.

---

## ⚡ Automated Alert System

### 🔔 Triggers
- `trgg_health_alert` — Adds alerts for *Critical* medical records.  
- `trg_low_resource_alert` — Fires when resource stock < 10.

### 🪶 Notification Bell
- Frontend polls backend (`GET /api/alerts`) every 30 seconds.  
- Displays badge count of unread alerts from the `Report` table.

---

## 🛠 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Backend** | Node.js, Express.js, MySQL, JWT, mysql2 |
| **Frontend** | React, Material-UI (MUI), Axios, React Router |

---

## 📁 Project Structure

```
MRMS_Full_Project/
│
├──database/
│  └──DBMS_TABLES_VALUES.sql
│
├── mrms-backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/api.js
│   ├── server.js
│   └── package.json
│
└── mrms-frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   ├── dashboards/
    │   ├── App.jsx
    │   ├── apiClient.js
    │   └── index.js
    └── package.json
```

---

## 🧩 Database Highlights

| Type | Name | Description |
|------|------|-------------|
| **Function** | `Get_Available_Qty(resource_id)` | Calculates live stock = Total - Allocated |
| **Procedure** | `Alloc_Resource(...)` | Secure allocation with validation & transaction |
| **Procedure** | `Return_Resource(...)` | Handles returns and restores quantities |
| **Triggers** | `trgg_health_alert`, `trg_low_resource_alert` | Auto-create `Report` entries for alerts |

---

## ⚙️ Running the Project

> The system runs with both **backend** and **frontend** servers active.

### 🧱 1. Database Setup
```sql
CREATE DATABASE military_resource_management_system;
```
Then execute your full SQL schema + data script.  
Finally, add:
```sql
ALTER TABLE Report ADD COLUMN is_read BOOLEAN DEFAULT 0;
```

### 💻 2. Backend Setup
```bash
cd mrms-backend
npm install
```
Edit `config/db.js` with your MySQL credentials:
```js
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'YOUR_DB_PASSWORD',
  database: 'military_resource_management_system'
});
```
Then start:
```bash
node server.js
# Runs at http://localhost:3001
```

### 🖥️ 3. Frontend Setup
```bash
cd mrms-frontend
npm install
npm start
# Opens at http://localhost:3000
```

---

## 🔑 Default Login Credentials

| Username | Password | Role |
|-----------|-----------|------|
| admin1 | admin@123 | Administrator |
| officer_john | john@321 | Officer |
| logistic_tom | tom@555 | Logistics |
| medic_sara | sara@999 | Medic |
| soldier_mike | mike@111 | Soldier |

---

## 🧠 Future Enhancements
- Add **real-time WebSocket alerts** instead of polling.  
- Implement **mission analytics dashboard** for officers.  
- Add **multi-factor authentication (MFA)** for high-privilege users.

---

## 📜 License
This project is developed as part of PES University coursework and is **for educational purposes only**.

---

## ⭐ Acknowledgments
Special thanks to **Prof. Shubangi S Kanade** for continuous mentorship and guidance.
