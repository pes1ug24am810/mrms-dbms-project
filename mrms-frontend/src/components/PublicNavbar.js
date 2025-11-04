import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom'; // Use Link for navigation
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech'; // An icon for your LOGO

function PublicNavbar() {
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        {/* Logo */}
        <MilitaryTechIcon sx={{ mr: 1 }} />
        <Typography 
          variant="h6" 
          component={Link} 
          to="/"
          sx={{ textDecoration: 'none', color: 'inherit' }}
        >
          MRMS
        </Typography>
        
        {/* Navigation Links */}
        <Box sx={{ flexGrow: 1, ml: 3 }}>
          <Button color="inherit" component={Link} to="/services">Services</Button>
          <Button color="inherit" component={Link} to="/about">About</Button>
          <Button color="inherit" component={Link} to="/contact">Contact</Button>
        </Box>

        {/* Auth Buttons */}
        <Button color="inherit" component={Link} to="/login">
          Sign In
        </Button>
        {/* --- "Sign Up" BUTTON REMOVED --- */}
      </Toolbar>
    </AppBar>
  );
}

export default PublicNavbar;
