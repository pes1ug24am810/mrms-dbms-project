import React, { useState, useEffect } from 'react';
import apiClient from '../apiClient';
import {
  Typography, Paper, Grid, TextField, Button, Box,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions, IconButton,
  InputAdornment, DialogContentText,
  Select, MenuItem, FormControl, InputLabel
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';

// These are the options for the dropdown, matching your trigger
const healthStatusOptions = [
  'Fit',
  'Minor Injury',
  'Recovered',
  'On Leave',
  'Critical' // This MUST match your trigger: 'Critical'
];

function MedicalOfficerDashboard() {
  const [allRecords, setAllRecords] = useState([]); // Stores the full list from DB
  const [filteredRecords, setFilteredRecords] = useState([]); // Stores the list to display
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);
  const [isAlertOpen, setAlertOpen] = useState(false);
  
  const [newCheckup, setNewCheckup] = useState({
    soldier_id: '',
    checkup_date: '',
    health_status: '',
    recommendation: ''
  });
  
  const [editRecord, setEditRecord] = useState(null);

  // --- 1. Initial Data Load ---
  useEffect(() => {
    fetchMedicalRecords();
  }, []);

  // This function is now complete
  const fetchMedicalRecords = async () => {
    try {
      const response = await apiClient.get('/medical_records/all');
      setAllRecords(response.data);
      setFilteredRecords(response.data); // On initial load, display all records
    } catch (error) {
      console.error('Failed to fetch medical records:', error);
    }
  };

  // --- 2. Filtering Logic ---
  // This runs every time the user types in the search bar
  useEffect(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    
    const filtered = allRecords.filter(record => {
      // Crash-proof filtering
      const name = String(record.soldier_name || '').toLowerCase();
      const id = String(record.soldier_id || '').toLowerCase();
      const status = String(record.health_status || '').toLowerCase();
      const rank = String(record.rank || '').toLowerCase();
      
      return name.includes(lowerCaseQuery) ||
             id.includes(lowerCaseQuery) ||
             status.includes(lowerCaseQuery) ||
             rank.includes(lowerCaseQuery);
    });
    setFilteredRecords(filtered);
  }, [searchQuery, allRecords]);

  // --- 3. Create Record Handlers ---
  const handleCreateOpen = () => {
    setNewCheckup({ soldier_id: '', checkup_date: '', health_status: '', recommendation: '' });
    setCreateOpen(true);
  };
  const handleCreateClose = () => setCreateOpen(false);
  const handleCreateChange = (e) => {
    setNewCheckup({ ...newCheckup, [e.target.name]: e.target.value });
  };
  const handleCreateSubmit = async () => {
    try {
      await apiClient.post('/medical_records', newCheckup);
      fetchMedicalRecords(); // Refresh list
      handleCreateClose();

      if (newCheckup.health_status === 'Critical') {
        setAlertOpen(true);
      }
    } catch (error) {
      console.error('Failed to add record:', error);
    }
  };

  // --- 4. Edit Record Handlers ---
  const handleEditOpen = (record) => {
    setEditRecord({
      ...record,
      checkup_date: new Date(record.checkup_date).toISOString().split('T')[0]
    });
    setEditOpen(true);
  };
  const handleEditClose = () => {
    setEditOpen(false);
    setEditRecord(null);
  };
  const handleEditChange = (e) => {
    setEditRecord({ ...editRecord, [e.target.name]: e.target.value });
  };
  const handleEditSubmit = async () => {
    try {
      await apiClient.put(`/medical_records/${editRecord.record_id}`, {
        health_status: editRecord.health_status,
        recommendation: editRecord.recommendation,
        checkup_date: editRecord.checkup_date
      });
      fetchMedicalRecords();
      handleEditClose();
      
      if (editRecord.health_status === 'Critical') {
        setAlertOpen(true);
      }
    } catch (error) {
      console.error('Failed to update record:', error);
    }
  };
  
  // --- 5. Delete Handlers ---
  const handleDeleteOpen = (record) => {
    setRecordToDelete(record);
    setDeleteOpen(true);
  };
  const handleDeleteClose = () => {
    setRecordToDelete(null);
    setDeleteOpen(false);
  };
  const handleDeleteSubmit = async () => {
    if (!recordToDelete) return;
    try {
      await apiClient.delete(`/medical_records/${recordToDelete.record_id}`);
      fetchMedicalRecords(); // Refresh the table
      handleDeleteClose();
    } catch (error) {
      console.error('Failed to delete record:', error);
      alert('Failed to delete record.');
    }
  };


  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          {/* Header and Add Button */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5" gutterBottom>
              Soldier Medical Records
            </Typography>
            <Button variant="contained" color="primary" onClick={handleCreateOpen}>
              Add New Record
            </Button>
          </Box>
          
          {/* Search Bar */}
          <TextField
            fullWidth
            variant="outlined"
            label="Search Records"
            placeholder="Search by Soldier Name, ID, Rank, or Health Status..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} // This now works with the useEffect
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          {/* Table of Existing Records */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Soldier Name</TableCell>
                  <TableCell>Soldier ID</TableCell>
                  <TableCell>Rank</TableCell>
                  <TableCell>Checkup Date</TableCell>
                  <TableCell>Health Status</TableCell>
                  <TableCell>Recommendation</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {/* This will now be full of data */}
                {filteredRecords.map((record) => (
                  <TableRow key={record.record_id}>
                    <TableCell><strong>{record.soldier_name}</strong></TableCell>
                    <TableCell>{record.soldier_id}</TableCell>
                    <TableCell>{record.rank}</TableCell>
                    <TableCell>{new Date(record.checkup_date).toLocaleDateString()}</TableCell>
                    <TableCell>{record.health_status}</TableCell>
                    <TableCell>{record.recommendation}</TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => handleEditOpen(record)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDeleteOpen(record)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>

      {/* Create New Record Dialog */}
      <Dialog open={isCreateOpen} onClose={handleCreateClose}>
        <DialogTitle>Add New Medical Record</DialogTitle>
        <DialogContent>
          <TextField autoFocus label="Soldier ID" name="soldier_id" type="number" value={newCheckup.soldier_id} onChange={handleCreateChange} fullWidth margin="normal" required />
          <TextField label="Checkup Date" name="checkup_date" type="date" value={newCheckup.checkup_date} onChange={handleCreateChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} required />
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Health Status</InputLabel>
            <Select
              name="health_status"
              label="Health Status"
              value={newCheckup.health_status}
              onChange={handleCreateChange}
            >
              {healthStatusOptions.map((status) => (
                <MenuItem key={status} value={status}>{status}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField label="Recommendations" name="recommendation" value={newCheckup.recommendation} onChange={handleCreateChange} fullWidth margin="normal" required />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCreateClose}>Cancel</Button>
          <Button onClick={handleCreateSubmit} variant="contained">Add Record</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Existing Record Dialog */}
      {editRecord && (
        <Dialog open={isEditOpen} onClose={handleEditClose}>
          <DialogTitle>Edit Medical Record (ID: {editRecord.record_id})</DialogTitle>
          <DialogContent>
            <TextField label="Soldier ID" name="soldier_id" type="number" value={editRecord.soldier_id} fullWidth margin="normal" disabled />
            <TextField label="Soldier Name" name="soldier_name" value={editRecord.soldier_name} fullWidth margin="normal" disabled />
            <TextField label="Checkup Date" name="checkup_date" type="date" value={editRecord.checkup_date} onChange={handleEditChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} required />
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Health Status</InputLabel>
              <Select
                name="health_status"
                label="Health Status"
                value={editRecord.health_status}
                onChange={handleEditChange}
              >
                {healthStatusOptions.map((status) => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField label="Recommendations" name="recommendation" value={editRecord.recommendation} onChange={handleEditChange} fullWidth margin="normal" required />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleEditClose}>Cancel</Button>
            <Button onClick={handleEditSubmit} variant="contained">Save Changes</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Critical Alert Pop-up */}
      <Dialog open={isAlertOpen} onClose={() => setAlertOpen(false)}>
        <DialogTitle sx={{ bgcolor: 'error.main', color: 'white' }}>
          <Typography variant="h6">Alert Triggered</Typography>
        </DialogTitle>
        <DialogContent sx={{ mt: 2, p: 3 }}>
          <Typography variant="body1">
            This **Critical Health** record has been saved and an automatic alert has been sent to command.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAlertOpen(false)} variant="contained">
            Acknowledge
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onClose={handleDeleteClose}>
        <DialogTitle>Delete Medical Record?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently delete this medical record?
            (ID: {recordToDelete?.record_id}, Soldier: {recordToDelete?.soldier_name})
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose}>Cancel</Button>
          <Button onClick={handleDeleteSubmit} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      
    </Grid>
  );
}

export default MedicalOfficerDashboard;

