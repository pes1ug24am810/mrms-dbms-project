const db = require('../config/db');

// @desc    Get all missions assigned to the logged-in soldier
// @route   GET /api/my-missions
exports.getMyMissions = (req, res) => {
  // Get the soldier's user_id from the token
  const soldierUserId = req.user.user_id;

  // We must first find the soldier_id from the user_id
  const findSoldierSql = "SELECT soldier_id FROM Soldiers WHERE user_id = ?";
  
  db.query(findSoldierSql, [soldierUserId], (err, soldierResult) => {
    if (err) {
      return res.status(500).json({ message: 'Database error finding soldier', error: err });
    }
    if (soldierResult.length === 0) {
      // This is a common error if the soldier profile wasn't created
      return res.status(404).json({ message: 'Soldier profile not found for this user.' });
    }
    
    const soldierId = soldierResult[0].soldier_id;

    // Now, find all missions for that soldier_id using your User_On_Mission table
    // (We join with Mission to get the mission details)
    const sql = `
      SELECT m.* FROM Mission m
      JOIN User_On_Mission uom ON m.mission_id = uom.mission_id
      WHERE uom.soldier_id = ?
    `;
    
    db.query(sql, [soldierId], (err, missions) => {
      if (err) return res.status(500).json({ message: 'Database error fetching missions', error: err });
      res.json(missions);
    });
  });
};

// @desc    Get the logged-in soldier's personal profile
// @route   GET /api/profile
exports.getMyProfile = (req, res) => {
  const soldierUserId = req.user.user_id;

  const sql = "SELECT soldier_id, `rank`, training_schedule, status FROM Soldiers WHERE user_id = ?";
  
  db.query(sql, [soldierUserId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Profile not found' });
    res.json(results[0]);
  });
};

// @desc    Allow a soldier to submit a progress report
// @route   POST /api/reports
exports.submitReport = (req, res) => {
  const { mission_id, description } = req.body;
  const report_type = 'Progress'; // Soldiers submit 'Progress' reports
  
  // 1. Find max report_id
  const findMaxIdSql = "SELECT MAX(report_id) AS maxId FROM Report";
  db.query(findMaxIdSql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });

    // 2. Calculate new ID (starting at 701 from your data)
    const newReportId = (results[0].maxId || 700) + 1;

    // 3. Insert new report
    const insertSql = "INSERT INTO Report (report_id, report_type, description, date_submitted, mission_id) VALUES (?, ?, ?, NOW(), ?)";
    
    db.query(insertSql, [newReportId, report_type, description, mission_id], (insertErr, result) => {
      // This is the line that had the syntax error
      if (insertErr) return res.status(500).json({ message: 'Database error', error: insertErr });
      
      res.status(201).json({ message: 'Report submitted successfully' });
    });
  });
};

