const db = require('../config/db');

// @desc    Get all users
// @route   GET /api/users
exports.getAllUsers = (req, res) => {
  const sql = "SELECT user_id, username, role FROM Users";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json(results);
  });
};

// @desc    Create a new user (and soldier profile, if applicable)
// @route   POST /api/users
exports.createUser = (req, res) => {
  const { username, password, role, rank, training_schedule, status } = req.body;
  
  // You should hash this password in a real app
  const hashedPassword = password; 

  // 1. Find max user_id
  const findMaxUserIdSql = "SELECT MAX(user_id) AS maxId FROM Users";
  db.query(findMaxUserIdSql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error (Step 1)', error: err });

    const newUserId = (results[0].maxId || 0) + 1;

    // 2. Insert new user into Users table
    const insertUserSql = "INSERT INTO Users (user_id, username, password, role) VALUES (?, ?, ?, ?)";
    db.query(insertUserSql, [newUserId, username, hashedPassword, role], (userErr, userResult) => {
      if (userErr) {
        return res.status(500).json({ message: 'Error creating user. Username may exist.', error: userErr });
      }

      // 3. --- THIS IS THE FIX ---
      // If the role is 'Soldier', create a profile in the Soldiers table
      if (role === 'Soldier') {
        
        // 3a. Find max soldier_id
        const findMaxSoldierIdSql = "SELECT MAX(soldier_id) AS maxId FROM Soldiers";
        db.query(findMaxSoldierIdSql, (soldierIdErr, soldierIdResults) => {
          if (soldierIdErr) return res.status(500).json({ message: 'DB error (Step 3)', error: soldierIdErr });
          
          const newSoldierId = (soldierIdResults[0].maxId || 100) + 1;

          // 3b. Insert into Soldiers table
          const insertSoldierSql = "INSERT INTO Soldiers (soldier_id, `rank`, training_schedule, status, user_id) VALUES (?, ?, ?, ?, ?)";
          db.query(insertSoldierSql, [newSoldierId, rank, training_schedule, status, newUserId], (soldierErr, soldierResult) => {
            if (soldierErr) return res.status(500).json({ message: 'Error creating soldier profile', error: soldierErr });
            
            // Success! Both user and soldier were created.
            res.status(201).json({ message: 'User and Soldier profile created successfully' });
          });
        });
      } else {
        // If not a soldier, just return success for the user.
        res.status(201).json({ message: 'User created successfully' });
      }
    });
  });
};

// @desc    Update a user's role
// @route   PUT /api/users/:id
exports.updateUserRole = (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  const sql = "UPDATE Users SET role = ? WHERE user_id = ?";
  db.query(sql, [role, id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json({ message: 'User role updated' });
  });
};

// @desc    Delete a user (and their soldier profile)
// @route   DELETE /api/users/:id
exports.deleteUser = (req, res) => {
  const { id } = req.params; // This is user_id

  // --- THIS IS THE FIX ---
  // We must delete the Soldier record *before* deleting the User record.

  // 1. Delete from Soldiers first (if they exist)
  const deleteSoldierSql = "DELETE FROM Soldiers WHERE user_id = ?";
  db.query(deleteSoldierSql, [id], (soldierErr, soldierResult) => {
    if (soldierErr) {
      // This will fail if other tables (like Medical_Record) are still linked.
      // You must set up cascading deletes in your database.
      return res.status(500).json({ message: 'Error deleting soldier profile. Check constraints.', error: soldierErr });
    }

    // 2. Now, delete from Users
    const deleteUserSql = "DELETE FROM Users WHERE user_id = ?";
    db.query(deleteUserSql, [id], (userErr, userResult) => {
      if (userErr) return res.status(500).json({ message: 'Error deleting user', error: userErr });
      
      res.json({ message: 'User (and soldier profile, if any) deleted' });
    });
  });
};

