Military and Resource Management System (MRMS)
A full-stack web application designed to manage military personnel, missions, and resources. This project leverages a role-based access control (RBAC) system to provide specific, secure dashboards for five different user types.
This is a DBMS course project for the 5th Semester (CSE - AIML) at PES University.
Project by:
•	Mithun G: Database & Backend
•	Shravan Kumar: Frontend
Project Guide:
•	Prof. Shubangi S Kanade
🚀 Core Features
The system is built around 5 user roles, each with a unique dashboard and set of permissions.
1. Administrator
•	Full User Control: Create, Read, Update, and Delete all user accounts in the system.
•	Role Management: Assign roles (e.g., 'Officer', 'Soldier') to any user.
•	Smart Profile Creation: When creating a 'Soldier', the admin also creates their corresponding Soldiers table profile (rank, status, etc.) in the same transaction.
2. Commanding Officer ('Officer')
•	Mission Creation: Create new missions with objectives, locations, and dates.
•	Mission Assignment: Assign soldiers to missions (populates the User_On_Mission table).
•	Equipment Allocation: Allocate specific resources (e.g., "10 Rifles") to soldiers using the Alloc_Resource stored procedure, which automatically updates inventory.
3. Resource Manager ('Logistics')
•	Inventory Management: Full CRUD (Create, Read, Update, Delete) for the master Resources table.
•	Real-Time Stock: The "Master Inventory" table uses the Get_Available_Qty SQL function to show the true available quantity (Total Stock - Allocated).
•	Manage Returns: View a table of all "Not Returned" equipment and process returns using the Return_Resource stored procedure, which automatically updates the inventory.
4. Medical Officer ('Medic')
•	Dynamic Health Dashboard: View a searchable, filterable table of all medical records.
•	Health Record Management: Full CRUD (Create, Read, Update, Delete) for soldier medical records.
•	Smart Dropdowns: Uses a <Select> dropdown for "Health Status" (e.g., 'Fit', 'Critical') to ensure data integrity and prevent typos.
5. Soldier
•	View Assigned Missions: View a list of all missions they have been assigned to.
•	View Profile: See their personal data (rank, status, training_schedule).
•	Submit Reports: Select an assigned mission and submit a progress report, which is added to the Report table.
6. Automated Alert System
•	Database Triggers:
o	trgg_health_alert: Automatically fires when a Medic creates a 'Critical' record, adding an 'Alert' to the Report table.
o	trg_low_resource_alert: Automatically fires on UPDATE if a resource's quantity drops below 10.
•	Notification Bell:
o	A notification bell in the dashboard header polls the backend (GET /api/alerts) every 30 seconds.
o	It shows a badge with the number of unread alerts from the Report table.
🛠 Tech Stack
Backend (mrms-backend/)
•	Runtime: Node.js
•	Framework: Express.js
•	Database: MySQL
•	Authentication: JSON Web Tokens (JWT)
•	Connector: mysql2
Frontend (mrms-frontend/)
•	Library: React
•	UI: Material-UI (MUI)
•	Routing: React Router (react-router-dom)
•	API Client: Axios
📁 Project Structure
The project is organized into a monorepo structure with two main folders:
MRMS_Full_Project/
│
├── 📁 mrms-backend/
│   │
│   ├── 📁 config/
│   │   └── db.js             (MySQL connection)
│   │
│   ├── 📁 controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── missionController.js
│   │   ├── resourceController.js
│   │   ├── soldierController.js
│   │   ├── medicalController.js
│   │   └── alertController.js
│   │
│   ├── 📁 middleware/
│   │   └── authMiddleware.js   (Checks JWT token & User Role)
│   │
│   ├── 📁 routes/
│   │   └── api.js            (Defines all API endpoints)
│   │
│   ├── package.json
│   └── server.js           (Main backend entry file)
│
│
└── 📁 mrms-frontend/
    │
    ├── 📁 public/
    │   └── index.html        (Main HTML template)
    │
    ├── 📁 src/
    │   │
    │   ├── 📁 components/     (Public & Shared Components)
    │   │   ├── PublicLayout.js
    │   │   ├── PublicNavbar.js
    │   │   ├── HomePage.js
    │   │   ├── AboutPage.js
    │   │   ├── ContactPage.js
    │   │   ├── ServicesPage.js
    │   │   ├── LoginPage.js
    │   │   ├── ProtectedRoute.js
    │   │   └── DashboardLayout.js
    │   │
    │   ├── 📁 dashboards/     (Role-specific pages)
    │   │   ├── AdminDashboard.js
    │   │   ├── CommandingOfficerDashboard.js
    │   │   ├── MedicalOfficerDashboard.js
    │   │   ├── ResourceManagerDashboard.js
    │   │   └── SoldierDashboard.js
    │   │
    │   ├── App.jsx           (Main React router)
    │   ├── apiClient.js      (Axios helper)
    │   ├── authService.js    (Token helper)
    │   └── index.js          (Main frontend entry file)
    │
    └── package.json
📦 Database Highlights
The project's logic is heavily enforced at the database level:
•	Function: Get_Available_Qty(resource_id)
o	Calculates real-time available stock by subtracting Resource_Allocation from Resources.
•	Procedure: Alloc_Resource(...)
o	Securely allocates an item. Checks availability, INSERTs into Resource_Allocation, and UPDATEs Resources quantity in one transaction.
•	Procedure: Return_Resource(...)
o	Securely returns an item. UPDATEs the return_status in Resource_Allocation and adds the quantity back to Resources.
•	Triggers: trgg_health_alert, trg_low_resource_alert
o	Automatically create new rows in the Report table based on data changes, powering the notification system.
Running the Project
This project consists of two separate parts that must be run at the same time: the Backend server and the Frontend app.
1. Database Setup
1.	Make sure your MySQL server is running.
2.	Open MySQL Workbench.
3.	Create a new database: CREATE DATABASE military_resource_management_system;
4.	Run the full SQL script you provided to create all tables, insert all data, and define all functions, procedures, and triggers.
5.	Run ALTER TABLE Report ADD COLUMN is_read BOOLEAN DEFAULT 0; to add the column for the alert system.
2. Backend Setup
1.	Navigate to the backend folder:
2.	cd mrms-backend
3.	Install all packages:
4.	npm install
5.	Edit the database configuration file: config/db.js.
6.	Enter your MySQL username and password:
7.	const db = mysql.createConnection({
8.	  host: 'localhost',
9.	  user: 'root', // Your MySQL username
10.	  password: 'YOUR_DB_PASSWORD', // <-- PUT YOUR PASSWORD HERE
11.	  database: 'military_resource_management_system'
12.	});
13.	Start the backend server:
14.	node server.js
(The server will run on http://localhost:3001)
3. Frontend Setup
1.	Open a new, separate terminal.
2.	Navigate to the frontend folder:
3.	cd mrms-frontend
4.	Install all packages:
5.	npm install
6.	Start the frontend application:
7.	npm start
(The app will open in your browser at http://localhost:3000)
🔑 Default User Logins
You can log in with any of the users from your database script:
Username	Password	Role
admin1	admin@123	Administrator
officer_john	john@321	Officer
logistic_tom	tom@555	Logistics
medic_sara	sara@999	Medic
soldier_mike	mike@111	Soldier

