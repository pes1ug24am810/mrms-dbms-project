const db = require('../config/db');

// @desc    Get all resources (uses your Get_Available_Qty function)
// @route   GET /api/resources
// @access  Logistics, Officer
exports.getAllResources = (req, res) => {
  const sql = "SELECT *, Get_Available_Qty(resource_id) AS available_quantity FROM Resources";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json(results);
  });
};

// @desc    Get all currently allocated items
// @route   GET /api/allocations
// @access  Logistics
exports.getAllAllocations = (req, res) => {
  const sql = `
    SELECT 
      ra.allocation_id, 
      ra.type, 
      ra.allocated_quantity, 
      ra.return_status,
      u.username AS soldier_name, 
      r.res_name AS resource_name,
      ra.soldier_id,
      ra.resource_id
    FROM Resource_Allocation ra
    LEFT JOIN Soldiers s ON ra.soldier_id = s.soldier_id
    LEFT JOIN Users u ON s.user_id = u.user_id
    LEFT JOIN Resources r ON ra.resource_id = r.resource_id
    WHERE ra.return_status = 'Not Returned'
    ORDER BY ra.allocation_id;
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });
    res.json(results);
  });
};

// @desc    Create a new resource
// @route   POST /api/resources
// @access  Logistics
exports.createResource = (req, res) => {
  const { res_name, quantity, condition } = req.body;

  // 1. Find max resource_id
  const findMaxIdSql = "SELECT MAX(resource_id) AS maxId FROM Resources";
  db.query(findMaxIdSql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });

    // 2. Calculate new ID (starting at 201 from your data)
    const newResourceId = (results[0].maxId || 200) + 1;

    // 3. Insert new resource
    const sql = "INSERT INTO Resources (resource_id, res_name, quantity, `condition`) VALUES (?, ?, ?, ?)";
    db.query(sql, [newResourceId, res_name, quantity, condition], (insertErr, result) => {
      if (insertErr) return res.status(500).json({ message: 'DB error', error: insertErr });
      res.status(201).json({ message: 'Resource created' });
    });
  });
};

// @desc    Add stock to an existing resource
// @route   PUT /api/resources/:id/add_stock
// @access  Logistics
exports.addResourceQuantity = (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  // Ensure quantity is a positive number
  if (!quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Please provide a valid quantity to add.' });
  }

  const sql = "UPDATE Resources SET quantity = quantity + ? WHERE resource_id = ?";
  
  db.query(sql, [quantity, id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json({ message: 'Stock updated' });
  });
};

// @desc    Allocate a resource using your Stored Procedure
// @route   POST /api/allocate_resource
// @access  Officer
exports.allocateResource = (req, res) => {
  const { resource_id, allocated_quantity, soldier_id, type } = req.body;
  
  // 1. Find max allocation_id
  const findMaxIdSql = "SELECT MAX(allocation_id) AS maxId FROM Resource_Allocation";
  db.query(findMaxIdSql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    
    // 2. Calculate new ID (starting at 1 from your data)
    const newAllocationId = (results[0].maxId || 0) + 1;
    
    // 3. Call your stored procedure
    const sql = "CALL Alloc_Resource(?, ?, ?, ?, ?)";
    db.query(sql, [newAllocationId, resource_id, allocated_quantity, soldier_id, type], (callErr, callResults) => {
      if (callErr) return res.status(500).json({ message: 'DB error', error: callErr });
      
      // Return the message from your procedure (e.g., "Resource allocated successfully")
      res.json(callResults[0][0]);
    });
  });
};

// @desc    Return a resource using your Stored Procedure
// @route   POST /api/return_resource
// @access  Officer, Logistics
exports.returnResource = (req, res) => {
  const { allocation_id, return_qty } = req.body;

  if (!allocation_id || !return_qty || return_qty <= 0) {
     return res.status(400).json({ message: 'Please provide a valid allocation ID and return quantity.' });
  }

  const sql = "CALL Return_Resource(?, ?)";
  
  db.query(sql, [allocation_id, return_qty], (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    
    // Return the message from your procedure (e.g., "Resource returned successfully")
    res.json(results[0][0]);
  });
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Logistics
exports.deleteResource = (req, res) => {
  const { id } = req.params; // This is the resource_id

  const sql = "DELETE FROM Resources WHERE resource_id = ?";
  
  db.query(sql, [id], (err, result) => {
    if (err) {
      // This will fail if the resource is in use (foreign key constraint)
      return res.status(500).json({ 
        message: 'Could not delete resource. It may be allocated to a mission.', 
        error: err.message 
      });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    res.json({ message: 'Resource deleted' });
  });
};

