import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

function WelcomePage() {
  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome to the MRMS
      </Typography>
      <Typography variant="body1">
        Please select an option from the navigation menu on the left.
      </Typography>
    </Paper>
  );
}

export default WelcomePage;