const db = require('../config/db');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/authMiddleware');
const bcrypt = require('bcryptjs');

// @desc    Logs a user in
// @route   POST /api/login
exports.loginUser = (req, res) => {
  const { username, password } = req.body;
  
  // Based on your DB, your table is `Users`
  const sql = "SELECT * FROM Users WHERE username = ?";
  
  db.query(sql, [username], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (results.length === 0) return res.status(401).json({ message: 'Invalid credentials' });

    const user = results[0];

    // ---!!!---
    // This is the plain text password check that matches your database data.
    if (password !== user.password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    // ---!!!---
    
    // Create token with user_id, role, and username
    const payload = {
      user_id: user.user_id,
      role: user.role, // Using 'role' from your 'Users' table
      username: user.username // Add username to payload
    };

    jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' }, (err, token) => {
      if (err) throw err;
      res.json({ token });
    });
  });
};

// The registerUser function has been removed.
// All new user creation is now handled by userController.js (the Admin).