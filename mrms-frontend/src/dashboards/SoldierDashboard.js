import React, { useState, useEffect } from 'react';
import apiClient from '../apiClient';
import { 
  Typography, Paper, Grid, TextField, Button, Box, List, 
  // --- IMPORT NEW COMPONENTS ---
  ListItem, ListItemButton, ListItemIcon, ListItemText, Divider 
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment'; // For the list icon

function SoldierDashboard() {
  const [myMissions, setMyMissions] = useState([]);
  const [myProfile, setMyProfile] = useState(null);
  const [reportText, setReportText] = useState('');
  
  // This state is the key. It stores which mission is selected.
  const [selectedMissionId, setSelectedMissionId] = useState(null); 

  useEffect(() => {
    // Fetch missions assigned to this specific soldier
    const fetchMyMissions = async () => {
      try {
        const response = await apiClient.get('/my-missions'); 
        setMyMissions(response.data);
      } catch (error) {
        console.error('Failed to fetch assigned missions:', error);
      }
    };
    // Fetch this soldier's personal/training details
    const fetchMyProfile = async () => {
      try {
        const response = await apiClient.get('/profile'); 
        setMyProfile(response.data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      }
    };
    fetchMyMissions();
    fetchMyProfile();
  }, []);

  // Handle submitting a progress report
  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMissionId) {
      alert('Please select a mission to report on.');
      return;
    }
    try {
      // Calls POST /api/reports
      await apiClient.post('/reports', {
        mission_id: selectedMissionId,
        description: reportText
      });
      alert('Report submitted successfully!');
      setReportText(''); // Clear the text box
    } catch (error) {
      console.error('Failed to submit report:', error);
      alert('Failed to submit report.');
    }
  };

  return (
    <Grid container spacing={3}>
      {/* 1. My Assigned Missions (UPDATED) */}
      <Grid item xs={12} md={7}>
        <Paper sx={{ p: 2 }}> {/* Reduced padding a bit */}
          <Typography variant="h6" gutterBottom sx={{ pl: 2, pr: 2 }}>
            My Assigned Missions
          </Typography>
          <List>
            {myMissions.map((mission) => (
              // --- THIS IS THE FIX ---
              // The mission is now a clickable button
              <ListItemButton 
                key={mission.mission_id}
                // This highlights the mission you clicked on
                selected={selectedMissionId === mission.mission_id}
                // This sets the selected mission in state, enabling the form
                onClick={() => setSelectedMissionId(mission.mission_id)}
              >
                <ListItemIcon>
                  <AssignmentIcon />
                </ListItemIcon>
                <ListItemText 
                  primary={mission.title} 
                  secondary={`Objective: ${mission.objective} | Status: ${mission.status}`} 
                />
              </ListItemButton>
              // --- END OF FIX ---
            ))}
          </List>
        </Paper>
        
        {/* 2. Submit Progress Report (UPDATED) */}
        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Submit Mission Report
          </Typography>
          <Box component="form" onSubmit={handleReportSubmit}>
            <TextField
              label="Progress Update"
              multiline
              rows={4}
              fullWidth
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              // --- THIS IS THE FIX ---
              // The form is disabled *until* selectedMissionId has a value
              placeholder={!selectedMissionId ? "Please select a mission from the list above..." : "Write your status update here..."}
              disabled={!selectedMissionId}
              // --- END OF FIX ---
            />
            <Button 
              type="submit" 
              variant="contained" 
              sx={{ mt: 2 }} 
              // The button is also disabled
              disabled={!selectedMissionId}
            >
              Submit Report
            </Button>
          </Box>
        </Paper>
      </Grid>
      
      {/* 3. My Profile (Unchanged) */}
      <Grid item xs={12} md={5}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            My Profile
          </Typography>
          {myProfile ? (
            <List>
              <ListItem>
                <ListItemText primary="Soldier ID" secondary={myProfile.soldier_id} />
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Rank" secondary={myProfile.rank} />
              </ListItem>
              <Divider />
              <ListItem>
                {/* --- THIS IS THE FIX --- */}
                {/* Changed "myShopify" to "myProfile" */}
                <ListItemText primary="Training Schedule" secondary={myProfile.training_schedule} />
                {/* --- END OF FIX --- */}
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Status" secondary={myProfile.status} />
              </ListItem>
            </List>
          ) : (
            <Typography>Loading profile...</Typography>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}

export default SoldierDashboard;

