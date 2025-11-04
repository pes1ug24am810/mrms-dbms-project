import React, { useState, useEffect } from 'react';
import apiClient from '../apiClient';
import {
  Paper, Typography, Button, Box,
  Table, TableContainer, TableHead, TableRow, TableCell, TableBody,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Select, MenuItem, FormControl, InputLabel, IconButton
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

// Define the roles available in your system
const ROLES = ['Administrator', 'Officer', 'Soldier', 'Medic', 'Logistics'];

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  
  // Updated state to hold all possible fields
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    role: '',
    rank: '',
    training_schedule: '',
    status: 'Active' // Default status for new soldiers
  });
  
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await apiClient.get('/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  // --- Create User Handlers ---
  const handleCreateOpen = () => setCreateOpen(true);
  const handleCreateClose = () => {
    setCreateOpen(false);
    // Reset the full form
    setNewUser({ username: '', password: '', role: '', rank: '', training_schedule: '', status: 'Active' });
  };

  const handleCreateChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const handleCreateSubmit = async () => {
    try {
      // Send the entire newUser object.
      // The backend will know what to do with the extra fields.
      await apiClient.post('/users', newUser);
      fetchUsers();
      handleCreateClose();
    } catch (error) {
      console.error('Failed to create user:', error);
      alert('Failed to create user. Username may already exist.');
    }
  };

  // --- Edit/Delete Handlers (Unchanged) ---
  const handleEditOpen = (user) => {
    setCurrentUser(user);
    setEditOpen(true);
  };
  const handleEditClose = () => {
    setEditOpen(false);
    setCurrentUser(null);
  };
  // ... (rest of edit/delete functions are the same as before) ...
  const handleEditChange = (e) => setCurrentUser({ ...currentUser, [e.target.name]: e.target.value });

  const handleEditSubmit = async () => {
    try {
      await apiClient.put(`/users/${currentUser.user_id}`, {
        role: currentUser.role
      });
      fetchUsers();
      handleEditClose();
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure? This will also remove the associated soldier profile.')) {
      try {
        await apiClient.delete(`/users/${userId}`);
        fetchUsers();
      } catch (error) {
        console.error('Failed to delete user:', error);
      }
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h4">User Management</Typography>
        <Button variant="contained" color="primary" onClick={handleCreateOpen}>
          Create New User
        </Button>
      </Box>
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>User ID</TableCell>
                <TableCell>Username</TableCell>
                <TableCell>Role</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.user_id}>
                  <TableCell>{user.user_id}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleEditOpen(user)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(user.user_id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* DIALOG 1: Create New User (UPDATED) */}
      <Dialog open={isCreateOpen} onClose={handleCreateClose} fullWidth maxWidth="xs">
        <DialogTitle>Create New User</DialogTitle>
        <DialogContent>
          {/* --- Core Fields --- */}
          <TextField autoFocus margin="dense" name="username" label="Username" type="text" fullWidth variant="outlined" value={newUser.username} onChange={handleCreateChange} required />
          <TextField margin="dense" name="password" label="Password" type="password" fullWidth variant="outlined" value={newUser.password} onChange={handleCreateChange} required />
          <FormControl fullWidth margin="dense" required>
            <InputLabel>Role</InputLabel>
            <Select name="role" label="Role" value={newUser.role} onChange={handleCreateChange}>
              {ROLES.map(role => (
                <MenuItem key={role} value={role}>{role}</MenuItem>
              ))}
            </Select>
          </FormControl>
          
          {/* --- CONDITIONAL "Soldier" FIELDS --- */}
          {/* These fields only appear if the "Soldier" role is selected */}
          {newUser.role === 'Soldier' && (
            <Box sx={{ border: '1px dashed grey', p: 2, mt: 2, borderRadius: 1 }}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>Soldier Profile Details</Typography>
              <TextField margin="dense" name="rank" label="Rank (e.g., Private)" type="text" fullWidth variant="outlined" value={newUser.rank} onChange={handleCreateChange} required />
              <TextField margin="dense" name="training_schedule" label="Training Schedule" type="text" fullWidth variant="outlined" value={newUser.training_schedule} onChange={handleCreateChange} required />
              <FormControl fullWidth margin="dense" required>
                <InputLabel>Status</InputLabel>
                <Select name="status" label="Status" value={newUser.status} onChange={handleCreateChange}>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="On Leave">On Leave</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
          {/* --- End of Conditional Fields --- */}

        </DialogContent>
        <DialogActions>
          <Button onClick={handleCreateClose}>Cancel</Button>
          <Button onClick={handleCreateSubmit} variant="contained">Create</Button>
        </DialogActions>
      </Dialog>

      {/* DIALOG 2: Edit User Role (Unchanged) */}
      {currentUser && (
        <Dialog open={isEditOpen} onClose={handleEditClose} fullWidth maxWidth="xs">
        <DialogTitle>Edit User Role</DialogTitle>
          <DialogContent>
            <TextField margin="dense" name="username" label="Username" type="text" fullWidth variant="outlined" value={currentUser.username} disabled />
            <FormControl fullWidth margin="dense">
              <InputLabel>Role</InputLabel>
              <Select name="role" label="Role" value={currentUser.role} onChange={handleEditChange}>
                {ROLES.map(role => (
                  <MenuItem key={role} value={role}>{role}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleEditClose}>Cancel</Button>
            <Button onClick={handleEditSubmit} variant="contained">Save</Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}

export default AdminDashboard;
