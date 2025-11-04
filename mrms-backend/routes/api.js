const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

// Import all controllers
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const missionController = require('../controllers/missionController');
const resourceController = require('../controllers/resourceController');
const soldierController = require('../controllers/soldierController');
const medicalController = require('../controllers/medicalController');
const alertController = require('../controllers/alertController');

// --- Auth Routes ---
router.post('/login', authController.loginUser);

// --- Admin Routes (Role: 'Administrator') ---
router.get('/users', protect, authorize('Administrator'), userController.getAllUsers);
router.post('/users', protect, authorize('Administrator'), userController.createUser);
router.put('/users/:id', protect, authorize('Administrator'), userController.updateUserRole);
router.delete('/users/:id', protect, authorize('Administrator'), userController.deleteUser);

// --- Commanding Officer Routes (Role: 'Officer') ---
router.get('/missions', protect, authorize('Officer'), missionController.getAllMissions);
router.post('/missions', protect, authorize('Officer'), missionController.createMission);
router.get('/soldiers', protect, authorize('Officer'), missionController.getAllSoldiers);
router.post('/missions/assign-soldier', protect, authorize('Officer'), missionController.assignSoldierToMission);
router.post('/allocate_resource', protect, authorize('Officer'), resourceController.allocateResource); 
router.post('/return_resource', protect, authorize('Officer', 'Logistics'), resourceController.returnResource); 

// --- Resource Manager Routes (Role: 'Logistics') ---
router.get('/resources', protect, authorize('Logistics', 'Officer'), resourceController.getAllResources);
router.post('/resources', protect, authorize('Logistics'), resourceController.createResource);
router.put('/resources/:id/add_stock', protect, authorize('Logistics'), resourceController.addResourceQuantity);
router.delete('/resources/:id', protect, authorize('Logistics'), resourceController.deleteResource);

// --- THIS IS THE NEW ROUTE THAT FIXES THE 404 ERROR ---
router.get('/allocations', protect, authorize('Logistics'), resourceController.getAllAllocations);

// --- Soldier Routes (Role: 'Soldier') ---
router.get('/my-missions', protect, authorize('Soldier'), soldierController.getMyMissions);
router.get('/profile', protect, authorize('Soldier'), soldierController.getMyProfile);
router.post('/reports', protect, authorize('Soldier'), soldierController.submitReport);

// --- Medical Officer Routes (Role: 'Medic') ---
router.get('/medical_records/all', protect, authorize('Medic'), medicalController.getAllMedicalRecords);
router.get('/soldiers/:id/medical', protect, authorize('Medic'), medicalController.getMedicalRecords); 
router.post('/medical_records', protect, authorize('Medic'), medicalController.createMedicalRecord);
router.put('/medical_records/:id', protect, authorize('Medic'), medicalController.updateMedicalRecord);
router.delete('/medical_records/:id', protect, authorize('Medic'), medicalController.deleteMedicalRecord);

// --- Alert Routes (For Notification Bell) ---
router.get('/alerts', protect, authorize('Administrator', 'Officer', 'Logistics', 'Medic'), alertController.getUnreadAlerts);
router.put('/alerts/mark-read', protect, authorize('Administrator', 'Officer', 'Logistics', 'Medic'), alertController.markAlertsRead); 

module.exports = router;

