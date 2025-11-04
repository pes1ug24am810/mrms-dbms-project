import React, { useState, useEffect } from 'react';
import apiClient from '../apiClient'; 
import { 
  Typography, Paper, Grid, TextField, Button, Box,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Select, MenuItem, FormControl, InputLabel
} from '@mui/material';

function CommandingOfficerDashboard() {
  const [missions, setMissions] = useState([]);
  const [soldiers, setSoldiers] = useState([]);
  const [resources, setResources] = useState([]);
  
  const [newMission, setNewMission] = useState({
    title: '',
    objective: '',
    location: '',
    start_date: '',
    end_date: '',
    status: 'Planned'
  });

  // State for the "Assign Soldier" pop-up
  const [isAssignOpen, setAssignOpen] = useState(false);
  const [selectedMission, setSelectedMission] = useState(null);
  const [selectedSoldier, setSelectedSoldier] = useState('');
  const [selectedResource, setSelectedResource] = useState('');

  // --- NEW --- State for the "Allocate Equipment" pop-up
  const [isEquipOpen, setEquipOpen] = useState(false);
  const [equipAllocation, setEquipAllocation] = useState({
    soldier_id: '',
    resource_id: '',
    quantity: 0,
    type: 'Mission' // Default type
  });

  // --- Initial Data Loading ---
  useEffect(() => {
    fetchMissions();
    fetchSoldiers();
    fetchResources();
  }, []);

  const fetchMissions = async () => {
    try {
      const response = await apiClient.get('/missions');
      setMissions(response.data);
    } catch (error) { console.error('Failed to fetch missions:', error); }
  };

  const fetchSoldiers = async () => {
    try {
      const response = await apiClient.get('/soldiers');
      setSoldiers(response.data);
    } catch (error) { console.error('Failed to fetch soldiers:', error); }
  };

  const fetchResources = async () => {
    try {
      const response = await apiClient.get('/resources'); 
      setResources(response.data);
    } catch (error) { console.error('Failed to fetch resources:', error); }
  };

  // --- Create Mission Handlers (Unchanged) ---
  const handleFormChange = (e) => {
    setNewMission({ ...newMission, [e.target.name]: e.target.value });
  };
  const handleCreateMission = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/missions', newMission);
      alert('Mission created successfully!');
      fetchMissions();
      setNewMission({ title: '', objective: '', location: '', start_date: '', end_date: '', status: 'Planned' });
    } catch (error) {
      console.error('Failed to create mission:', error);
      alert('Failed to create mission.');
    }
  };

  // --- Assign Soldier Handlers (Renamed) ---
  const handleAssignSoldierOpen = (mission) => {
    setSelectedMission(mission);
    setSelectedSoldier('');
    setSelectedResource('');
    setAssignOpen(true);
  };
  const handleAssignSoldierClose = () => {
    setAssignOpen(false);
    setSelectedMission(null);
  };
  const handleAssignSoldierSubmit = async () => {
    if (!selectedSoldier || !selectedMission || !selectedResource) {
      alert('Please select a soldier AND a resource.');
      return;
    }
    try {
      await apiClient.post('/missions/assign-soldier', {
        mission_id: selectedMission.mission_id,
        soldier_id: selectedSoldier,
        resource_id: selectedResource
      });
      alert('Soldier assigned to mission (in User_On_Mission table)!');
      handleAssignSoldierClose();
    } catch (error) {
      console.error('Failed to assign soldier:', error);
      alert('Failed to assign soldier. They may already be assigned.');
    }
  };

  // --- NEW: Allocate Equipment Handlers (For Your Procedure) ---
  const handleEquipmentAllocateOpen = (mission) => {
    setSelectedMission(mission);
    setEquipAllocation({ soldier_id: '', resource_id: '', quantity: 0, type: 'Mission' });
    setEquipOpen(true);
  };
  const handleEquipmentAllocateClose = () => {
    setEquipOpen(false);
    setSelectedMission(null);
  };
  const handleEquipmentAllocateChange = (e) => {
    setEquipAllocation({ ...equipAllocation, [e.target.name]: e.target.value });
  };
  const handleEquipmentAllocateSubmit = async () => {
    if (!equipAllocation.soldier_id || !equipAllocation.resource_id || equipAllocation.quantity <= 0) {
      alert('Please select a soldier, a resource, and a valid quantity.');
      return;
    }
    try {
      // This calls the route that runs your Alloc_Resource procedure
      const response = await apiClient.post('/allocate_resource', {
        resource_id: equipAllocation.resource_id,
        allocated_quantity: equipAllocation.quantity,
        soldier_id: equipAllocation.soldier_id,
        type: equipAllocation.type
      });
      
      // Show the message from your procedure (e.g., "Resource allocated successfully")
      alert(response.data.message); 
      
      fetchResources(); // Refresh resource list to show new available quantity
      handleEquipmentAllocateClose();
    } catch (error) {
      console.error('Failed to allocate equipment:', error);
      alert('Failed to allocate equipment.');
    }
  };

  return (
    <Grid container spacing={3}>
      {/* 1. Create Mission Form (Unchanged) */}
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Create New Mission
          </Typography>
          <Box component="form" onSubmit={handleCreateMission}>
            {/* ... (all your text fields for creating a mission) ... */}
            <TextField label="Title" name="title" value={newMission.title} onChange={handleFormChange} fullWidth margin="normal" required />
            <TextField label="Objective" name="objective" value={newMission.objective} onChange={handleFormChange} fullWidth margin="normal" required />
            <TextField label="Location" name="location" value={newMission.location} onChange={handleFormChange} fullWidth margin="normal" />
            <TextField label="Start Date" name="start_date" type="date" value={newMission.start_date} onChange={handleFormChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} />
            <TextField label="End Date" name="end_date" type="date" value={newMission.end_date} onChange={handleFormChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} />
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
              Create Mission
            </Button>
          </Box>
        </Paper>
      </Grid>
      
      {/* 2. List of All Missions (UPDATED with new buttons) */}
      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Your Missions
          </Typography>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Objective</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {missions.map((mission) => (
                  <TableRow key={mission.mission_id}>
                    <TableCell>{mission.title}</TableCell>
                    <TableCell>{mission.objective}</TableCell>
                    <TableCell>{mission.status}</TableCell>
                    <TableCell>
                      {/* Renamed button */}
                      <Button size="small" variant="outlined" sx={{ mr: 1 }} onClick={() => handleAssignSoldierOpen(mission)}>
                        Assign Soldier
                      </Button>
                      {/* NEW button */}
                      <Button size="small" variant="contained" onClick={() => handleEquipmentAllocateOpen(mission)}>
                        Allocate Equip
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>

      {/* 3. Assign Soldier Dialog (Unchanged, just renamed) */}
      <Dialog open={isAssignOpen} onClose={handleAssignSoldierClose} fullWidth maxWidth="xs">
        <DialogTitle>Assign Soldier to: {selectedMission?.title}</DialogTitle>
        <DialogContent>
          {/* (This dialog remains the same as before) */}
          <FormControl fullWidth margin="dense" sx={{ mt: 2 }}>
            <InputLabel>Select Soldier</InputLabel>
            <Select
              label="Select Soldier"
              value={selectedSoldier}
              onChange={(e) => setSelectedSoldier(e.target.value)}
            >
              {soldiers.map((soldier) => (
                <MenuItem key={soldier.soldier_id} value={soldier.soldier_id}>
                  {soldier.username} (ID: {soldier.soldier_id})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense" sx={{ mt: 2 }}>
            <InputLabel>Select Resource</InputLabel>
            <Select
              label="Select Resource"
              value={selectedResource}
              onChange={(e) => setSelectedResource(e.target.value)}
            >
              {resources.map((resource) => (
                <MenuItem key={resource.resource_id} value={resource.resource_id}>
                  {resource.res_name} (Available: {resource.available_quantity})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAssignSoldierClose}>Cancel</Button>
          <Button onClick={handleAssignSoldierSubmit} variant="contained">Assign</Button>
        </DialogActions>
      </Dialog>
      
      {/* 4. NEW: Allocate Equipment Dialog */}
      <Dialog open={isEquipOpen} onClose={handleEquipmentAllocateClose} fullWidth maxWidth="xs">
        <DialogTitle>Allocate Equipment for: {selectedMission?.title}</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="dense" sx={{ mt: 2 }}>
            <InputLabel>Select Soldier</InputLabel>
            <Select
              name="soldier_id"
              label="Select Soldier"
              value={equipAllocation.soldier_id}
              onChange={handleEquipmentAllocateChange}
            >
              {soldiers.map((soldier) => (
                <MenuItem key={soldier.soldier_id} value={soldier.soldier_id}>
                  {soldier.username} (ID: {soldier.soldier_id})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="dense" sx={{ mt: 2 }}>
            <InputLabel>Select Resource</InputLabel>
            <Select
              name="resource_id"
              label="Select Resource"
              value={equipAllocation.resource_id}
              onChange={handleEquipmentAllocateChange}
            >
              {resources.map((resource) => (
                <MenuItem key={resource.resource_id} value={resource.resource_id}>
                  {resource.res_name} (Available: {resource.available_quantity})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField 
            name="quantity"
            label="Quantity to Allocate"
            type="number"
            fullWidth 
            margin="dense"
            sx={{ mt: 2 }}
            value={equipAllocation.quantity}
            onChange={handleEquipmentAllocateChange}
          />

          <TextField 
            name="type"
            label="Allocation Type"
            type="text"
            fullWidth 
            margin="dense"
            sx={{ mt: 2 }}
            value={equipAllocation.type}
            onChange={handleEquipmentAllocateChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEquipmentAllocateClose}>Cancel</Button>
          <Button onClick={handleEquipmentAllocateSubmit} variant="contained">Allocate</Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
}

export default CommandingOfficerDashboard;