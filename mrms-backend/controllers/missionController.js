const db = require('../config/db');

// @desc    Get all missions created by the logged-in officer
// @route   GET /api/missions
exports.getAllMissions = (req, res) => {
  // Get the officer's user_id from the token
  const officerUserId = req.user.user_id;

  // Your data shows 'Officer' users (like user_id 2) are in the Mission table
  const sql = "SELECT * FROM Mission WHERE user_id = ?";
  
  db.query(sql, [officerUserId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// @desc    Create a new mission
// @route   POST /api/missions
exports.createMission = (req, res) => {
  const { objective, title, start_date, end_date, status, location } = req.body;
  const officerUserId = req.user.user_id;

  // 1. First, find the current highest mission_id
  const findMaxIdSql = "SELECT MAX(mission_id) AS maxId FROM Mission";

  db.query(findMaxIdSql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error while finding max ID', error: err });
    }

    // 2. Calculate the new ID (starting from 301 based on your data)
    const newMissionId = (results[0].maxId || 300) + 1; 

    // 3. Now, insert the new mission with the new ID
    const insertSql = "INSERT INTO Mission (mission_id, objective, title, start_date, end_date, status, location, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    
    db.query(insertSql, [newMissionId, objective, title, start_date, end_date, status, location, officerUserId], (insertErr, insertResult) => {
      if (insertErr) {
        return res.status(500).json({ message: 'Database error creating mission', error: insertErr });
      }
      res.status(201).json({ message: 'Mission created successfully' });
    });
  });
};

// @desc    Get all soldiers (to populate dropdown)
// @route   GET /api/soldiers
exports.getAllSoldiers = (req, res) => {
  // Join with Users table to get the soldier's name
  const sql = `
    SELECT s.soldier_id, u.username 
    FROM Soldiers s
    JOIN Users u ON s.user_id = u.user_id
    WHERE u.role = 'Soldier'
  `;
  
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// @desc    Assign a soldier AND resource to a mission
// @route   POST /api/missions/assign-soldier
exports.assignSoldierToMission = (req, res) => {
  // We get all three IDs from the frontend
  const { mission_id, soldier_id, resource_id } = req.body;
  
  // This uses your User_On_Mission table
  const sql = "INSERT INTO User_On_Mission (mission_id, soldier_id, resource_id) VALUES (?, ?, ?)";
  
  db.query(sql, [mission_id, soldier_id, resource_id], (err, result) => {
    if (err) {
      // This will fail correctly if the *combination* is a duplicate
      return res.status(500).json({ message: 'Error: This soldier/resource combination may already be assigned.', error: err });
    }
    res.status(201).json({ message: 'Soldier and resource assigned to mission' });
  });
};

