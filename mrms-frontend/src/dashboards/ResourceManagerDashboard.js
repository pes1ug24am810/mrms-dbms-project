import React, { useState, useEffect } from 'react';
import apiClient from '../apiClient';
import {
  Typography, Paper, Button, Box, Grid,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Select, MenuItem, FormControl, InputLabel, IconButton, DialogContentText
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn'; // Icon for Return

function ResourceManagerDashboard() {
  const [resources, setResources] = useState([]); // For the Master Inventory table
  const [allocations, setAllocations] = useState([]); // For the Allocated Items table

  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isAddStockOpen, setAddStockOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [isReturnOpen, setReturnOpen] = useState(false); // State for Return pop-up

  const [newResource, setNewResource] = useState({ res_name: '', quantity: 0, condition: 'Good' });
  const [stockToAdd, setStockToAdd] = useState({ id: null, name: '', quantity: 0 });
  const [resourceToDelete, setResourceToDelete] = useState(null);
  
  // State for Return pop-up
  const [returnAllocation, setReturnAllocation] = useState(null);
  const [returnQty, setReturnQty] = useState(0);

  useEffect(() => {
    fetchResources();
    fetchAllocations();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await apiClient.get('/resources');
      setResources(response.data);
    } catch (error) { console.error('Failed to fetch resources:', error); }
  };

  // Fetches items that are 'Not Returned'
  const fetchAllocations = async () => {
    try {
      const response = await apiClient.get('/allocations');
      setAllocations(response.data);
    } catch (error) { console.error('Failed to fetch allocations:', error); }
  };

  // --- Create New Resource Handlers ---
  const handleCreateOpen = () => setCreateOpen(true);
  const handleCreateClose = () => {
    setCreateOpen(false);
    setNewResource({ res_name: '', quantity: 0, condition: 'Good' });
  };
  const handleCreateChange = (e) => {
    setNewResource({ ...newResource, [e.target.name]: e.target.value });
  };
  const handleCreateSubmit = async () => {
    try {
      await apiClient.post('/resources', newResource);
      fetchResources(); // Refresh table
      handleCreateClose();
    } catch (error) {
      console.error('Failed to create resource:', error);
    }
  };

  // --- Add Stock Handlers ---
  const handleAddStockOpen = (resource) => {
    setStockToAdd({ id: resource.resource_id, name: resource.res_name, quantity: 0 });
    setAddStockOpen(true);
  };
  const handleAddStockClose = () => {
    setAddStockOpen(false);
    setStockToAdd({ id: null, name: '', quantity: 0 });
  };
  const handleAddStockChange = (e) => {
    setStockToAdd({ ...stockToAdd, quantity: e.target.value });
  };
  const handleAddStockSubmit = async () => {
    try {
      await apiClient.put(`/resources/${stockToAdd.id}/add_stock`, {
        quantity: stockToAdd.quantity
      });
      fetchResources(); // Refresh table
      handleAddStockClose();
    } catch (error) {
      console.error('Failed to add stock:', error);
    }
  };

  // --- Delete Handlers ---
  const handleDeleteOpen = (resource) => {
    setResourceToDelete(resource);
    setDeleteOpen(true);
  };
  const handleDeleteClose = () => {
    setResourceToDelete(null);
    setDeleteOpen(false);
  };
  const handleDeleteSubmit = async () => {
    if (!resourceToDelete) return;
    try {
      await apiClient.delete(`/resources/${resourceToDelete.resource_id}`);
      fetchResources(); // Refresh table
      handleDeleteClose();
    } catch (error) {
      console.error('Failed to delete resource:', error);
      alert(`Failed to delete: ${error.response?.data?.message || error.message}`);
    }
  };

  // --- Return Handlers ---
  const handleReturnOpen = (allocation) => {
    setReturnAllocation(allocation);
    // Default the return quantity to the full amount
    setReturnQty(allocation.allocated_quantity); 
    setReturnOpen(true);
  };
  const handleReturnClose = () => {
    setReturnAllocation(null);
    setReturnQty(0);
    setReturnOpen(false);
  };
  const handleReturnSubmit = async () => {
    if (!returnAllocation || returnQty <= 0) {
      alert('Please enter a valid return quantity.');
      return;
    }
    try {
      // Calls POST /api/return_resource, which runs your procedure
      const response = await apiClient.post('/return_resource', {
        allocation_id: returnAllocation.allocation_id,
        return_qty: returnQty
      });

      alert(response.data.message); // Show "Resource returned successfully"
      
      // Refresh BOTH tables
      fetchResources();
      fetchAllocations();
      handleReturnClose();

    } catch (error) {
      console.error('Failed to return resource:', error);
      alert('Failed to return resource.');
    }
  };

  return (
    <Grid container spacing={3}>
      {/* --- Table 1: Master Inventory --- */}
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h4" gutterBottom>
              Master Inventory
            </Typography>
            <Button variant="contained" color="primary" onClick={handleCreateOpen}>
              Add New Resource
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Condition</TableCell>
                  <TableCell>Total in Stock (from DB)</TableCell>
                  <TableCell>Available Qty (Calculated)</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {resources.map((resource) => (
                  <TableRow key={resource.resource_id}>
                    <TableCell>{resource.resource_id}</TableCell>
                    <TableCell>{resource.res_name}</TableCell>
                    <TableCell>{resource.condition}</TableCell>
                    <TableCell>{resource.quantity}</TableCell>
                    <TableCell><strong>{resource.available_quantity}</strong></TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined" sx={{ mr: 1 }} onClick={() => handleAddStockOpen(resource)}>
                        Add Stock
                      </Button>
                      <IconButton color="error" size="small" onClick={() => handleDeleteOpen(resource)}>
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

      {/* --- Table 2: Currently Allocated Equipment --- */}
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Currently Allocated Equipment (Not Returned)
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Alloc. ID</TableCell>
                  <TableCell>Resource</TableCell>
                  <TableCell>Soldier</TableCell>
                  <TableCell>Qty Allocated</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {allocations.map((alloc) => (
                  <TableRow key={alloc.allocation_id}>
                    <TableCell>{alloc.allocation_id}</TableCell>
                    <TableCell>{alloc.resource_name}</TableCell>
                    <TableCell>{alloc.soldier_name}</TableCell>
                    <TableCell>{alloc.allocated_quantity}</TableCell>
                    <TableCell>{alloc.type}</TableCell>
                    <TableCell align="right">
                      <Button 
                        size="small" 
                        variant="contained" 
                        color="primary"
                        startIcon={<AssignmentReturnIcon />}
                        onClick={() => handleReturnOpen(alloc)}
                      >
                        Return
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>

      {/* --- Dialogs --- */}

      {/* Create New Resource Dialog */}
      <Dialog open={isCreateOpen} onClose={handleCreateClose}>
        <DialogTitle>Create New Resource</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" name="res_name" label="Resource Name" type="text" fullWidth variant="outlined" value={newResource.res_name} onChange={handleCreateChange} />
          <TextField margin="dense" name="quantity" label="Initial Quantity" type="number" fullWidth variant="outlined" value={newResource.quantity} onChange={handleCreateChange} />
          <FormControl fullWidth margin="dense">
            <InputLabel>Condition</InputLabel>
            <Select name="condition" label="Condition" value={newResource.condition} onChange={handleCreateChange}>
              <MenuItem value="Good">Good</MenuItem>
              <MenuItem value="Fair">Fair</MenuItem>
              <MenuItem value="Poor">Poor</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCreateClose}>Cancel</Button>
          <Button onClick={handleCreateSubmit} variant="contained">Create</Button>
        </DialogActions>
      </Dialog>
      
      {/* Add Stock Dialog */}
      <Dialog open={isAddStockOpen} onClose={handleAddStockClose}>
        <DialogTitle>Add Stock to {stockToAdd.name}</DialogTitle>
        <DialogContent>
          <TextField autoFocus margin="dense" name="quantity" label="Quantity to Add" type="number" fullWidth variant="outlined" value={stockToAdd.quantity} onChange={handleAddStockChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAddStockClose}>Cancel</Button>
          <Button onClick={handleAddStockSubmit} variant="contained">Add</Button>
        </DialogActions>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteOpen} onClose={handleDeleteClose}>
        <DialogTitle>Delete Resource?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently delete **{resourceToDelete?.res_name}**?
            <br/><br/>
            This will fail if the resource is currently allocated.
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

      {/* Return Resource Dialog */}
      <Dialog open={isReturnOpen} onClose={handleReturnClose}>
        <DialogTitle>Return Resource</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Returning: <strong>{returnAllocation?.resource_name}</strong>
            <br/>
            Allocated to: <strong>{returnAllocation?.soldier_name}</strong>
            <br/>
            Total Allocated: <strong>{returnAllocation?.allocated_quantity}</strong>
          </DialogContentText>
          <TextField 
            autoFocus 
            margin="dense" 
            name="return_qty" 
            label="Quantity to Return" 
            type="number" 
            fullWidth 
            variant="outlined"
            value={returnQty}
            onChange={(e) => setReturnQty(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleReturnClose}>Cancel</Button>
          <Button onClick={handleReturnSubmit} variant="contained">Submit Return</Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
}

export default ResourceManagerDashboard;

