const db = require('../config/db');

// @desc    Get all unread alerts
// @route   GET /api/alerts
exports.getUnreadAlerts = (req, res) => {
  // This query will now work because the 'is_read' column exists
  const sql = `
    SELECT * FROM Report 
    WHERE (report_type = 'Alert' OR report_type = 'Resource Alert') 
    AND (is_read = 0 OR is_read IS NULL) 
    ORDER BY date_submitted DESC
  `;
  
  db.query(sql, (err, results) => {
    if (err) {
      // If it still fails, the error will print in your backend terminal
      console.error("Error fetching alerts:", err);
      return res.status(500).json({ message: 'Database error', error: err });
    }
    res.json(results);
  });
};

// @desc    Mark a list of alerts as read
// @route   PUT /api/alerts/mark-read
exports.markAlertsRead = (req, res) => {
  const { alertIds } = req.body; 

  if (!alertIds || alertIds.length === 0) {
    return res.status(200).json({ message: 'No alerts to mark as read' });
  }

  // This query will also work now
  const sql = "UPDATE Report SET is_read = 1 WHERE report_id IN (?)";
  
  db.query(sql, [alertIds], (err, result) => {
    if (err) {
      console.error("Error marking alerts as read:", err);
      return res.status(500).json({ message: 'Database error', error: err });
    }
    res.json({ message: 'Alerts marked as read' });
  });
};