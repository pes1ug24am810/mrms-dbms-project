const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

// --- Setup The App ---
const app = express();
app.use(cors());      // Allows your frontend to make requests
app.use(express.json()); // Allows server to read JSON data

// --- Define API Routes ---
app.use('/api', apiRoutes); // All API routes will be prefixed with /api

// --- Start The Server ---
const PORT = 3001; // Your backend will run on this port
app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
});