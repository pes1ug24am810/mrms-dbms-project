const db = require('../config/db');

// @desc    Get ALL medical records (for the main table)
// @route   GET /api/medical_records/all
exports.getAllMedicalRecords = (req, res) => {
  // This query JOINS with Soldiers and Users to get the soldier's name and rank
  const sql = `
    SELECT 
      mr.record_id, 
      mr.health_status, 
      mr.recommendation, 
      mr.checkup_date, 
      mr.soldier_id, 
      s.rank, 
      u.username AS soldier_name
    FROM Medical_Record mr
    LEFT JOIN Soldiers s ON mr.soldier_id = s.soldier_id
    LEFT JOIN Users u ON s.user_id = u.user_id
    ORDER BY mr.checkup_date DESC;
  `;
  
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// @desc    Get records for a *specific* soldier
// @route   GET /api/soldiers/:id/medical
exports.getMedicalRecords = (req, res) => {
  const soldierId = req.params.id; 
  const sql = "SELECT * FROM Medical_Record WHERE soldier_id = ? ORDER BY checkup_date DESC";
  
  db.query(sql, [soldierId], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// @desc    Create a new medical record
// @route   POST /api/medical_records
exports.createMedicalRecord = (req, res) => {
  const { health_status, recommendation, checkup_date, soldier_id } = req.body;
  const medicUserId = req.user.user_id; // Get medic's ID from the token

  // 1. Find max record_id
  const findMaxIdSql = "SELECT MAX(record_id) AS maxId FROM Medical_Record";
  
  db.query(findMaxIdSql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error (Step 1)', error: err });
    
    // 2. Calculate new ID (starting from 401 based on your data)
    const newRecordId = (results[0].maxId || 400) + 1;
    
    // 3. Insert new record
    const sql = "INSERT INTO Medical_Record (record_id, health_status, recommendation, checkup_date, soldier_id, user_id) VALUES (?, ?, ?, ?, ?, ?)";
    
    db.query(sql, [newRecordId, health_status, recommendation, checkup_date, soldier_id, medicUserId], (insertErr, result) => {
      if (insertErr) return res.status(500).json({ message: 'DB error (Step 2)', error: insertErr });
      res.status(201).json({ message: 'Medical record created' });
    });
  });
};

// @desc    Update an existing medical record
// @route   PUT /api/medical_records/:id
exports.updateMedicalRecord = (req, res) => {
  const { id } = req.params; // This is the record_id
  const { health_status, recommendation, checkup_date } = req.body;

  const sql = "UPDATE Medical_Record SET health_status = ?, recommendation = ?, checkup_date = ? WHERE record_id = ?";
  
  db.query(sql, [health_status, recommendation, checkup_date, id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json({ message: 'Medical record updated' });
  });
};

// @desc    Delete a medical record
// @route   DELETE /api/medical_records/:id
exports.deleteMedicalRecord = (req, res) => {
  const { id } = req.params; // This is the record_id

  const sql = "DELETE FROM Medical_Record WHERE record_id = ?";
  
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Medical record not found' });
    }
    res.json({ message: 'Medical record deleted' });
  });
};

